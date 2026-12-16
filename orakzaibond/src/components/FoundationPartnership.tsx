import { ArrowUpRight, FileCheck2, HandHeart, ShieldCheck } from "lucide-react";

const commitments = [
  ["Allocation basis", "10% of Orakzai Bond net profits"],
  ["Beneficiary", "Orakzai Foundation"],
  ["Purpose", "Humanitarian and community development initiatives"],
  ["Reporting", "Calculation method and reporting frequency to be defined and approved"],
];

export default function FoundationPartnership({ compact = false }: { compact?: boolean }) {
  return (
    <section
      id="foundation-partnership"
      className={compact ? "border-y border-[#BF953F]/20 bg-[#08090d]" : "min-h-screen border-y border-[#BF953F]/20 bg-[#08090d]"}
      aria-labelledby="foundation-partnership-title"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#BF953F]" />
              <p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#D4AF37]">Ecosystem commitment</p>
            </div>
            <h2 id="foundation-partnership-title" className="max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.045em] text-white sm:text-5xl lg:text-6xl">
              Supporting Humanitarian Development
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
              Orakzai Bond is committed to allocating <strong className="text-[#D4AF37]">10% of its net profits</strong> to support the humanitarian mission and community development initiatives of Orakzai Foundation.
            </p>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/45">
              This announced commitment connects the Orakzai Bond ecosystem with humanitarian assistance, education, healthcare, community development and other Foundation initiatives. It does not describe token sales, revenue, deposits or unrealized gains as net profit.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://www.orakzai.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#f2d978]">
                Visit Orakzai Foundation <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="/foundation-partnership" className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#D4AF37] hover:text-[#D4AF37]">
                View transparency record <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="border border-white/10 bg-white/[0.025] p-6 sm:p-8 lg:p-10">
            <div className="mb-8 flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#BF953F]/35 bg-[#BF953F]/10 text-[#D4AF37]"><HandHeart className="h-5 w-5" /></div>
              <div><p className="text-xs uppercase tracking-[.18em] text-white/40">Commitment framework</p><p className="mt-2 text-xl font-medium text-white">Announced allocation — not a transfer record</p></div>
            </div>
            <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
              {commitments.map(([label, value]) => <div key={label} className="bg-[#101116] p-5"><p className="text-[10px] uppercase tracking-[.16em] text-white/35">{label}</p><p className="mt-3 text-sm leading-6 text-white/80">{value}</p></div>)}
            </div>
            <div className="mt-7 flex items-start gap-3 border-l-2 border-[#D4AF37] pl-4">
              <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-[#D4AF37]" />
              <p className="text-xs leading-6 text-white/55">No contribution amount, transfer date or completed donation is published here unless the underlying transfer has been completed and documented.</p>
            </div>
          </div>
        </div>

        {!compact && (
          <div className="mt-20 border-t border-white/10 pt-14">
            <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
              <div><p className="text-[10px] font-bold uppercase tracking-[.3em] text-[#D4AF37]">Allocation transparency</p><h3 className="mt-4 text-3xl font-semibold tracking-[-.03em] text-white sm:text-4xl">A record will be published when there is a record to publish.</h3></div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ["Reporting period", "Not yet published"],
                  ["Net profit basis", "Methodology to be defined and approved"],
                  ["10% allocation amount", "No verified figure published"],
                  ["Actual amount transferred", "No documented transfer published"],
                ].map(([label, value]) => <div key={label} className="border border-white/10 bg-[#101116] p-5"><FileCheck2 className="h-4 w-4 text-[#D4AF37]" /><p className="mt-5 text-[10px] uppercase tracking-[.14em] text-white/35">{label}</p><p className="mt-2 text-sm leading-6 text-white/75">{value}</p></div>)}
              </div>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/55">
              <a href="https://www.orakzai.org/mission-vision" target="_blank" rel="noopener noreferrer" className="underline decoration-[#D4AF37]/40 underline-offset-4 hover:text-[#D4AF37]">Foundation mission &amp; vision</a>
              <a href="https://www.orakzai.org/services" target="_blank" rel="noopener noreferrer" className="underline decoration-[#D4AF37]/40 underline-offset-4 hover:text-[#D4AF37]">Humanitarian programmes</a>
              <a href="https://www.orakzai.org/impact-reports" target="_blank" rel="noopener noreferrer" className="underline decoration-[#D4AF37]/40 underline-offset-4 hover:text-[#D4AF37]">Impact and transparency</a>
            </div>
            <p className="mt-10 max-w-4xl text-xs leading-6 text-white/35">The allocation commitment is subject to calculation, documentation and review for applicable corporate, tax, crypto and charitable regulations. It does not guarantee token-holder profits, investment returns or Foundation outcomes. Orakzai Foundation is presented as an independent initiative whose legal registration remains pending.</p>
          </div>
        )}
      </div>
    </section>
  );
}
