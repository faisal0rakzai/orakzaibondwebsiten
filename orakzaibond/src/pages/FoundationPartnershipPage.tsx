import { useSEO } from "@/components/SEO";
import FoundationPartnership from "@/components/FoundationPartnership";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://orakzaibond.com/foundation-partnership#webpage",
      url: "https://orakzaibond.com/foundation-partnership",
      name: "Orakzai Bond & Orakzai Foundation | 10% Profit Commitment",
      description: "Discover Orakzai Bond's 10% net-profit commitment supporting Orakzai Foundation's humanitarian and community development mission.",
      isPartOf: { "@id": "https://orakzaibond.com/#website" },
      about: [
        { "@id": "https://orakzaibond.com/#organization" },
        { "@id": "https://www.orakzai.org/#organization" },
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://www.orakzai.org/#organization",
      name: "Orakzai Foundation",
      url: "https://www.orakzai.org/",
      description: "An independent humanitarian and community development initiative focused on education, humanitarian assistance, opportunity and community development.",
    },
  ],
};

export default function FoundationPartnershipPage() {
  useSEO({
    title: "Orakzai Bond & Orakzai Foundation | 10% Profit Commitment",
    description: "Discover Orakzai Bond's commitment to allocate 10% of net profits toward Orakzai Foundation's humanitarian and community development mission.",
    canonical: "https://orakzaibond.com/foundation-partnership",
    structuredData,
  });

  return <FoundationPartnership />;
}
