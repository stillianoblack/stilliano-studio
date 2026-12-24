/** State Farm Claims case study — image paths (public/) */
const claims = "/images/Selected%20Works/StateFarm/Claims";

export const stateFarmClaimsImages = {
  hero: `${claims}/Hero_Thumbnail_state-farm-claims-full-page.webp`,
  landingDesktop: `${claims}/claims_landing_desktop.webp`,
  landingDesktopPreview: `${claims}/claims_landing_desktop_preview.webp`,
  autoLandingDesktopMobile: `${claims}/claims_auto_landing_desktop_mobile.webp`,
  oldExperience: `${claims}/old_claim_experience.webp`,
  portfolioHero: `${claims}/Hero_Thumbnail_state-farm-claims-full-page.webp`,
  portfolioSupportLeft: `${claims}/sf_thumbail_claims_bottom_left_3x.webp`,
  portfolioSupportRight: `${claims}/sf_thumbail_claims_bottom_right_3x.webp`,
} as const;

export const stateFarmClaimsImageSize = {
  hero: { width: 9988, height: 3512 },
  landingDesktop: { width: 1200, height: 3471 },
  landingDesktopPreview: { width: 1164, height: 3471 },
  autoLandingDesktopMobile: { width: 1966, height: 2116 },
  oldExperience: { width: 752, height: 658 },
} as const;

export const stateFarmClaimsImpactMetrics = [
  {
    value: "82%",
    label: "Claim completion rate",
    detail:
      "820 of 1,000 users who clicked Start a Claim reached the confirmation screen.",
    visual: { type: "fill" as const, percent: 82 },
  },
  {
    value: "29% → 12%",
    label: "Manual follow-up requests",
    detail:
      "Manual follow-up requests decreased from 29% to 12% following clearer photo-upload instructions.",
    visual: { type: "compare" as const, before: 29, after: 12 },
  },
  {
    value: "17 pts",
    label: "Follow-up reduction",
    detail:
      "This represents a reduction of 17 percentage points, or approximately 59% relative to the original rate.",
  },
] as const;

export const stateFarmClaimsResearchInsight = {
  value: "34%",
  label: "Drop-offs at receipt upload",
  detail:
    "34% of drop-offs occurred at the receipt-upload step, where mobile users encountered file-size errors. This is a research finding, not a positive outcome.",
} as const;

export const stateFarmClaimsLiveUrl = "https://www.statefarm.com/claims";

export const stateFarmClaimsRoleItems = [
  "Experience strategy and vision",
  "Design leadership and coordination",
  "Planning and scope definition",
  "Information architecture",
  "Design execution and validation",
] as const;

export const stateFarmClaimsResearchIntents = [
  {
    title: "Check claim status",
    body: "Customers arrived to check the status of an existing claim.",
  },
  {
    title: "File a new claim",
    body: "Customers arrived to start a new claim and needed a clear first step.",
  },
  {
    title: "Check claim payments",
    body: "Customers arrived to check on claim payments and related follow-up.",
  },
] as const;

export const stateFarmClaimsStrategyPoints = [
  {
    title: "Prominent filing and tracking",
    body: "File a claim and Track a claim sit at the top of the experience so the two most common jobs are immediately available.",
  },
  {
    title: "Navigation around customer needs",
    body: "The landing experience is organized around what customers came to do, rather than around internal page structures.",
  },
  {
    title: "Clearer process education",
    body: "The claims process is explained in plain language, with guided questions that help customers identify what happened.",
  },
  {
    title: "Discoverable self-service",
    body: "Category cards and supporting tools make auto, home, weather, liability, and business claims easier to find without leaving the digital experience.",
  },
  {
    title: "Desktop and mobile consistency",
    body: "The same filing, tracking, education, and help patterns carry across desktop and mobile so the journey stays familiar on either device.",
  },
  {
    title: "Connected help and workflows",
    body: "Help, navigation, FAQs, and claims workflows are connected so customers can continue without leaving to call an agent for basic guidance.",
  },
] as const;
