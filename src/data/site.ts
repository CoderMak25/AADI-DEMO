import type {
  CapacityMetric,
  CertificationItem,
  EngineeringCardItem,
  FlowStepItem,
  NavLink,
  PassportDatum,
  PhilosophyCardItem,
  PortfolioItem,
  ProofMetric,
  StandardTileItem,
  SystemCardItem,
} from "@/types";

export const SITE_CONFIG = {
  name: "AADI",
  subtitle: "SUSTAINABILITY SOLUTIONS",
  tagline: "Denim. Engineered Differently.",
  url: "https://aadi.com",
  location: "Panipat, India",
  description:
    "Fast. Circular. Traceable. At scale. A connected denim garment manufacturing system built for brands that need speed, product, responsibility and proof — together.",
  recyclrTagline: "Aadi makes the garment. Recyclr™ keeps the material in motion.",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Systems", href: "#systems" },
  { label: "Factory", href: "#factory" },
  { label: "Circularity", href: "#loop" },
  { label: "Impact", href: "#proof" },
  { label: "Our Story", href: "#story" },
];

export const HERO_DATA = {
  kicker: "Next-generation denim garment manufacturing",
  titleStart: "DENIM.",
  titleAccent: "WITHOUT THE",
  titleEnd: "TRADE-OFFS.",
  lede: "Fast. Circular. Traceable. At scale. A connected denim garment manufacturing system built for brands that need speed, product, responsibility and proof — together.",
  primaryCta: { label: "Develop your collection ↗", href: "#contact" },
  secondaryCta: { label: "How we make denim differently ↓", href: "#systems" },
  mainImage: {
    src: "/images/rapid-machine.jpg",
    alt: "Aadi automated cutting technology",
  },
  cardImage: {
    src: "/images/loop-material.jpg",
    alt: "Circular denim material",
  },
  loopBadge: {
    lines: ["DENIMS", "THAT DON'T", "DIE."],
    sub: "AGAIN × AGAIN",
  },
  proofBar: [
    { title: "RAPID", subtitle: "Engineered for speed" },
    { title: "LOOP", subtitle: "Engineered for circularity" },
    { title: "BALANCE", subtitle: "Engineered for lower impact" },
    { title: "PROVEN", subtitle: "Traceability, not claims" },
  ] satisfies ProofMetric[],
};

export const MANIFESTO_DATA = {
  kicker: "The Aadi standard",
  headingLines: ["SUSTAINABILITY IS NOT", "AN AMBITION AT AADI."],
  headingEmphasis: "IT IS THE STANDARD.",
  paragraphs: [
    {
      prefix: "Our philosophy is simple: ",
      strong: "again, again & again.",
      suffix:
        " We keep resources in circulation — whether material, water, waste or energy — and engineer every process to take less, recover more and return value back into the system.",
    },
    {
      prefix: "",
      strong: "",
      suffix:
        "We don't ask brands to choose between responsibility and reality. We engineer both.",
    },
  ],
};

export const SYSTEMS_DATA = {
  kicker: "Three engineered systems",
  headingLines: ["ONE FACTORY.", "THREE WAYS TO BUILD BETTER DENIM."],
  description:
    "RAPID, LOOP and BALANCE answer three commercial realities: speed, circularity and resource intensity. All three sit on the same Aadi manufacturing baseline.",
  cards: [
    {
      id: "rapid",
      number: "01 / RAPID",
      titleLines: ["ENGINEERED", "FOR SPEED."],
      tag: "Fashion moves quickly. Your orders should too.",
      features: [
        "Precision spreading & cutting",
        "Connected stitching",
        "Lower-energy motor interventions",
        "QR-linked production visibility",
      ],
      mini: "FAST-FASHION TIMELINES. SENSIBLE-FASHION THINKING. ↗",
      image: "/images/rapid-machine.jpg",
      imageAlt: "Aadi RAPID automated cutting and connected stitching system",
    },
    {
      id: "loop",
      number: "02 / LOOP",
      titleLines: ["ENGINEERED", "FOR CIRCULARITY."],
      tag: "Waste becomes raw material.",
      features: [
        "Post-industrial + post-consumer integration",
        "Recycled fibre in-house",
        "Designed for circularity",
        "GRS + DPP + LCA traceability",
      ],
      mini: "WASTE → RECYCLE → FABRIC → JEANS → AGAIN. ↗",
      image: "/images/loop-material.jpg",
      imageAlt: "Aadi LOOP circular recycled denim fibre and fabric",
    },
    {
      id: "balance",
      number: "03 / BALANCE",
      titleLines: ["ENGINEERED", "FOR LOWER IMPACT."],
      tag: "The finish brands want. With less of what the planet doesn't.",
      features: [
        "Low-liquor washing",
        "Jeanologia laser + ozone",
        "Air drying where appropriate",
        "Dual ETP + ZLD",
      ],
      mini: "GOOD DENIM SHOULD NEVER HAVE TO CHOOSE. ↗",
      image: "/images/balance-laser.jpg",
      imageAlt: "Aadi BALANCE Jeanologia laser and ozone denim finishing",
    },
  ] satisfies SystemCardItem[],
};

