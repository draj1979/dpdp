export const SITE = {
  name: "Kartavya Technology",
  legalName: "Inferex Pvt Ltd",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kartavyatech.com").replace(/\/$/, ""),
  email: "hello@kartavyatech.com",
  phone: "080-64345206",
  whatsapp: "https://wa.me/917795691794",
  linkedin: "https://linkedin.com/company/kartavyatech",
  twitter: "https://twitter.com/kartavyatech",
  office: "419, Asset Alcazar, Sarjapur Road, Bangalore, Karnataka, India",
  registered: "B-Hive, 27th Main, HSR, Bangalore 560102",
  mainSite: "https://kartavyatech.com/",
  // Date the regulatory content below was last reviewed against the Act and Rules.
  regReviewed: "December 2026",
};

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Our Approach" },
  { href: "/industries", label: "Industries" },
  { href: "/why-kartavya", label: "Why Kartavya" },
  { href: "/resources", label: "Resources" },
];

export const DISCLAIMER =
  "Kartavya Technology provides technology and implementation services. We are not a law firm, and nothing on this website is legal advice, a legal opinion or a statutory certification. DPDP compliance is determined by your legal obligations and how you apply them; no service guarantees compliance. Please consult qualified legal counsel for your specific obligations.";
