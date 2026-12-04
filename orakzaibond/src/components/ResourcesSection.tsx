import { motion } from "framer-motion";
import { BookOpen, ExternalLink, FileCode2, FileText, ShieldAlert } from "lucide-react";

const DOCS = [
  {
    id: "whitepaper",
    title: "OKBOND Whitepaper",
    subtitle: "Project-authored document",
    description: "Review the project's technical and financial descriptions. Project documents may include proposals; they do not replace deployed contract code or establish an audit, backing, or guaranteed outcome.",
    href: "/whitepaper",
    icon: BookOpen,
    accent: "#EAB308",
    external: false,
  },
  {
    id: "marketing",
    title: "Marketing Overview",
    subtitle: "Project introduction",
    description: "An introductory overview of the OKBOND project and its stated ecosystem vision. Treat forward-looking features as proposals unless separately confirmed as live.",
    href: "https://drive.google.com/file/d/1Q6bClDOeBCBxBZfKdD9SnqSpNFrG-u7A/view?usp=drivesdk",
    icon: FileText,
    accent: "#C6A75E",
    external: true,
  },
  {
    id: "token-source",
    title: "OKBOND Token Source",
    subtitle: "PolygonScan · Exact Match · not an audit",
    description: "Open the token contract's PolygonScan page to inspect its published source code and deployment information.",
    href: "https://polygonscan.com/address/0xA61aA3460561A91A7402A3F32413e7253fE75bDa#code",
    icon: FileCode2,
    accent: "#D4AF37",
    external: true,
  },
  {
    id: "lottery-source",
    title: "Lottery Contract Source",
    subtitle: "PolygonScan · Exact Match · not an audit",
    description: "Inspect the deployed Lottery source and claimRefund() behavior on PolygonScan. PolygonScan reports no security audit submitted.",
    href: "https://polygonscan.com/address/0x5bc55d4b347e39b986864e28604ddca5de6357b7#code",
    icon: FileCode2,
    accent: "#D4AF37",
    external: true,
  },
  {
    id: "risk-disclosure",
    title: "Risk Disclosure",
    subtitle: "Terms and limitations",
    description: "Read the project risk, Lottery eligibility, and no-guarantee disclosures.",
    href: "/legal",
    icon: ShieldAlert,
    accent: "#C6A75E",
    external: false,
  },
];

export default function ResourcesSection() {
  return (
    <section id="resources" className="relative overflow-hidden bg-[#070807] py-20 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_30%_at_50%_0%,rgba(234,179,8,0.06),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#d4af37]">Resources &amp; disclosures</p>
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Project documents &amp; on-chain sources
          </h2>
          <p className="mt-4 text-sm leading-6 text-white/55 sm:text-base">
            Source verification is not an audit. No independent security audit report is submitted for the Lottery contract.
          </p>
        </motion.header>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {DOCS.map((doc, i) => {
            const Icon = doc.icon;
            return (
              <motion.article
                key={doc.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-black/35 p-5 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-xl border border-[#d4af37]/20 bg-[#d4af37]/[0.06] p-3" style={{ color: doc.accent }}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-white">{doc.title}</h3>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em]" style={{ color: doc.accent }}>{doc.subtitle}</p>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-sm leading-6 text-white/55">{doc.description}</p>
                <a
                  href={doc.href}
                  target={doc.external ? "_blank" : undefined}
                  rel={doc.external ? "noopener noreferrer" : undefined}
                  className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#d4af37]/25 px-4 py-2 text-sm font-semibold text-[#f0d77e] transition hover:bg-[#d4af37]/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                >
                  {doc.external ? "Open source" : "Read document"}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-7 flex items-center justify-center gap-2 text-center text-xs leading-5 text-white/40">
          <ShieldAlert className="h-4 w-4 shrink-0 text-amber-300/70" aria-hidden="true" />
          No independent Lottery audit report is linked because none has been established.
        </p>
      </div>
    </section>
  );
}
