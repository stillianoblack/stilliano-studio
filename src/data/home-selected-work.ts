import type { FeaturedWorkProject } from "./selected-work";

export type HomeSelectedWorkItem = {
  title: string;
  category: string;
  image: string;
  href: string;
  imageAlt: string;
  objectPosition?: string;
};

export type HomeFeaturedResult = {
  value: string;
  label: string;
};

export type HomeFeaturedWorkCopy = {
  slug: string;
  role: string;
  title: string;
  headline: string;
  description: string;
  outcomes: string[];
  results?: HomeFeaturedResult[];
  resultsNote?: string;
  cta: string;
};

/** Homepage Selected Work order — independent of the full Portfolio listing. */
export const homeSelectedWorkSlugs = [
  "state-farm-architecture",
  "genius-sports",
  "hbcugo",
  "caidens-courage",
] as const;

/** Homepage Selected Work copy. Metrics reuse established figures only. */
export const homeFeaturedWork: HomeFeaturedWorkCopy[] = [
  {
    slug: "state-farm-architecture",
    role: "Information Architecture, UX Strategy, Service Design",
    title: "State Farm Architecture",
    headline: "Enterprise Information Architecture & Service Design",
    description:
      "Led enterprise information architecture and service design across State Farm's digital ecosystem, connecting product discovery, account management and customer service through a shared navigation strategy.",
    outcomes: [
      "Enterprise product strategy",
      "Information architecture",
      "Service design",
    ],
    results: [
      { value: "100%", label: "Eventual task completion during tree testing" },
      { value: "7", label: "Navigation tasks evaluated" },
      { value: "5", label: "Designers and content strategists led" },
    ],
    resultsNote:
      "The 100% figure describes eventual task completion during tree testing, not production conversion or business performance.",
    cta: "View Case Study",
  },
  {
    slug: "genius-sports",
    role: "Principal Product Designer",
    title: "Genius Sports",
    headline: "Building a connected platform for modern fan engagement.",
    description:
      "As Principal Product Designer, I led audience engagement and growth strategy across Genius Sports' fan-engagement platform — including Genius Reels, configurable B2B engagement widgets, and partner-facing product experiences — translating fan behavior insights into scalable product direction. I also created a Lean Design Framework that brought customers directly into discovery, validation, and beta development.",
    outcomes: [
      "Principal product design leadership",
      "Fan engagement technology",
      "Platform strategy",
    ],
    cta: "View Case Study",
  },
  {
    slug: "hbcugo",
    role: "Head of Product, Design & Content",
    title: "HBCU GO",
    headline: "Building the digital home for Black college sports.",
    description:
      "Led the streaming platform transformation across OTT, mobile, web, and connected TV, aligning live sports, cultural programming, audience engagement, and monetization through cross-functional product leadership.",
    outcomes: [
      "50K → 200K+ monthly active users",
      "29% YoY growth",
      "OTT + mobile + CTV",
    ],
    results: [
      { value: "50K → 200K+", label: "Monthly active users" },
      { value: "29%", label: "Year-over-year growth" },
      { value: "$7.5M", label: "Budget managed" },
      { value: "30+", label: "Cross-functional collaborators" },
    ],
    resultsNote:
      "Audience growth during platform expansion was an organizational outcome. The 29% figure is year-over-year growth attributed to The Culture Rebuild and is separate from the monthly active user range.",
    cta: "View Case Study",
  },
  {
    slug: "caidens-courage",
    role: "Product & Design Lead, Creative Technologist",
    title: "Caiden's Courage",
    headline: "0→1 Product Design & Learning Technology",
    description:
      "I created a connected learning ecosystem that brings together graphic novels, interactive activities, family progress tools and classroom experiences to help children develop confidence, focus and emotional awareness.",
    outcomes: [
      "0-to-1 product development",
      "Education technology",
      "End-to-end product ownership",
    ],
    cta: "View Case Study",
  },
];

/**
 * Set to false during visual review to keep the third architecture panel
 * on the static fallback image.
 */
export const STATE_FARM_ARCHITECTURE_HOME_MOTION = true;

const architectureThirdPanel = STATE_FARM_ARCHITECTURE_HOME_MOTION
  ? {
      label: "State Farm environmental motion for ISD Digital Atlanta",
      video: "/videos/state-farm/welcome-screen-isd.mp4",
      poster: "/videos/state-farm/welcome-screen-isd-poster.webp",
      fallbackImage: "/videos/state-farm/welcome-screen-isd-poster.webp",
      playWhenVisible: true,
      aspectRatio: "3276 / 2634",
      objectFit: "contain" as const,
      objectPosition: "center center",
      cardBackground: "#e8eaef",
      centerMedia: true,
    }
  : {
      label: "State Farm environmental motion still for ISD Digital Atlanta",
      image: "/videos/state-farm/welcome-screen-isd-poster.webp",
      aspectRatio: "3276 / 2634",
      objectFit: "contain" as const,
      objectPosition: "center center",
      cardBackground: "#e8eaef",
    };

