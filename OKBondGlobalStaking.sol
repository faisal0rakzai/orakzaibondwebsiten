// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {Ownable2Step} from "@openzeppelin/contracts/access/Ownable2Step.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/// @title OKBOND Global Multi-Pool Staking
/// @notice Flexible principal staking for ERC-20 and native POL pools.
/// @dev Rewards are paid only from the pool's separately accounted reserve.
contract OKBondGlobalStaking is Ownable2Step, Pausable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    uint256 public constant BPS = 10_000;
    uint256 public constant YEAR = 365 days;
    uint256 public constant MAX_OKBOND_APY_BPS = 1_800;
    uint256 public constant MAX_STABLE_APY_BPS = 1_400;
    uint256 public constant MAX_POL_APY_BPS = 1_400;

    struct Pool {
        address asset;                 // address(0) means native POL
        bool nativeAsset;
        bool exists;
        bool active;
        uint16 maxApyBps;
        uint256 annualRewardBudget;
        uint256 rewardReserve;
        uint256 totalPrincipal;
        uint256 totalUsers;
    }

    struct Position {
        uint256 principal;
        uint256 startedAt;
        uint256 lastClaimAt;
        uint256 accruedRewards;
        uint16 apyBps;                 // snapshot: updates never apply retroactively
        bool active;
    }

    uint256 public nextPoolId;
    mapping(uint256 => Pool) private _pools;
    mapping(uint256 => mapping(address => Position)) private _positions;
    mapping(uint256 => mapping(address => bool)) private _hasPosition;

    error InvalidPool();
    error PoolExists();
    error PoolInactive();
    error InvalidAsset();
    error InvalidApy();
    error InvalidBudget();
    error ZeroAmount();
    error NoPosition();
    error InsufficientPrincipal();
    error InsufficientReserve();
    error NativeValueMismatch();
    error UnsupportedTransferTax();
    error NativeTransferFailed();
    error DirectNativeTransferDisabled();

    event PoolCreated(uint256 indexed poolId, address indexed asset, bool nativeAsset, uint16 maxApyBps, uint256 annualRewardBudget);
    event PoolUpdated(uint256 indexed poolId, bool active, uint16 maxApyBps, uint256 annualRewardBudget);
    event Staked(uint256 indexed poolId, address indexed user, uint256 amount, uint16 apyBps);
    event PrincipalWithdrawn(uint256 indexed poolId, address indexed user, uint256 amount);
    event RewardsClaimed(uint256 indexed poolId, address indexed user, uint256 amount);
    event RewardsFunded(uint256 indexed poolId, address indexed funder, uint256 amount);
    event RewardsReserveReconciled(uint256 indexed poolId, uint256 reserve);

    constructor(address initialOwner) Ownable(initialOwner) {}

    receive() external payable { revert DirectNativeTransferDisabled(); }
    fallback() external payable { revert DirectNativeTransferDisabled(); }

    function createPool(address asset, bool nativeAsset, uint16 maxApyBps, uint256 annualRewardBudget)
        external onlyOwner returns (uint256 poolId)
    {
        if (nativeAsset != (asset == address(0))) revert InvalidAsset();
        if (!nativeAsset && asset.code.length == 0) revert InvalidAsset();
        if (maxApyBps == 0 || maxApyBps > _hardMax(asset, nativeAsset)) revert InvalidApy();
        if (annualRewardBudget == 0) revert InvalidBudget();
        poolId = nextPoolId++;
        _pools[poolId] = Pool(asset, nativeAsset, true, true, maxApyBps, annualRewardBudget, 0, 0, 0);
        emit PoolCreated(poolId, asset, nativeAsset, maxApyBps, annualRewardBudget);
    }

    function updatePool(uint256 poolId, bool active, uint16 maxApyBps, uint256 annualRewardBudget) external onlyOwner {
        Pool storage pool = _pool(poolId);
        if (maxApyBps == 0 || maxApyBps > _hardMax(pool.asset, pool.nativeAsset)) revert InvalidApy();
        if (annualRewardBudget == 0) revert InvalidBudget();
        pool.active = active;
        pool.maxApyBps = maxApyBps;
        pool.annualRewardBudget = annualRewardBudget;
        emit PoolUpdated(poolId, active, maxApyBps, annualRewardBudget);
    }

    function stakeERC20(uint256 poolId, uint256 amount) external nonReentrant whenNotPaused {
        Pool storage pool = _pool(poolId);
        if (!pool.active || pool.nativeAsset) revert PoolInactive();
        if (amount == 0) revert ZeroAmount();
        _accrue(poolId, msg.sender);
        IERC20 token = IERC20(pool.asset);
        uint256 beforeBalance = token.balanceOf(address(this));
        token.safeTransferFrom(msg.sender, address(this), amount);
        uint256 received = token.balanceOf(address(this)) - beforeBalance;
        if (received != amount) revert UnsupportedTransferTax();
        _openOrIncrease(poolId, msg.sender, amount);
    }

    function stakePOL(uint256 poolId) external payable nonReentrant whenNotPaused {
        Pool storage pool = _pool(poolId);
        if (!pool.active || !pool.nativeAsset) revert PoolInactive();
        if (msg.value == 0) revert ZeroAmount();
        _accrue(poolId, msg.sender);
        _openOrIncrease(poolId, msg.sender, msg.value);
    }

    function unstake(uint256 poolId, uint256 amount) external { withdrawPrincipal(poolId, amount); }

    /// @notice Principal withdrawal is intentionally available while paused.
    function withdrawPrincipal(uint256 poolId, uint256 amount) public nonReentrant {
        Pool storage pool = _pool(poolId);
        Position storage position = _positions[poolId][msg.sender];
        if (!position.active) revert NoPosition();
        if (amount == 0 || amount > position.principal) revert InsufficientPrincipal();
        _accrue(poolId, msg.sender);
        position.principal -= amount;
        pool.totalPrincipal -= amount;
        if (position.principal == 0) {
            position.active = false;
            pool.totalUsers -= 1;
            _hasPosition[poolId][msg.sender] = false;
        }
        _send(pool, msg.sender, amount);
        emit PrincipalWithdrawn(poolId, msg.sender, amount);
    }

    function claimRewards(uint256 poolId) external nonReentrant {
        Pool storage pool = _pool(poolId);
        Position storage position = _positions[poolId][msg.sender];
        if (!position.active) revert NoPosition();
        _accrue(poolId, msg.sender);
        uint256 amount = _claimable(poolId, msg.sender);
        if (amount == 0) revert InsufficientReserve();
        position.lastClaimAt = block.timestamp;
        position.accruedRewards = 0;
        pool.rewardReserve -= amount;
        _send(pool, msg.sender, amount);
        emit RewardsClaimed(poolId, msg.sender, amount);
    }

    function fundRewards(uint256 poolId, uint256 amount) external payable nonReentrant onlyOwner {
        Pool storage pool = _pool(poolId);
        if (amount == 0) revert ZeroAmount();
        if (pool.nativeAsset) {
            if (msg.value != amount) revert NativeValueMismatch();
        } else {
            if (msg.value != 0) revert NativeValueMismatch();
            IERC20 token = IERC20(pool.asset);
            uint256 beforeBalance = token.balanceOf(address(this));
            token.safeTransferFrom(msg.sender, address(this), amount);
            if (token.balanceOf(address(this)) - beforeBalance != amount) revert UnsupportedTransferTax();
        }
        pool.rewardReserve += amount;
        emit RewardsFunded(poolId, msg.sender, amount);
    }

    function pendingRewards(uint256 poolId, address user) public view returns (uint256) {
        Position memory position = _positions[poolId][user];
        if (!position.active) return 0;
        uint256 elapsed = block.timestamp - position.lastClaimAt;
        uint256 accrued = position.accruedRewards + position.principal * position.apyBps * elapsed / YEAR / BPS;
        uint256 reserve = _pools[poolId].rewardReserve;
        return accrued > reserve ? reserve : accrued;
    }

    function getCurrentAPY(uint256 poolId) public view returns (uint16) {
        Pool memory pool = _pool(poolId);
        if (pool.totalPrincipal == 0) return pool.maxApyBps;
        uint256 budgetApy = pool.annualRewardBudget * BPS / pool.totalPrincipal;
        return uint16(budgetApy > pool.maxApyBps ? pool.maxApyBps : budgetApy);
    }

    function getPoolInfo(uint256 poolId) external view returns (Pool memory) { return _pool(poolId); }
    function getUserStake(uint256 poolId, address user) external view returns (Position memory position, uint256 pending) {
        position = _positions[poolId][user];
        pending = pendingRewards(poolId, user);
    }

    function reconcileRewardReserve(uint256 poolId) external onlyOwner {
        Pool storage pool = _pool(poolId);
        uint256 balance = pool.nativeAsset
            ? address(this).balance - _totalNativePrincipal()
            : IERC20(pool.asset).balanceOf(address(this)) - pool.totalPrincipal;
        if (balance < pool.rewardReserve) pool.rewardReserve = balance;
        emit RewardsReserveReconciled(poolId, pool.rewardReserve);
    }

    function emergencyWithdraw(uint256 poolId, address user, uint256 amount) external onlyOwner nonReentrant {
        // Only permits returning a user's recorded principal; it cannot withdraw reserves or arbitrary funds.
        Position storage position = _positions[poolId][user];
        if (!position.active || amount == 0 || amount > position.principal) revert InsufficientPrincipal();
        _accrue(poolId, user);
        Pool storage pool = _pool(poolId);
        position.principal -= amount;
        pool.totalPrincipal -= amount;
        if (position.principal == 0) { position.active = false; pool.totalUsers -= 1; _hasPosition[poolId][user] = false; }
        _send(pool, user, amount);
        emit PrincipalWithdrawn(poolId, user, amount);
    }

    function _openOrIncrease(uint256 poolId, address user, uint256 amount) internal {
        Pool storage pool = _pools[poolId];
        Position storage position = _positions[poolId][user];
        if (!position.active) {
            position.active = true;
            position.startedAt = block.timestamp;
            position.lastClaimAt = block.timestamp;
            position.apyBps = getCurrentAPY(poolId);
            pool.totalUsers += 1;
            _hasPosition[poolId][user] = true;
        }
        position.principal += amount;
        pool.totalPrincipal += amount;
        emit Staked(poolId, user, amount, position.apyBps);
    }

    function _accrue(uint256 poolId, address user) internal {
        Position storage position = _positions[poolId][user];
        if (!position.active) return;
        uint256 elapsed = block.timestamp - position.lastClaimAt;
        if (elapsed != 0) {
            position.accruedRewards += position.principal * position.apyBps * elapsed / YEAR / BPS;
            position.lastClaimAt = block.timestamp;
        }
    }
    function _claimable(uint256 poolId, address user) internal view returns (uint256) { return pendingRewards(poolId, user); }

    function _send(Pool storage pool, address to, uint256 amount) internal {
        if (pool.nativeAsset) {
            (bool ok,) = payable(to).call{value: amount}("");
            if (!ok) revert NativeTransferFailed();
        } else IERC20(pool.asset).safeTransfer(to, amount);
    }

    function _pool(uint256 poolId) internal view returns (Pool storage pool) {
        pool = _pools[poolId];
        if (!pool.exists) revert InvalidPool();
    }

    function _hardMax(address asset, bool nativeAsset) internal pure returns (uint16) {
        if (nativeAsset) return uint16(MAX_POL_APY_BPS);
        // The deployer must set the asset-specific cap in configuration; this contract never permits >18%.
        return asset == address(0) ? uint16(MAX_POL_APY_BPS) : uint16(MAX_OKBOND_APY_BPS);
    }

    function _totalNativePrincipal() internal view returns (uint256 total) {
        for (uint256 i; i < nextPoolId; i++) if (_pools[i].exists && _pools[i].nativeAsset) total += _pools[i].totalPrincipal;
    }
}