export const PORTFOLIO_DATA = {
  kicker: "Our portfolio",
  headingLines: ["BUILT FOR THE WAY", "DENIM SELLS TODAY."],
  description:
    "From fast-moving commercial programs to circular capsules and lower-impact fashion denim, Aadi is designed around real brand calendars — not one sustainability niche.",
  items: [
    {
      number: "01 / CORE + COMMERCIAL",
      titleLines: ["EVERYDAY DENIM.", "BETTER ENGINEERED."],
      description:
        "Core fits, repeat programs and scalable commercial washes designed for consistency, speed and dependable execution.",
    },
    {
      number: "02 / FASHION + DEVELOPMENT",
      titleLines: ["STYLE FIRST.", "IMPACT LOWER."],
      description:
        "Trend-led silhouettes, washes, laser effects and finish development without making sustainability a compromise on aesthetics.",
    },
    {
      number: "03 / CIRCULAR COLLECTIONS",
      titleLines: ["WASTE IN.", "DENIM OUT."],
      description:
        "PIW/PCW integration, recycled fibres, circular design, traceability and brand-specific closed-loop development through Recyclr™.",
    },
  ] satisfies PortfolioItem[],
};

export const FACILITY_DATA = {
  kicker: "Our facilities & capacity",
  headingLines: ["CIRCULARITY.", "AT FACTORY SCALE."],
  lead: "Aadi brings development, cutting, stitching, washing, finishing, water treatment, material recovery and digital traceability into one manufacturing ecosystem in Panipat.",
  note: "Final public numbers should be locked to the latest verified operating data before launch.",
  metrics: [
    { value: "150K", label: "Garments / month design capacity*" },
    { value: "1,500 T", label: "Textile waste handled / month*" },
    { value: "300 T", label: "Recycled fibre / month*" },
    { value: "7–12 DAYS", label: "Development target*" },
    { value: "<60 DAYS", label: "Bulk cycle target*" },
    { value: "ONE SYSTEM", label: "Cut → stitch → wash → trace → recover" },
  ] satisfies CapacityMetric[],
};

export const STANDARDS_DATA = {
  kicker: "The Aadi Standard",
  headingLines: ["NOT AN UPGRADE.", "THE STARTING SPEC."],
  description:
    "Every Aadi denim program begins with a baseline of responsible manufacturing systems and traceability.",
  tiles: [
    {
      title: "ZERO MATERIAL WASTE",
      description: "Production textile waste routed into recycling pathways.",
    },
    {
      title: "ZERO LIQUID DISCHARGE",
      description: "Dual ETP + treatment, recovery and reuse.",
    },
    {
      title: "LOWER-IMPACT FINISHING",
      description: "Low-liquor, laser, ozone and responsible chemistry.",
    },
    {
      title: "LOW-ENERGY STITCHING ENGINEERING",
      description:
        "Co-developed machine interventions, efficient motors and production intelligence.",
    },
    {
      title: "CLEANER THERMAL SYSTEM",
      description:
        "No coal-fired boiler. Current LPG system should not be called fossil-free unless fuel source changes.",
    },
    {
      title: "RESOURCE-SMART DRYING",
      description: "Air drying where product and weather conditions permit.",
    },
    {
      title: "TRACEABLE MATERIALS",
      description: "GRS / RCS systems and documented material pathways.",
    },
    {
      title: "PROVEN TRACEABILITY",
      description:
        "GRS-supported chain of custody plus DPP + LCA data architecture at product level.",
    },
  ] satisfies StandardTileItem[],
};