/** Homepage Caiden thumbnail — product interfaces, independent of the Portfolio listing. */
export const homeCaidenMedia: FeaturedWorkProject["media"] = [
  {
    label: "Caiden's Courage brand, graphic novel, and digital product ecosystem",
    image:
      "/images/Selected%20Works/caidencourage/images/Marketing_Branding/Hero/Courage_Brand_Hero%20copy.webp",
    wide: true,
    aspectRatio: "1728 / 1117",
    objectFit: "contain",
    objectPosition: "center center",
    cardBackground: "#0f1728",
  },
  {
    label: "Caiden's Courage student adventure selection experience",
    image:
      "/images/Selected%20Works/caidencourage/images/Chooseyournextadventure.webp",
    aspectRatio: "3456 / 1744",
    objectFit: "contain",
    objectPosition: "center center",
    cardBackground: "#0b1526",
  },
  {
    label: "Caiden's Courage family dashboard",
    image:
      "/images/Selected%20Works/caidencourage/images/Device%20Mockups/1_dashboard_ui.webp",
    aspectRatio: "5148 / 2982",
    objectFit: "contain",
    objectPosition: "center top",
    cardBackground: "#f7f4ee",
  },
];

/** Homepage-only projects (not shown on archived WorkShowcase). */
export const homeOnlyWorkProjects: FeaturedWorkProject[] = [
  {
    slug: "state-farm-architecture",
    kicker: "INSURANCE / ENTERPRISE ARCHITECTURE",
    campaignTitle: "State Farm Architecture",
    headline: "Enterprise Information Architecture & Service Design",
    description:
      "I led information architecture and experience strategy across State Farm's digital ecosystem, connecting insurance, banking, investments and customer services.",
    metrics: [
      "INFORMATION ARCHITECTURE",
      "UX STRATEGY",
      "SERVICE DESIGN",
    ],
    href: "/work/state-farm-architecture",
    caseStudyCta: "View Case Study",
    media: [
      {
        label: "State Farm enterprise navigation and product experience",
        image:
          "/images/Selected%20Works/StateFarm/ArchitectureStrategy/statefarm_panel_header_architecture.webp",
        wide: true,
        aspectRatio: "7491 / 2634",
        objectFit: "contain",
        objectPosition: "center center",
        cardBackground: "#e8eaef",
      },
      {
        label: "State Farm banking overview across desktop and mobile",
        image:
          "/images/Selected%20Works/StateFarm/ArchitectureStrategy/statefarm_panel_3_architecture.webp",
        aspectRatio: "3276 / 2634",
        objectFit: "contain",
        objectPosition: "center center",
        cardBackground: "#e8eaef",
      },
      architectureThirdPanel,
    ],
  },
  {
    slug: "local-now",
    kicker: "STREAMING / FREE TV",
    campaignTitle: "Local Now",
    headline: "Free local TV across news, weather, channels, and movies.",
    description:
      "Streaming product experience for free local TV spanning live guide, discovery, and multi-device viewing.",
    metrics: ["FREE TV", "LIVE GUIDE", "MULTI-DEVICE"],
    href: "https://localnow.com/",
    media: [
      {
        label: "Local Now live guide experience",
        image: "/images/Selected%20Works/LocalNow/localnow-guide.webp",
        wide: true,
        aspectRatio: "16 / 9",
        objectFit: "cover",
        objectPosition: "center center",
      },
      {
        label: "Local Now free TV brand system",
        image: "/images/Selected%20Works/LocalNow/localnow-free-tv.webp",
        aspectRatio: "16 / 10",
        objectFit: "cover",
        objectPosition: "center center",
      },
      {
        label: "Local Now multi-device experience",
        image: "/images/Selected%20Works/LocalNow/localnow-devices.webp",
        aspectRatio: "16 / 10",
        objectFit: "cover",
        objectPosition: "center center",
        cardBackground: "#E8EEF0",
      },
    ],
  },
];

/** Editorial homepage Selected Work — title + image, minimal meta. */
export const homeSelectedWork: HomeSelectedWorkItem[] = [
  {
    title: "HBCU GO",
    category: "Head of Product, Design & Content",
    image: "/images/Portfolio%20Cards/HBCUgo/HBCUgo_grid_stilliano.webp",
    href: "/work/hbcugo",
    imageAlt: "HBCU GO streaming platform",
    objectPosition: "center center",
  },
  {
    title: "Local Now",
    category: "Product Design Lead",
    image: "/images/Selected%20Works/LocalNow/localnow-guide.webp",
    href: "https://localnow.com/",
    imageAlt: "Local Now free TV streaming experience",
    objectPosition: "center center",
  },
  {
    title: "Caiden's Courage",
    category: "Product & Design Lead, Creative Technologist",
    image: "/images/Heros/Caidencourage_Hero.webp",
    href: "/work/caidens-courage",
    imageAlt: "Caiden's Courage — original children's story world",
    objectPosition: "center 40%",
  },
  {
    title: "MontageCMS / Cutclass",
    category: "Head of Product & Design",
    image:
      "/images/Selected%20Works/MontageCMS/montageCMS_portfolio_cover%40caiden.webp",
    href: "/work/montagecms",
    imageAlt: "MontageCMS / Cutclass streaming platform",
    objectPosition: "center 42%",
  },
  {
    title: "Amira",
    category: "UX Product Design Leader",
    image: "/images/Heros/Amira_Hero.webp",
    href: "/work/amira-learning",
    imageAlt: "Amira learning experience",
    objectPosition: "center 35%",
  },
  {
    title: "Film / Production",
    category: "Producer • Content Strategy • Programming",
    image: "/images/Selected%20Works/2x2selected_works/narrative-film.webp",
    href: "/film",
    imageAlt: "Film and production work",
    objectPosition: "center center",
  },
];
