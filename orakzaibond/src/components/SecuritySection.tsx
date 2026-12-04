import { ExternalLink, FileCode2, ShieldAlert } from "lucide-react";

const CONTRACTS = [
  {
    name: "OKBOND token",
    address: "0xA61aA3460561A91A7402A3F32413e7253fE75bDa",
    href: "https://polygonscan.com/address/0xA61aA3460561A91A7402A3F32413e7253fE75bDa#code",
  },
  {
    name: "Lottery contract",
    address: "0x5BC55d4b347e39B986864E28604Ddca5dE6357B7",
    href: "https://polygonscan.com/address/0x5bc55d4b347e39b986864e28604ddca5de6357b7#code",
  },
];

export default function SecuritySection() {
  return (
    <section id="security" className="relative overflow-hidden border-y border-[#d4af37]/15 bg-[#080807] py-20 sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(212,175,55,0.08),transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <header className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/25 bg-[#d4af37]/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d9be70]">
            <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
            Security &amp; source information
          </div>
          <h2 className="mb-4 text-3xl font-semibold leading-tight text-white sm:text-4xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Check the deployed source
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-6 text-white/60 sm:text-base">
            PolygonScan marks the token and Lottery source as Exact Match. This means the published source matches deployed bytecode; it is not a security audit, vulnerability assessment, or safety certification.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          {CONTRACTS.map((contract) => (
            <article key={contract.name} className="rounded-2xl border border-[#d4af37]/20 bg-black/40 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="rounded-xl border border-[#d4af37]/20 bg-[#d4af37]/5 p-3 text-[#d4af37]">
                  <FileCode2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-white">{contract.name}</h3>
                  <p className="mt-1 text-xs text-[#d4af37]">Exact Match source verified · not an audit</p>
                  <p className="mt-3 break-all font-mono text-[11px] leading-relaxed text-white/45">{contract.address}</p>
                  <a
                    href={contract.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#d4af37]/30 px-4 py-2 text-sm font-medium text-[#f0d77e] transition hover:bg-[#d4af37]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                  >
                    View on PolygonScan <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-amber-400/20 bg-amber-300/[0.035] p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-amber-100">No independent Lottery audit report submitted</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">
                PolygonScan reports no security audit submitted for the Lottery contract. No independent audit report or audit score is represented here. Verified source code can still contain defects and may expose users to loss.
              </p>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-5 text-white/45">
          The current Lottery claimRefund() is conditional: after winner selection, a non-winner with a recorded deposit may claim the full recorded deposit. The proposed 90% refund with 10% non-refundable is not implemented. No capital protection applies to the token, staking, rewards, utilities, or other features.
        </p>
      </div>
    </section>
  );
}
