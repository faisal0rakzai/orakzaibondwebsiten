import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const FAQS = [
  {
    q: "What is Orakzai Bond (OKBOND)?",
    a: "OKBOND is a digital-asset project on Polygon. Project pages describe its token and proposed ecosystem features. It is not a government, corporate, or bank bond, and no investment return is promised.",
  },
  {
    q: "Does OKBOND or its token protect my capital?",
    a: "No. OKBOND tokens do not have capital protection. Staking, rewards, utilities, and other project features are also not capital-protected.",
  },
  {
    q: "Is the Lottery 90% refund model live?",
    a: "No. A 90% refund of eligible Lottery participation capital, with the remaining 10% non-refundable, is a proposed model only. It is not implemented in the checked-in verified contract source and is not guaranteed.",
  },
  {
    q: "What does the current Lottery contract do?",
    a: "The verified Lottery source includes claimRefund(). After winner selection is complete, a caller who is not a winner and has a recorded deposit may claim the full recorded deposit. The function has no 90% calculation or 10% deduction; a claim is conditional, not automatic or guaranteed.",
  },
  {
    q: "Has the OKBOND smart contract been audited?",
    a: "PolygonScan marks the token and Lottery source code as Exact Match. That confirms a source-code match; it is not a security audit. PolygonScan reports no security audit submitted for the Lottery contract.",
  },
  {
    q: "What blockchain does OKBOND use?",
    a: "The OKBOND token and Lottery contract are deployed on Polygon PoS. On-chain deployment and source verification do not establish safety, liquidity, asset backing, or a guaranteed outcome.",
  },
  {
    q: "What is the OKBOND token supply?",
    a: "The project documentation describes a 10 million OKBOND supply. Review the token contract and current project disclosures for on-chain information. This supply description is not a promise of price or value.",
  },
  {
    q: "Does staking guarantee yield or protect principal?",
    a: "No. Staking rewards are not guaranteed, and staking does not protect the value of tokens or principal. Review the deployed contract, applicable terms, liquidity, and transaction risks before interacting.",
  },
];

function FAQItem({ q, a, open, onToggle, answerId }: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
  answerId: string;
}) {
  return (
    <div className="mb-3 overflow-hidden rounded-lg border border-[#BF953F]/20">
      <h3 className="m-0">
        <button
          type="button"
          onClick={onToggle}
          className="flex min-h-12 w-full items-center justify-between gap-4 bg-[#0a0b10] px-5 py-4 text-left transition-colors hover:bg-[#0f1018] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d4af37]"
          aria-expanded={open}
          aria-controls={answerId}
        >
          <span className="text-sm font-medium text-[#e8d5a3] md:text-base">{q}</span>
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 shrink-0 text-[#BF953F] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={answerId}
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="border-t border-[#BF953F]/10 px-5 py-4 text-sm leading-relaxed text-gray-400">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function OKBONDFAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section
      className="mx-auto w-full max-w-4xl px-4 py-16"
      id="faq"
      aria-labelledby="okbond-faq-heading"
    >
      <div className="mb-10 text-center">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#BF953F]">Project information</p>
        <h2 id="okbond-faq-heading" className="text-2xl font-bold text-white md:text-3xl">
          Frequently Asked Questions
        </h2>
        <p className="mt-3 text-sm text-gray-400">
          Clear answers about the token, Lottery contract behavior, proposals, and risk.
        </p>
      </div>

      <div>
        {FAQS.map((item, i) => (
          <FAQItem
            key={item.q}
            q={item.q}
            a={item.a}
            answerId={`okbond-faq-answer-${i}`}
            open={openIdx === i}
            onToggle={() => setOpenIdx(openIdx === i ? null : i)}
          />
        ))}
      </div>
    </section>
  );
}
