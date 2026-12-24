/** U.S. Bank case study — image paths (public/) */
const usBank = "/images/Selected%20Works/USBank";

export const usBankAnnouncementUrl =
  "https://www.usbank.com/about-us-bank/company-blog/article-library/us-bank-and-state-farm-offer-customers-new-business-banking-products.html";

export const usBankImages = {
  hero: `${usBank}/us-bank-state-farm-hero.webp`,
  paymentsRoom: `${usBank}/us-bank-business-center-payments-room.webp`,
  prototype: `${usBank}/us-bank-prototype.webp`,
  portfolioHero: `${usBank}/us-bank-portfolio-hero.webp`,
  portfolioPayments: `${usBank}/us-bank-portfolio-payments.webp`,
  portfolioPrototype: `${usBank}/us-bank-portfolio-prototype.webp`,
} as const;

export const usBankImageSize = {
  hero: { width: 4500, height: 3000 },
  paymentsRoom: { width: 1920, height: 1190 },
  prototype: { width: 1920, height: 870 },
} as const;

export const usBankRoleItems = [
  "People management",
  "Design leadership",
  "Business banking experiences",
  "Enterprise integration",
  "Cross-functional partnership",
  "Design execution",
] as const;

export const usBankLeadershipPillars = [
  {
    title: "Team direction",
    body: "Led six design team members focused on business banking experiences, setting design priorities and keeping the work aligned to the broader integration.",
  },
  {
    title: "People management",
    body: "Managed designers through an enterprise banking environment where product, design, and business partners needed a shared view of the customer experience.",
  },
  {
    title: "Design quality",
    body: "Guided execution across business banking workflows so the team could carry a consistent experience across desktop, tablet, and mobile.",
  },
  {
    title: "Strategic partnership",
    body: "Supported the design relationship between State Farm and U.S. Bank as banking services moved into the U.S. Bank ecosystem.",
  },
] as const;
