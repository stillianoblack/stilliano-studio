export type ArticleCard = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href?: string;
  cta?: string;
  external?: boolean;
  /** When false, the card is prepared but not publicly linked. */
  published: boolean;
  statusLabel?: string;
};

export const articles: ArticleCard[] = [
  {
    id: "zero-to-one-lessons",
    title: "6 Lessons for Design Leaders Taking a Product from Zero-to-One",
    description:
      "What building products from scratch taught me about strategy, team leadership, feedback, and avoiding expensive mistakes.",
    image: "/images/Articles/6hardlesson.webp",
    imageAlt:
      "Cover artwork for 6 Lessons for Design Leaders Taking a Product from Zero-to-One",
    href: "https://www.linkedin.com/pulse/6-lessons-design-leaders-taking-product-from-tarus-d-stills-uatxe/",
    cta: "Read on LinkedIn",
    external: true,
    published: true,
  },
  {
    id: "enterprise-ia",
    title: "How We Simplified a Complex Enterprise Information Architecture",
    description:
      "A behind-the-scenes look at balancing customer needs, business objectives, content discoverability, and enterprise architecture.",
    image: "/images/Articles/ia_report.webp",
    imageAlt:
      "Cover artwork for How We Simplified a Complex Enterprise Information Architecture",
    published: false,
    statusLabel: "Publication pending",
  },
];
