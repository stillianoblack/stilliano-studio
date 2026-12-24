export type ExecutiveSummaryTeam =
  | string
  | {
      intro: string;
      members: readonly string[];
    };

export type ExecutiveSummaryData = {
  role: string;
  /** Optional label override for the role field (e.g. "Case Study Role"). */
  roleLabel?: string;
  team: ExecutiveSummaryTeam;
  teamLabel?: string;
  duration?: string;
  industry?: string;
  industryLabel?: string;
  ownership: readonly string[];
  ownershipLabel?: string;
  executivePartners?: readonly string[];
  executivePartnersLabel?: string;
  businessOutcomeLabel?: string;
  buildSpeed?: string;
  businessOutcome: string;
};

export const executiveSummaryBySlug = {
  montagecms: {
    role: "Head of Product & Design",
    team: "Cross-functional product team including UX, engineering, creators, product, and business stakeholders.",
    duration: "2+ Years",
    industry: "Streaming & Entertainment Technology",
    ownership: [
      "Product Vision",
      "Product Strategy",
      "Experience Architecture",
      "UX Direction",
      "Content Discovery",
      "Streaming Platform Architecture",
      "Creator Tools",
      "Design Systems",
      "Customer Research",
    ],
    executivePartners: [
      "Executive Leadership",
      "Engineering",
      "Product",
      "Content Creators",
      "Business Stakeholders",
    ],
    buildSpeed:
      "Creator dashboard: concept to working prototype in 1 week — designed in Figma, executed in Cursor",
    businessOutcome:
      "Created the zero-to-one framework for an independent streaming platform connecting creator workflows, audience engagement, and cross-platform entertainment experiences.",
  },
  "caidens-courage": {
    role: "Product & Design Lead, Creative Technologist",
    roleLabel: "Role",
    team: "Children, families and educators.",
    teamLabel: "Primary audiences",
    duration: "2023 – Present",
    industry: "Education Technology",
    ownershipLabel: "Responsibilities",
    ownership: [
      "Product vision and strategy",
      "Product architecture",
      "UX and UI design",
      "Interaction design",
      "Design systems",
      "Digital product development",
      "Educational experience design",
      "Product commercialization",
      "Distribution",
      "Testing and iteration",
    ],
    executivePartners: [
      "Student experience",
      "Family portal",
      "Facilitator portal",
      "Administrative portal",
    ],
    executivePartnersLabel: "Product experiences",
    businessOutcomeLabel: "Leadership",
    businessOutcome:
      "I led the product from its initial concept through design, development and launch, connecting the physical reading experience with a digital platform that supports continued learning at home and in the classroom.",
  },
  hbcugo: {
    role: "Head of Product, Design & Content",
    team: "Cross-functional team across Product, Marketing, Engineering, Analytics, Broadcast Operations, Content, Customer Support, and Executive Leadership.",
    duration: "2022–2024",
    industry: "Streaming & Sports Entertainment",
    ownership: [
      "Product Strategy",
      "Roadmaps",
      "Streaming Platforms",
      "Audience Growth",
      "Customer Experience",
      "Product Marketing",
      "Analytics",
      "Executive Communication",
    ],
    executivePartners: [
      "SVP",
      "CMO",
      "Engineering",
      "Analytics",
      "Marketing",
      "Broadcast Operations",
    ],
    businessOutcome:
      "Expanded the streaming ecosystem across Roku, Apple TV, Fire TV, mobile, and web while defining product strategy that supported audience growth and platform expansion.",
  },
  "amira-learning": {
    role: "UX Product Design Leader",
    team: {
      intro: "15+ Cross-functional including:",
      members: [
        "Product Manager",
        "Engineering",
        "UX Designers",
        "Game UX",
        "Game Artists",
        "Learning Scientists",
        "Researchers",
      ],
    },
    duration: "2 Years",
    industry: "Education Technology",
    ownership: [
      "Product Strategy",
      "UX Strategy",
      "Creative Direction",
      "Learning Experiences",
      "AI Product Vision",
      "Gameplay Systems",
      "Research Translation",
    ],
    executivePartners: [
      "Product Leadership",
      "Engineering",
      "Learning Science",
      "Research",
      "Education Leadership",
    ],
    businessOutcome:
      "Defined product strategy and interactive learning systems for an AI-powered literacy platform used by 4M+ students.",
  },
  "genius-sports": {
    role: "Principal Product Designer",
    team: "Cross-functional product organization across Product, Engineering, Marketing, Sales, Customer Success, and Executive Leadership.",
    ownership: [
      "Product Strategy",
      "Fan Engagement",
      "Product Marketing",
      "Executive Storytelling",
      "Customer Experience",
      "Design Systems",
    ],
    businessOutcome:
      "Defined strategic product experiences connecting sports organizations, sportsbooks, and fans through interactive engagement products.",
  },
  "state-farm-claims": {
    role: "Experience Architect & Design Team Lead",
    team: "Cross-functional claims experience team spanning design, research, content, product, and engineering.",
    industry: "Insurance & Financial Services",
    ownership: [
      "Experience strategy and vision",
      "Design leadership and coordination",
      "Planning and scope definition",
      "Information architecture",
      "Design execution and validation",
    ],
    businessOutcome:
      "Defined a connected claims ecosystem that made filing, tracking, process education, and self-service tools easier to discover across desktop and mobile.",
  },
  mystatefarm: {
    role: "Experience Architect & Design Team Lead",
    team: "Cross-functional portal team spanning design, research, content, product, and engineering.",
    industry: "Insurance & Financial Services",
    ownership: [
      "Experience strategy and vision",
      "Team leadership and design coordination",
      "Planning and scope definition",
      "Information architecture",
      "Research-informed design execution and validation",
    ],
    businessOutcome:
      "Established a shared architecture for managing products, services, and account information across the authenticated customer portal.",
  },
  "us-bank": {
    role: "Manager, Product Design II — Business Banking",
    team: "Six design team members focused on business banking experiences.",
    industry: "Banking & Financial Services",
    ownership: [
      "People management",
      "Design leadership",
      "Business banking experiences",
      "Enterprise integration",
      "Cross-functional partnership",
      "Design execution",
    ],
    businessOutcome:
      "Led six design team members focused on business banking experiences and supporting the strategic integration of State Farm banking services into U.S. Bank.",
  },
  "state-farm-architecture": {
    role: "Information Architect & Design Lead",
    team: "Led 3 designers and 2 content strategists.",
    duration: "2015–2020",
    industry: "Enterprise Digital Experience",
    industryLabel: "Scope",
    ownership: [
      "Information Architecture",
      "UX Strategy",
      "Service Design",
      "Content Strategy",
      "UI Design",
    ],
    ownershipLabel: "Disciplines",
    businessOutcome:
      "Established a shared information architecture and service-design direction for navigating insurance, banking, investments, and customer services across the State Farm digital ecosystem.",
  },
  "state-farm": {
    role: "Principal UX Architect",
    team: "Cross-functional teams across product, design, engineering, research, and global business units.",
    duration: "Enterprise Engagement",
    industry: "Insurance & Financial Services",
    ownership: [
      "Product Strategy",
      "Systems Thinking",
      "UX Architecture",
      "Executive Partnership",
      "Customer Experience",
      "Experience Direction",
    ],
    executivePartners: [
      "Directors",
      "Vice Presidents",
      "Product Leaders",
      "Design Leadership",
      "Engineering",
    ],
    businessOutcome:
      "Clarified complex enterprise systems and established scalable experience direction across My Accounts, Claims, and critical customer journeys.",
  },
} as const satisfies Record<string, ExecutiveSummaryData>;

export type ExecutiveSummarySlug = keyof typeof executiveSummaryBySlug;