export const ENGINEERING_DATA = {
  kicker: "Factory engineering",
  headingLines: ["WE HAVE RE-ENGINEERED", "THE PROCESS."],
  description:
    "The technology story must always translate into a buyer outcome: more control, lower resource intensity, better repeatability or better evidence.",
  cards: [
    {
      eyebrow: "RAPID / Cutting + stitching",
      titleLines: ["SMARTER STITCHING.", "LOWER ENERGY."],
      description:
        "Co-developed stitching interventions combine efficient motors, automation and live production intelligence to improve control and reduce avoidable energy use.",
      image: "/images/rapid-machine.jpg",
      imageAlt: "Smart denim stitching and automated cutting machinery",
    },
    {
      eyebrow: "BALANCE / Finishing",
      titleLines: ["AGE THE DENIM.", "NOT THE PROCESS."],
      description:
        "Jeanologia laser, ozone and low-liquor washing reduce dependence on selected conventional, water- and chemistry-intensive finishing steps.",
      image: "/images/balance-laser.jpg",
      imageAlt: "Jeanologia laser and ozone denim finishing process",
    },
  ] satisfies EngineeringCardItem[],
};

export const CIRCULARITY_FLOW_DATA = {
  kicker: "One-stop circular denim",
  headingLines: ["FROM WASTE TO JEANS.", "AND BACK AGAIN."],
  description:
    "Aadi/Recyclr connects post-industrial and post-consumer recovery with recycled fibres, denim development, garment manufacturing, finishing, DPP and recovery pathways.",
  steps: [
    { step: "01", titleLines: ["PIW + PCW", "Collection"] },
    { step: "02", titleLines: ["Sorting +", "Material Recovery"] },
    { step: "03", titleLines: ["Recycled Fibre +", "Fabric Integration"] },
    { step: "04", titleLines: ["Design +", "Garment Manufacturing"] },
    { step: "05", titleLines: ["Low-Impact", "Wash + Finish"] },
    { step: "06", titleLines: ["Proven", "Traceability"] },
    { step: "07", titleLines: ["Brand /", "Consumer"] },
    { step: "08", titleLines: ["Take-back +", "Recovery"] },
  ] satisfies FlowStepItem[],
  tagline: "AADI MAKES THE GARMENT. RECYCLR™ KEEPS THE MATERIAL IN MOTION. ↻",
};

export const PROOF_DATA = {
  kicker: "Proof, not promises",
  headingLines: ["TRACEABILITY.", "NOT CLAIMS."],
  description:
    "From material composition to manufacturing route and impact data, the product story should be supported by a traceable data layer — not just a hangtag.",
  quote: "If a claim matters, the data should travel with the garment.",
  passport: {
    eyebrow: "AADI DIGITAL PRODUCT PASSPORT",
    title: "Circular Denim / 01",
    subtitle: "Material. Process. Impact. Recovery.",
    data: [
      { label: "Recycled content", value: "Verified" },
      { label: "Material origin", value: "Traceable" },
      { label: "Wash route", value: "Documented" },
      { label: "Recovery pathway", value: "Designed" },
    ] satisfies PassportDatum[],
  },
};

export const CERTIFICATIONS_DATA = {
  kicker: "Certifications & assessments",
  heading: "THE STANDARD BEHIND THE STANDARD.",
  description:
    "Credential status must be shown precisely: certified, audited or assessed — and current validity verified before go-live.",
  items: [
    {
      name: "Higg FEM",
      description: "Facility environmental assessment",
      status: "verified",
    },
    {
      name: "Higg FSLM",
      description: "Facility social & labour assessment",
      status: "verified",
    },
    {
      name: "GRS + RCS",
      description: "Recycled-content and chain-of-custody systems",
      status: "verified",
    },
    {
      name: "SEDEX / SMETA 4-Pillar",
      description: "Ethical trade audit framework",
      status: "verified",
    },
    {
      name: "ISO 9001",
      description: "Quality management",
      status: "verified",
    },
    {
      name: "ISO 14001",
      description: "Environmental management",
      status: "verified",
    },
    {
      name: "ISO 45001",
      description: "Occupational health & safety",
      status: "verified",
    },
    {
      name: "DPP + LCA",
      description:
        "Product-level traceability and impact evidence architecture",
      status: "in-progress",
    },
  ] satisfies CertificationItem[],
  note: "Final website should visually separate VERIFIED / CURRENT from IN PROGRESS and show certificate validity where appropriate.",
};

