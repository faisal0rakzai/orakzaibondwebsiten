import { motion } from "framer-motion";
import { Info } from "lucide-react";

const GOLD = "#d4af37";
const GOLD_BRIGHT = "#f4ce45";
const GOLD_DEEP = "#a07a14";

export function HolographicSeal({ size = 96 }: { size?: number }) {
  const r = size / 2;
  const innerR = r - 6;

  return (
    <div className="relative" style={{ width: size, height: size }} aria-hidden="true">
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{ background: `radial-gradient(circle, ${GOLD}25 0%, transparent 70%)`, filter: "blur(8px)" }}
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
        className="absolute inset-0"
      >
        <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full overflow-visible">
          <defs>
            <path
              id={`reserve-arc-${size}`}
              d={`M ${r},${r - innerR + 3} a ${innerR - 3},${innerR - 3} 0 1,1 -0.01,0`}
              fill="none"
            />
            <linearGradient id={`gold-grad-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={GOLD_BRIGHT} />
              <stop offset="50%" stopColor={GOLD} />
              <stop offset="100%" stopColor={GOLD_DEEP} />
            </linearGradient>
          </defs>
          <circle cx={r} cy={r} r={r - 1} fill="none" stroke={`url(#gold-grad-${size})`} strokeWidth="1" />
          <circle cx={r} cy={r} r={r - 4} fill="none" stroke={GOLD} strokeWidth="0.5" opacity="0.55" />
          <text
            fill={GOLD_BRIGHT}
            style={{ fontSize: size * 0.085, fontWeight: 800, letterSpacing: size * 0.025, fontFamily: "ui-monospace, Menlo, monospace" }}
          >
            <textPath href={`#reserve-arc-${size}`} startOffset="0">
              OKBOND · INFORMATION ONLY · NOT ATTESTED ·
            </textPath>
          </text>
        </svg>
      </motion.div>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className="flex items-center justify-center rounded-full"
          style={{
            width: size * 0.52,
            height: size * 0.52,
            background: `radial-gradient(circle at 35% 30%, ${GOLD_BRIGHT}30, #0a0805 70%)`,
            border: `0.5px solid ${GOLD}aa`,
            boxShadow: `inset 0 0 8px ${GOLD}33, 0 0 12px ${GOLD}33`,
          }}
        >
          <span
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: size * 0.22, fontStyle: "italic", fontWeight: 800, color: GOLD_BRIGHT, textShadow: `0 0 6px ${GOLD}88`, letterSpacing: -1 }}
          >
            O
          </span>
        </div>
      </div>
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 6, ease: "linear", repeat: Infinity }}
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg, ${GOLD}22 25deg, transparent 60deg, transparent 360deg)`,
          mask: `radial-gradient(circle, transparent ${innerR - 8}px, black ${innerR - 7}px, black ${r - 1}px, transparent ${r}px)`,
          WebkitMask: `radial-gradient(circle, transparent ${innerR - 8}px, black ${innerR - 7}px, black ${r - 1}px, transparent ${r}px)`,
        }}
      />
    </div>
  );
}

export default function ReserveWidget({ compact = false }: { compact?: boolean }) {
  const disclosure = "No independently attested reserve or collateral report is represented here. This display is not evidence of backing, a collateral ratio, or a guarantee.";

  if (compact) {
    return (
      <div className="flex flex-col items-center gap-1.5 py-2" title={disclosure} aria-label={disclosure}>
        <HolographicSeal size={42} />
        <span className="text-[8px] font-extrabold tracking-widest" style={{ color: GOLD }}>INFO ONLY</span>
      </div>
    );
  }

  return (
    <aside
      className="relative overflow-hidden rounded-xl p-4"
      aria-label="Reserve information and risk disclosure"
      style={{
        background: "linear-gradient(180deg, rgba(212,175,55,0.06), rgba(8,8,15,0.4))",
        border: `0.5px solid ${GOLD}55`,
        boxShadow: `inset 0 1px 0 ${GOLD}22`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{ backgroundImage: "radial-gradient(circle at 30% 20%, #d4af37 1px, transparent 1px)", backgroundSize: "10px 10px" }}
      />
      <div className="relative mb-3 flex items-center gap-2">
        <Info className="h-3.5 w-3.5" style={{ color: GOLD }} />
        <p className="text-[9px] font-extrabold uppercase tracking-[0.22em]" style={{ color: GOLD }}>
          Reserve information · not attested
        </p>
      </div>
      <div className="relative mb-3 flex justify-center">
        <HolographicSeal size={104} />
      </div>
      <p className="relative text-[11px] leading-relaxed text-foreground/60">
        {disclosure} The proposed 90% Lottery refund model is not implemented. No capital protection applies to OKBOND tokens, staking, rewards, utilities, or other features.
      </p>
    </aside>
  );
}
