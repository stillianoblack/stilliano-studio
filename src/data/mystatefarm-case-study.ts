/** MyStateFarm case study — image paths (public/) */
const account = "/images/Selected%20Works/StateFarm/MyStatefarm";

export const myStateFarmImages = {
  hero: `${account}/Thumbnails_MyAccount_state-farm-hero.webp`,
  wireframes: `${account}/wireframes_3x.webp`,
  desktop: `${account}/mystatefarm_desktop_3x.webp`,
  upcomingBills: `${account}/mystatefarm_desktop_upcomingbills_3x.webp`,
  mobile: `${account}/mystatefarm_mobile_3x.webp`,
  ecosystemMap: `${account}/sf_ecosystemmap_3x.webp`,
  productHubs: `${account}/sf_ecosystemmap_1_3x.webp`,
  sitemap: `${account}/mystatefarm_sitemap_3x.webp`,
  registrationFlow: `${account}/registrationflow_mystatefarm_3x.webp`,
  taxonomy: `${account}/sf_taxonomy_3x.webp`,
  authenticatedHelp: `${account}/authenticatedhelp_sf_3x.webp`,
  widgets: `${account}/Thumbnail_MyAccount_state-farm-architecture-map.webp`,
  portfolioHero: `${account}/Thumbnails_MyAccount_state-farm-hero.webp`,
  portfolioWidgets: `${account}/Thumbnail_MyAccount_state-farm-architecture-map.webp`,
  portfolioMobile: `${account}/Thumbnail_state-farm-Mystatefarm-mobile.webp`,
} as const;

export const myStateFarmImageSize = {
  hero: { width: 9988, height: 3524 },
  wireframes: { width: 6960, height: 4908 },
  desktop: { width: 3600, height: 10578 },
  upcomingBills: { width: 1800, height: 2193 },
  mobile: { width: 318, height: 5856 },
  ecosystemMap: { width: 3321, height: 3063 },
  productHubs: { width: 3459, height: 1971 },
  sitemap: { width: 3642, height: 1806 },
  registrationFlow: { width: 2094, height: 2814 },
  taxonomy: { width: 2835, height: 1926 },
  authenticatedHelp: { width: 2490, height: 2184 },
  widgets: { width: 1280, height: 1317 },
} as const;

export const myStateFarmImpactMetrics = [
  {
    value: "90%+",
    label: "Tree-testing task success",
    detail:
      "Task success in tree testing was above 90%. This figure describes tree-testing task success, not live production task completion.",
  },
  {
    value: "9",
    label: "Rounds of tree testing",
    detail:
      "Nine rounds of tree testing belonged to the wider State Farm global architecture initiative.",
  },
  {
    value: "2,400+",
    label: "Pages in the wider architecture",
    detail:
      "The 2,400+ page scope is attributed to the wider State Farm global architecture initiative, not to the MyStateFarm project alone.",
  },
] as const;

export const myStateFarmRoleItems = [
  "Experience strategy and vision",
  "Team leadership and design coordination",
  "Planning and scope definition",
  "Information architecture",
  "Research-informed design execution and validation",
] as const;

export const myStateFarmStrategyPillars = [
  {
    title: "Educate customers",
    body: "Help customers understand their products, coverage, bills, claims, and account options in one connected place.",
  },
  {
    title: "Demonstrate customer value",
    body: "Make the relationship with State Farm visible through account summaries, documents, payments, and relevant next steps.",
  },
  {
    title: "Increase self-service",
    body: "Give customers clearer paths to manage policies, pay bills, file or track claims, and find help without leaving the portal.",
  },
] as const;

/** State Farm Enterprise Technology and UX campaign film, cleared for public use. */
export const myStateFarmUxPracticeVideo = {
  src: "/videos/state-farm/technology-ux-atlanta.mp4",
  poster: "/videos/state-farm/technology-ux-atlanta-poster.webp",
  width: 1920,
  height: 1080,
  heading: "Inside State Farm's UX Design Practice",
  description:
    "Featured in State Farm's Enterprise Technology and UX campaign, highlighting the people, collaboration, and design practices behind its digital customer experiences.",
  credit:
    "Produced by State Farm. Tarus D. Stills is featured as a UX Architect Lead.",
} as const;

export const myStateFarmArchitectureDeliverables = [
  "Taxonomy spanning unauthenticated and authenticated experiences",
  "Sitemap for policy, billing, claims, and banking tasks",
  "Registration and onboarding flow into Account Overview",
  "Authenticated help flow from MyAccounts into product and global support",
  "Ecosystem maps connecting products, services, and account settings",
  "Product hubs linking insurance, banking, investments, and self-service",
] as const;
