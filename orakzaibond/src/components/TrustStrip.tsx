import { motion } from "framer-motion";
import { FileCode2, ShieldAlert } from "lucide-react";

const BADGES = [
  {
    icon: FileCode2,
    label: "Token source · Exact Match · not an audit",
    color: "#D4AF37",
    href: "https://polygonscan.com/address/0xA61aA3460561A91A7402A3F32413e7253fE75bDa#code",
  },
  {
    icon: FileCode2,
    label: "Lottery source · Exact Match · not an audit",
    color: "#D4AF37",
    href: "https://polygonscan.com/address/0x5bc55d4b347e39b986864e28604ddca5de6357b7#code",
  },
  {
    icon: ShieldAlert,
    label: "No independent Lottery audit submitted",
    color: "#C6A75E",
  },
];

export default function TrustStrip() {
  return (
    <div
      className="w-full overflow-hidden"
      style={{
        background: "linear-gradient(180deg, rgba(8,6,3,0.95), rgba(5,4,2,0.95))",
        borderBottom: "1px solid rgba(212,175,55,0.12)",
        backdropFilter: "blur(8px)",
      }}
    >
      <motion.div
        className="flex items-center gap-0"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        style={{ width: "max-content" }}
      >
        {[...BADGES, ...BADGES].map((badge, i) => {
          const Icon = badge.icon;
          const content = (
            <>
              <span className="mr-3 h-1 w-1 shrink-0 rounded-full opacity-30" style={{ background: "#D4AF37" }} />
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: badge.color }} />
              <Icon aria-hidden="true" className="h-3 w-3 shrink-0 opacity-80" style={{ color: badge.color }} />
              <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-widest opacity-80" style={{ color: badge.color }}>
                {badge.label}
              </span>
            </>
          );
          const className = "flex shrink-0 select-none items-center gap-2 px-5 py-2";
          return badge.href ? (
            <a
              key={`${badge.label}-${i}`}
              href={badge.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${className} cursor-pointer transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d4af37]`}
            >
              {content}
            </a>
          ) : (
            <span key={`${badge.label}-${i}`} className={className}>
              {content}
            </span>
          );
        })}
      </motion.div>
    </div>
  );
}
