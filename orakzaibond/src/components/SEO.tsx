import { useEffect } from "react";

  interface SEOProps {
    title?: string;
    description?: string;
    canonical?: string;
    ogImage?: string;
    ogType?: "website" | "article" | "profile";
    structuredData?: object | object[];
    noIndex?: boolean;
  }

  const SITE_NAME = "Orakzai Bond";
  const DEFAULT_TITLE = "Orakzai Bond (OKBOND) | Blockchain Platform on Polygon";
  const DEFAULT_DESC =
    "Explore Orakzai Bond (OKBOND), a digital-asset project on Polygon. Review token information, ecosystem concepts, contract sources, and risk disclosures.";
  const DEFAULT_OG_IMAGE = "https://orakzaibond.com/opengraph.jpg";
  const BASE_URL = "https://orakzaibond.com";

  function setMeta(name: string, content: string, attr = "name") {
    let el = document.querySelector(`meta[${attr}="${name}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, name);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function setLink(rel: string, href: string) {
    let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
    if (!el) {
      const link = document.createElement("link") as HTMLLinkElement;
      link.rel = rel;
      document.head.appendChild(link);
      el = link;
    }
    el.href = href;
  }

  function setLD(id: string, data: object | object[]) {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement("script");
      el.setAttribute("type", "application/ld+json");
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(data);
  }

  function removeLD(id: string) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }

  function getCanonical(override?: string): string {
    if (override) return override;
    const url = new URL(window.location.href);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    return BASE_URL + path;
  }

  /** Hook — call at the top of a component body (no JSX needed) */
  export function useSEO(props: SEOProps) {
    const title = props.title;
    const description = props.description;
    const canonical = props.canonical;
    const ogImage = props.ogImage ?? DEFAULT_OG_IMAGE;
    const ogType = props.ogType ?? "website";
    const structuredData = props.structuredData;
    const noIndex = props.noIndex ?? false;

    useEffect(() => {
      const fullTitle = title ? `${title} — ${SITE_NAME}` : DEFAULT_TITLE;
      const desc = description ?? DEFAULT_DESC;
      const canon = getCanonical(canonical);

      document.title = fullTitle;
      setMeta("description", desc);
      setMeta(
        "robots",
        noIndex
          ? "noindex, nofollow"
          : "index, follow, max-image-preview:large, max-snippet:-1"
      );
      setLink("canonical", canon);
      setMeta("og:title", fullTitle, "property");
      setMeta("og:description", desc, "property");
      setMeta("og:image", ogImage, "property");
      setMeta("og:image:alt", "Orakzai Bond project artwork", "property");
      setMeta("og:url", canon, "property");
      setMeta("og:type", ogType, "property");
      setMeta("twitter:title", fullTitle);
      setMeta("twitter:description", desc);
      setMeta("twitter:image", ogImage);
      setMeta("twitter:image:alt", "Orakzai Bond project artwork");

      if (structuredData) {
        setLD("dynamic-ld", structuredData);
      } else {
        removeLD("dynamic-ld");
      }

      return () => {
        document.title = DEFAULT_TITLE;
      };
    }, [title, description, canonical, ogImage, ogType, noIndex, structuredData]);
  }

  /** Component — renders null, applies SEO via hook */
  export default function SEO(props: SEOProps) {
    useSEO(props);
    return null;
  }

  export const PAGE_SEO: Record<string, SEOProps> = {
    home: { description: DEFAULT_DESC, canonical: BASE_URL + "/" },
    faisalOrakzai: {
      title: "Faisal Orakzai | Founder of Orakzai Bond",
      description:
        "Official profile of Faisal Orakzai, founder of Orakzai Bond (OKBOND). Explore his work and the OKBOND project.",
      canonical: BASE_URL + "/faisal-orakzai",
      ogImage: "https://orakzaibond.com/faisal-orakzai-smiling.jpg",
      ogType: "profile",
      structuredData: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": `${BASE_URL}/#organization`,
            name: SITE_NAME,
            alternateName: "OKBOND",
            url: `${BASE_URL}/`,
            founder: { "@id": `${BASE_URL}/faisal-orakzai#person` },
          },
          {
            "@type": "WebSite",
            "@id": `${BASE_URL}/#website`,
            url: `${BASE_URL}/`,
            name: SITE_NAME,
            publisher: { "@id": `${BASE_URL}/#organization` },
          },
          {
            "@type": "Person",
            "@id": `${BASE_URL}/faisal-orakzai#person`,
            name: "Faisal Orakzai",
            url: `${BASE_URL}/faisal-orakzai`,
            image: "https://orakzaibond.com/faisal-orakzai-smiling.jpg",
            worksFor: { "@id": `${BASE_URL}/#organization` },
            sameAs: [
              "https://x.com/faisalorakzaii",
              "https://www.linkedin.com/in/faisalorakzaii",
              "https://www.instagram.com/faisalorakzaii",
              "https://web.facebook.com/faisalorakzaii",
              "https://tiktok.com/@chairmanorakzai",
              "https://github.com/faisalorakzai-lab",
            ],
          },
          {
            "@type": "ProfilePage",
            "@id": `${BASE_URL}/faisal-orakzai#profilepage`,
            url: `${BASE_URL}/faisal-orakzai`,
            name: "Faisal Orakzai | Official Founder Profile",
            description:
              "Official profile of Faisal Orakzai, founder of Orakzai Bond (OKBOND). Explore his work and the OKBOND project.",
            isPartOf: { "@id": `${BASE_URL}/#website` },
            mainEntity: { "@id": `${BASE_URL}/faisal-orakzai#person` },
            inLanguage: "en",
          },
        ],
      },
    },
    founder: {
      title: "Faisal Orakzai | Founder of Orakzai Bond (OKBOND)",
      description:
        "Learn about Faisal Orakzai, founder of Orakzai Bond (OKBOND), and explore the project's people, history, and ecosystem.",
      canonical: BASE_URL + "/founder",
      ogImage: "https://orakzaibond.com/faisal-orakzai-smiling.jpg",
      ogType: "profile",
    },
    about: {
      title: "About Orakzai Bond — Project Information",
      description:
        "Learn about Orakzai Bond (OKBOND), its mission, technology, ecosystem, and public information on Polygon.",
      canonical: BASE_URL + "/about",
    },
    token: {
      title: "OKBOND Token — Information & Contract on Polygon",
      description:
        "Explore OKBOND token information, Polygon contract references, token utility, and public project documentation.",
      canonical: BASE_URL + "/token",
    },
    tokenomics: {
      title: "Tokenomics — OKBOND Published Allocation Information",
      description:
        "Review the project's published OKBOND supply, distribution, vesting schedules, and token information. Token value and returns are not guaranteed.",
      canonical: BASE_URL + "/tokenomics",
    },
    staking: {
      title: "OKBOND Staking — Participation Information & Risks",
      description:
        "Explore the OKBOND staking interface and participation information. Staking rewards are not guaranteed, and token value or principal is not protected.",
      canonical: BASE_URL + "/staking",
    },
    ico: {
      title: "OKBOND Services & Utilities | Hotel, Transport, Property & Bill Inquiries",
      description:
        "Inquiry-only OKBOND hotel, transport, car-rental and utility services. Property cards appear only for admin-verified listings; bookings and payments are not connected.",
      canonical: BASE_URL + "/services",
    },
    dashboard: {
      title: "Dashboard — OKBOND Account Information",
      description:
        "Review available OKBOND account and on-chain information. Data may be delayed or unavailable; rewards, liquidity, and token value are not guaranteed.",
      canonical: BASE_URL + "/dashboard",
    },
    roadmap: {
      title: "Roadmap — Orakzai Bond OKBOND Development Milestones",
      description:
        "Review OKBOND project milestones and planned features. Roadmap items are forward-looking and subject to change.",
      canonical: BASE_URL + "/roadmap",
    },
    community: {
      title: "Community — Orakzai Bond OKBOND Holders Network",
      description:
        "Join the Orakzai Bond community. Connect with OKBOND holders, ambassadors, and DeFi enthusiasts worldwide.",
      canonical: BASE_URL + "/community",
    },
    communityHub: {
      title: "Community Hub — OKBOND Project Discussions",
      description:
        "Orakzai Bond community information and project discussions. Participation in digital assets involves risk.",
      canonical: BASE_URL + "/community-hub",
    },
    ambassador: {
      title: "Ambassador Program — Represent Orakzai Bond Globally",
      description:
        "Review the proposed Orakzai Bond ambassador program. Eligibility, terms, rewards, and availability depend on published program rules; rewards are not guaranteed.",
      canonical: BASE_URL + "/ambassador",
    },
    winners: {
      title: "Winners — OKBOND Lottery & Community Rewards",
      description:
        "Orakzai Bond winner announcements and Lottery information. Past results do not predict future outcomes; participation involves risk.",
      canonical: BASE_URL + "/winners",
    },
    lottery: {
      title: "Lottery — OKBOND Community Prize Draws by Orakzai Bond",
      description:
        "Review Lottery eligibility and contract behavior. The current conditional claim returns the full recorded deposit; the proposed 90/10 model is not implemented.",
      canonical: BASE_URL + "/lottery",
    },
    press: {
      title: "Press & Media — Orakzai Bond OKBOND News Coverage",
      description:
        "Orakzai Bond press coverage, media mentions, and official press releases. Media inquiries: contact Faisal Orakzai and the OKBOND team.",
      canonical: BASE_URL + "/press",
    },
    documents: {
      title: "Documents — Whitepaper, Project Information & Legal | Orakzai Bond",
      description:
        "Official Orakzai Bond documents, including the whitepaper, project information, tokenomics material, and legal disclosures.",
      canonical: BASE_URL + "/documents",
    },
    contact: {
      title: "Contact — Orakzai Bond OKBOND Support & Inquiries",
      description:
        "Get in touch with the Orakzai Bond team. Support, media inquiries, and investor relations for OKBOND.",
      canonical: BASE_URL + "/contact",
    },
    legal: {
      title: "Legal — Terms, Privacy & Disclaimers | Orakzai Bond",
      description:
        "Orakzai Bond legal information: terms of service, privacy policy, investment disclaimers, and risk disclosures for OKBOND token.",
      canonical: BASE_URL + "/legal",
    },
    team: {
      title: "Team — Orakzai Bond Leadership & OKBOND Organization",
      description:
        "Meet the Orakzai Bond team. Leadership, advisors, and organization structure behind OKBOND. Founded by Faisal Orakzai.",
      canonical: BASE_URL + "/team",
      ogImage: "https://orakzaibond.com/opengraph.jpg",
    },
    foundationPartnership: {
      title: "Orakzai Bond & Orakzai Foundation | 10% Profit Commitment",
      description:
        "Discover Orakzai Bond's commitment to allocate 10% of net profits toward Orakzai Foundation's humanitarian and community development mission.",
      canonical: BASE_URL + "/foundation-partnership",
    },
    vault: {
      title: "Vault — Reserve Information & Disclosure",
      description:
        "Review reserve-related project information and risk disclosures. No independent reserve attestation or real-asset backing is established here.",
      canonical: BASE_URL + "/vault",
    },
    guide: {
      title: "User Guide — Orakzai Bond OKBOND Platform",
      description:
        "User information for connecting a wallet and navigating the OKBOND interface. Digital-asset transactions and token value involve risk.",
      canonical: BASE_URL + "/guide",
    },
    rules: {
      title: "Rules — Orakzai Bond OKBOND Community & Platform Rules",
      description:
        "Project and Lottery rules, including eligibility and risk disclosures. The proposed 90/10 Lottery refund model is not implemented or guaranteed.",
      canonical: BASE_URL + "/rules",
    },
    security: {
      title: "Security — Orakzai Bond OKBOND Smart Contract Safety",
      description:
        "Inspect PolygonScan source verification and risk disclosures. Source verification is not an independent security audit; no Lottery audit is submitted.",
      canonical: BASE_URL + "/security",
    },
    system: {
      title: "System — Orakzai Bond OKBOND Platform Status & Metrics",
      description:
        "Available system information and on-chain metrics for the Orakzai Bond project. Data availability and accuracy may vary.",
      canonical: BASE_URL + "/system",
    },
    registry: {
      title: "Registry — OKBOND Holder Registry & On-Chain Records",
      description:
        "Explore the OKBOND registry interface and public on-chain record pages for the Orakzai Bond ecosystem.",
      canonical: BASE_URL + "/registry",
    },
  };
  
