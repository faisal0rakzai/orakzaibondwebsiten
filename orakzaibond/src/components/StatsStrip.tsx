import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BrowserProvider, Contract, formatUnits } from "ethers";
import { TrendingUp, Users, Coins, Activity, Zap } from "lucide-react";
import LOTTERY_ABI from "@/lib/contractABI.json";
import { useTokenPrice } from "@/hooks/useTokenPrice";

const LOTTERY_ADDRESS = "0x5BC55d4b347e39B986864E28604Ddca5dE6357B7";
const TOKEN_ADDRESS = "0xA61aA3460561A91A7402A3F32413e7253fE75bDa";
const GOLD = "#D4AF37";
const ERC20_SUPPLY_ABI = [
  "function totalSupply() view returns (uint256)",
  "function decimals() view returns (uint8)",
];

interface StatItem {
  icon: React.ReactNode;
  label: string;
  value: string;
  live?: boolean;
}

async function countPlayers(contract: Contract, cap = 500): Promise<number> {
  let lo = 0;
  let hi = cap;
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    try {
      await contract.players(mid);
      lo = mid;
    } catch {
      hi = mid - 1;
    }
  }
  try {
    await contract.players(lo);
    return lo + 1;
  } catch {
    return 0;
  }
}

interface Props { provider: BrowserProvider | null; }

export default function StatsStrip({ provider }: Props) {
  const tokenPrice = useTokenPrice();
  const [chainStats, setChainStats] = useState<{ lotteryBalance: string; participants: string; supply: string } | null>(null);

  const fetchLive = useCallback(async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const eth = (window as any).ethereum;
    const rpc = provider ?? (eth ? new BrowserProvider(eth) : null);
    if (!rpc) return;
    try {
      const Lottery = new Contract(LOTTERY_ADDRESS, LOTTERY_ABI, rpc);
      const token = new Contract(TOKEN_ADDRESS, ERC20_SUPPLY_ABI, rpc);
      const [polBal, supply, players] = await Promise.all([
        rpc.getBalance(LOTTERY_ADDRESS),
        token.totalSupply() as Promise<bigint>,
        countPlayers(Lottery),
      ]);
      const balance = parseFloat(formatUnits(polBal, 18)).toLocaleString(undefined, { maximumFractionDigits: 3 });
      const supplyFmt = (parseFloat(formatUnits(supply, 18)) / 1_000_000).toFixed(2) + "M";
      setChainStats({ lotteryBalance: balance + " POL", participants: String(players), supply: supplyFmt });
    } catch {
      // Preserve neutral placeholders if a wallet or RPC is unavailable.
    }
  }, [provider]);

  useEffect(() => {
    fetchLive();
    const id = setInterval(fetchLive, 30_000);
    return () => clearInterval(id);
  }, [fetchLive]);

  const currentPrice = tokenPrice.isLoading
    ? "Syncing…"
    : tokenPrice.isLive
      ? tokenPrice.displayPrice
      : "Price feed unavailable";

  const stats: StatItem[] = [
    { icon: <Coins className="h-3 w-3" />, label: "Lottery contract balance", value: chainStats?.lotteryBalance ?? "—", live: !!chainStats },
    { icon: <Users className="h-3 w-3" />, label: "Lottery participants", value: chainStats?.participants ?? "—", live: !!chainStats },
    { icon: <TrendingUp className="h-3 w-3" />, label: "OKBOND supply", value: chainStats?.supply ?? "10M" },
    { icon: <Activity className="h-3 w-3" />, label: "Network", value: "Polygon PoS" },
    { icon: <Activity className="h-3 w-3" />, label: "Lottery refund model", value: "90%/10% proposed" },
    { icon: <Zap className="h-3 w-3" />, label: "Lottery", value: "On-chain", live: true },
    { icon: <Coins className="h-3 w-3" />, label: "Token price feed", value: currentPrice, live: tokenPrice.isLive },
    { icon: <TrendingUp className="h-3 w-3" />, label: "Chain ID", value: "Polygon 137" },
  ];

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ background: "transparent", borderTop: `1px solid ${GOLD}20`, borderBottom: `1px solid ${GOLD}20` }}
    >
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-24" style={{ background: "linear-gradient(to right, #050505, transparent)" }} />
      <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-24" style={{ background: "linear-gradient(to left, #050505, transparent)" }} />
      <motion.div
        className="flex items-center py-3"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        style={{ width: "max-content" }}
      >
        {[...stats, ...stats].map((stat, i) => (
          <div key={i} className="flex items-center">
            <div className="flex items-center gap-2.5 px-7">
              <span style={{ color: `${GOLD}55` }}>{stat.icon}</span>
              <span className="whitespace-nowrap text-[10px] uppercase tracking-[0.14em]" style={{ color: "#777267", fontFamily: "'Space Grotesk', sans-serif" }}>
                {stat.label}
              </span>
              <span className="whitespace-nowrap font-mono text-[11px] font-bold" style={{ color: GOLD }}>
                {stat.value}
              </span>
              {stat.live && <span className="h-1 w-1 animate-pulse rounded-full bg-emerald-400" />}
            </div>
            <span className="h-[3px] w-[3px] shrink-0 rounded-full" style={{ background: `${GOLD}30` }} />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