export const PHILOSOPHY_DATA = {
  kicker: "The philosophy behind Aadi",
  headingLines: ["PEOPLE.", "PLANET.", "PROGRESS."],
  description:
    "For us, sustainability did not begin with a reporting framework. It begins with an older Indian idea: live as part of a larger whole, take with restraint, and leave enough for renewal.",
  cards: [
    {
      kicker: "People / Vasudhaiva Kutumbakam",
      title: "PEOPLE",
      sanskrit: "“वसुधैव कुटुम्बकम्”",
      description:
        "the world is one family. Aadi translates that idea into dignity, safety, skills, opportunity and a stronger role for women in manufacturing.",
      variant: "light",
    },
    {
      kicker: "Planet / Atharvaveda",
      title: "PLANET",
      sanskrit: "“माता भूमिः पुत्रोऽहं पृथिव्याः”",
      description:
        "Earth is my mother; I am her child. For us that means material should circulate, water should return, waste should become input, and resource use should be engineered with restraint.",
      variant: "dark",
    },
    {
      kicker: "Progress / Isha principle",
      title: "PROGRESS",
      sanskrit: "“तेन त्यक्तेन भुञ्जीथा”",
      description:
        "a principle often read as enjoyment through restraint. Progress at Aadi means better technology, better productivity and better products without assuming that growth must mean consuming more resources.",
      variant: "green",
    },
  ] satisfies PhilosophyCardItem[],
  footnote:
    "These references inspire Aadi's philosophy; they are not presented as ancient descriptions of modern sustainability or circular manufacturing.",
};

export const STORY_DATA = {
  kicker: "The story behind Aadi",
  headingLines: ["WE DIDN'T INVENT CIRCULARITY.", "WE REMEMBERED IT."],
  leadParagraph:
    "Long before sustainability became an industry vocabulary, Indian thought repeatedly returned to a simple relationship: humanity is part of a larger whole, not separate from it. Take with restraint. Preserve what has value. Return what can return.",
  originParagraphPrefix:
    "Aadi grew in Panipat — a place where discarded textiles have long been recovered, sorted and given another use. ",
  originHighlight:
    "Recycling was not added to our manufacturing business. Manufacturing grew out of recycling.",
  statement:
    "Aadi means beginning. Our philosophy is that every end should make another beginning possible.",
  closing:
    "Waste becomes fibre. Fibre becomes fabric. Fabric becomes denim. Denim comes back.",
};

export const CTA_DATA = {
  kicker: "Build with Aadi",
  heading: "LET'S ENGINEER YOUR NEXT DENIM PROGRAM.",
  actions: [
    {
      label: "Develop a collection ↗",
      href: "mailto:hello@aadi.com?subject=Develop%20a%20Collection",
    },
    {
      label: "Bring us your waste ↗",
      href: "mailto:hello@aadi.com?subject=Circular%20Waste%20Recovery",
    },
    {
      label: "Build a circular collaboration ↗",
      href: "mailto:hello@aadi.com?subject=Circular%20Collaboration",
    },
  ],
};

export const FOOTER_DATA = {
  description:
    "Next-generation denim garment manufacturing from Panipat, India. Aadi makes the garment. Recyclr™ keeps the material in motion.",
  exploreLinks: [
    { label: "RAPID / LOOP / BALANCE", href: "#systems" },
    { label: "Technology & Factory", href: "#factory" },
    { label: "Impact & Proof", href: "#proof" },
  ],
  workLinks: [
    { label: "Develop a collection", href: "#contact" },
    { label: "Circular program", href: "#loop" },
    { label: "Impact collaboration", href: "#proof" },
  ],
  legal:
    "Concept website design prototype. Impact numbers, assessment scores, certification validity and performance savings are intentionally not presented as final until verified against the approved source-of-truth dataset.",
};
