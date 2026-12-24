/** State Farm Enterprise Architecture & Service Design — public media paths. */
const architecture = "/images/state-farm/architecture";

export const stateFarmArchitectureImages = {
  definingNav: `${architecture}/defining-nav.webp`,
  topology: `${architecture}/topology.webp`,
  definingStrategy: `${architecture}/defining-strategy.webp`,
  stepProcess: `${architecture}/step-process.webp`,
  whiteboard: `${architecture}/whiteboard.webp`,
  ecosystemJourney: `${architecture}/ecosystem-journey.webp`,
  autoInsuranceJourney: `${architecture}/auto-insurance-shopping-journey.webp`,
  applyForProducts: `${architecture}/apply-for-products.webp`,
  establishHierarchy: `${architecture}/establish-hierarchy-ontology.webp`,
  globalArchitecture: `${architecture}/global-architecture.webp`,
  globalArchitectureSitemap: `${architecture}/global-architecture-sitemap.webp`,
  insuranceGlobalArchitecture: `${architecture}/insurance-global-architecture.webp`,
  structuringMicrosites: `${architecture}/structuring-microsites.webp`,
  taxonomyLabels: `${architecture}/taxonomy-labels.webp`,
  consistencyDesignElements: `${architecture}/consistency-design-elements.webp`,
  treeTestingResults: `${architecture}/tree-testing-results.webp`,
  claimsLanding: `${architecture}/claims-landing-desktop.webp`,
  myStateFarmDesktop: `${architecture}/mystatefarm-desktop.webp`,
  productHubs: `${architecture}/product-hubs.webp`,
  insuranceNav: `${architecture}/insurance-nav.webp`,
  bankingNav: `${architecture}/banking-nav.webp`,
  investmentsNav: `${architecture}/investments-nav.webp`,
  panelHeader:
    "/images/Selected%20Works/StateFarm/ArchitectureStrategy/statefarm_panel_header_architecture.webp",
  panelSecondary:
    "/images/Selected%20Works/StateFarm/ArchitectureStrategy/statefarm_panel_3_architecture.webp",
  claimsHero:
    "/images/Selected%20Works/StateFarm/Claims/Hero_Thumbnail_state-farm-claims-full-page.webp",
  myStateFarmHero:
    "/images/Selected%20Works/StateFarm/MyStatefarm/Thumbnails_MyAccount_state-farm-hero.webp",
} as const;

export const stateFarmArchitectureImageSize = {
  definingNav: { width: 3022, height: 1700 },
  topology: { width: 750, height: 385 },
  definingStrategy: { width: 3028, height: 1694 },
  stepProcess: { width: 1000, height: 513 },
  whiteboard: { width: 1500, height: 506 },
  ecosystemJourney: { width: 3024, height: 1702 },
  autoInsuranceJourney: { width: 2910, height: 1650 },
  applyForProducts: { width: 2012, height: 1216 },
  establishHierarchy: { width: 750, height: 385 },
  globalArchitecture: { width: 3026, height: 1704 },
  globalArchitectureSitemap: { width: 1500, height: 819 },
  insuranceGlobalArchitecture: { width: 1500, height: 819 },
  structuringMicrosites: { width: 3026, height: 1700 },
  taxonomyLabels: { width: 1500, height: 819 },
  consistencyDesignElements: { width: 3022, height: 1700 },
  treeTestingResults: { width: 3016, height: 1696 },
  claimsLanding: { width: 1200, height: 3471 },
  myStateFarmDesktop: { width: 3600, height: 10578 },
  productHubs: { width: 1706, height: 1240 },
  insuranceNav: { width: 3456, height: 1950 },
  bankingNav: { width: 3456, height: 1950 },
  investmentsNav: { width: 3454, height: 1992 },
  panelHeader: { width: 7491, height: 2634 },
  panelSecondary: { width: 3276, height: 2634 },
  claimsHero: { width: 9988, height: 3512 },
  myStateFarmHero: { width: 9988, height: 3524 },
} as const;

export const stateFarmArchitectureResearchMetrics = [
  {
    value: "100%",
    label: "Eventual task completion during tree testing",
    detail:
      "All seven evaluated tasks reached eventual completion. This is a tree-testing research finding, not a production conversion or business outcome.",
  },
  {
    value: "7",
    label: "Navigation tasks evaluated",
    detail: "Seven navigation tasks were evaluated during tree testing.",
  },
  {
    value: "5",
    label: "Designers and content strategists led",
    detail: "Led 3 designers and 2 content strategists.",
  },
] as const;

export const stateFarmArchitectureRoutes = {
  overview: "/work/state-farm-collection",
  architecture: "/work/state-farm-architecture",
  claims: "/work/state-farm-claims",
  myStateFarm: "/work/mystatefarm",
} as const;

export const stateFarmNavSlides = [
  {
    id: "insurance",
    label: "Insurance",
    image: "insuranceNav",
    captionMeta: "Insurance",
    caption:
      "Organizing coverage around vehicles, property, business and personal needs, with direct access to savings opportunities.",
    alt: "State Farm Insurance navigation menu organizing Vehicle, Property, Business, and Personal coverage, with savings opportunities below.",
  },
  {
    id: "banking",
    label: "Banking",
    image: "bankingNav",
    captionMeta: "Banking",
    caption:
      "Separating personal banking, business banking and loans while providing direct access to frequently used banking resources.",
    alt: "State Farm Banking navigation menu separating Personal banking, Business banking, and Loans, with quick links to banking overviews.",
  },
  {
    id: "investments",
    label: "Investments",
    image: "investmentsNav",
    captionMeta: "Investments",
    caption:
      "Grouping investment, retirement and annuity products alongside educational resources and financial tools.",
    alt: "State Farm Investments navigation menu grouping investment, retirement, and annuity products with market and planning resources.",
  },
] as const;

export const stateFarmTreeTestingTasks = [
  {
    task: "Drive Safe & Save",
    result: "100% completion. 11% explored Learn With Us before locating the destination.",
  },
  {
    task: "Dune Buggy Insurance",
    result: "100% completion.",
  },
  {
    task: "Term Life Insurance",
    result: "100% completion.",
  },
  {
    task: "Motorcycle Loan",
    result: "100% completion. 22% explored Insurance before locating the loan under Banking.",
  },
  {
    task: "Workers' Compensation",
    result: "100% completion. 44% located it under Insurance.",
  },
  {
    task: "Business Visa",
    result: "100% completion. 56% located it under Banking.",
  },
  {
    task: "Roth IRA",
    result:
      "100% completion. Multiple participants explored more than one category under Investments and Retirement before locating it.",
  },
] as const;

export const stateFarmAuditColumns = [
  {
    title: "On other vehicle loan pages, not car loan pages",
    items: [
      "Hero language such as “Loans For Fun Times”",
      "Boat, RV, and motorcycle loan framing",
      "Opening copy written for recreational vehicles",
      "A loan FAQ document labeled for other vehicle types",
      "Minimum and maximum amounts that differ by vehicle type",
    ],
  },
  {
    title: "On car loan pages, not other vehicle loan pages",
    items: [
      "Hero language such as “Here to Help Keep You Moving”",
      "Car loan and rates framing",
      "New car, used car, and auto refinance language",
      "Purchase of a new or used car, SUV, or light truck",
      "Car-specific calculator links and a differently named FAQ document",
    ],
  },
  {
    title: "Shared across both page types",
    items: [
      "Apply Now module",
      "FDIC notice",
      "No application fees",
      "Payoff Protector language",
      "Shared eligibility, mileage, and lending-policy notes",
    ],
  },
] as const;
