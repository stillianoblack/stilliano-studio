import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/data/site-seo";
import { CaseYouTubePlayCard } from "../../CaseYouTubePlayCard";
import { HbcugoInteractionFilm } from "../../HbcugoInteractionFilm";
import { HbcugoOverviewFilm } from "../../HbcugoOverviewFilm";
import { ExecutiveSummary } from "@/app/ExecutiveSummary";
import { CaseStudyImpactMetrics } from "@/app/CaseStudyImpactMetrics";
import { hbcuGoImpactMetrics } from "@/data/hbcugo-case-study";
import styles from "../../page.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "HBCU GO",
  description:
    "Building a culturally connected streaming ecosystem for HBCU sports and entertainment.",
  path: "/work/hbcugo",
});

const HERO_IMAGE_DESKTOP = "/images/Heros/HBCUgoCTV_Hero.webp";
const HERO_IMAGE_MOBILE = "/images/Heros/HBCUgo_hero_mobile.webp";

const challengeCards = [
  {
    title: "Event Discovery",
    image: "/images/Selected%20Works/HBCUgo/EventDiscovery.webp",
    body:
      "Helping audiences quickly understand what’s live, what’s upcoming, and what matters most, so discovery and navigation stay relevant.",
  },
  {
    title: "CTV Navigation",
    image: "/images/Selected%20Works/HBCUgo/CTVNavigation.webp",
    body: "Designing for lean-back environments where clarity and speed matter.",
  },
  {
    title: "Cultural Relevance",
    image: "/images/Selected%20Works/HBCUgo/CulturalRelevance.webp",
    body:
      "Balancing sports utility with the energy, pride, and storytelling of HBCU culture.",
  },
];

const approachPillars = [
  {
    title: "Product Experience",
    body: "Viewing flows, interface patterns, and audience journeys.",
  },
  {
    title: "Streaming Strategy",
    body: "CTV-first thinking for live sports and episodic content.",
  },
  {
    title: "Fan Engagement",
    body: "Moments designed to keep audiences connected beyond the game.",
  },
  {
    title: "Sponsor Visibility",
    body:
      "Digital surfaces that support brand partners without disrupting the viewer experience, giving sponsorship a place in the product.",
  },
];

const AUDIENCE_LOOP_DIAGRAM =
  "/images/Selected%20Works/HBCUgo/experienceachitecture/Hbcugo_diagrams_mobile_journey.webp";

const audienceLoopStages = [
  { title: "Discover" },
  {
    title: "Anticipate",
    items: ["Upcoming Games", "Schedules", "Notifications"],
  },
  {
    title: "Watch",
    items: ["Live Sports", "Real-Time Stats", "Game Day Experience"],
  },
  {
    title: "Engage",
    items: ["Community", "Commentary", "Highlights"],
  },
  {
    title: "Return",
    items: ["Recommended Content", "Upcoming Matchups"],
  },
  {
    title: "Grow",
    items: ["Audience Retention", "Platform Loyalty", "Subscriber Value"],
  },
] as const;

const journeySteps = [
  {
    title: "Discover",
    body:
      "Surfacing live matchups, featured events, and pathways into programming that feels immediate and clear.",
  },
  {
    title: "Watch",
    body:
      "A focused viewing layer built for live sports — stable hierarchy, readable states, and room for the moment.",
  },
  {
    title: "Engage",
    body:
      "Touchpoints that extend the broadcast — highlights, context, and reasons to stay through the final whistle.",
  },
  {
    title: "Return",
    body:
      "Rhythms and reminders that bring audiences back for the next game, series, or cultural moment.",
  },
];

const journeySupportStills = [
  {
    src: "/images/Selected%20Works/HBCUgo/HBCUGO_fanengagement_journey.webp",
    width: 1920,
    height: 1080,
  },
  {
    src: "/images/Selected%20Works/HBCUgo/HBCU_fanengagement.webp",
    width: 1920,
    height: 1080,
  },
] as const;

const visualLanguageStills = [
  {
    title: "Live Game Experience",
    image: "/images/Selected%20Works/HBCUgo/LiveGameExperience%20.webp",
    width: 1920,
    height: 1080,
  },
  {
    title: "CTV Interface System",
    image: "/images/Selected%20Works/HBCUgo/CTVInterfaceSystem.webp",
    width: 1920,
    height: 1080,
  },
  {
    title: "Event Landing Page",
    image: "/images/Selected%20Works/HBCUgo/EventLandingPage.webp",
    width: 1920,
    height: 1080,
  },
  {
    title: "Fan Engagement Moments",
    image: "/images/Selected%20Works/HBCUgo/FanEngagementMoments.webp",
    width: 1920,
    height: 1080,
  },
] as const;

const outcomeBullets = [
  "$7.5M budget managed across product, design, and vendor partnerships.",
  "50K → 200K+ monthly active users during platform expansion. This audience range is separate from the 29% year-over-year growth statement.",
  "30+ cross-functional collaborators across product, design, engineering, content, and broadcast",
  "Streaming across Roku, Apple TV, Fire TV, web, and mobile",
  "Product and design function established from the first hire",
];

const strategyFramework = [
  {
    label: "Platforms",
    items: ["Roku", "Apple TV", "Fire TV", "Mobile", "Web"],
  },
  {
    label: "Systems",
    items: ["CMS", "Scheduling", "Content Ops", "Community"],
  },
  {
    label: "Outcome",
    items: ["Discovery", "Engagement", "Retention"],
  },
] as const;

const engagementArchitectureBlocks = [
  {
    title: "Mapping the End-to-End Fan Experience",
    body:
      "We mapped the complete fan lifecycle—from awareness and ticket sales to game-day participation and post-game retention—to identify opportunities for deeper engagement.",
    image: "/images/Selected%20Works/HBCUgo/experienceachitecture/audience_loop.webp",
    alt: "HBCUgo audience engagement lifecycle diagram",
  },
  {
    title: "Building a Content Ecosystem for HBCU Culture",
    body:
      "We designed a scalable content architecture that unified live sports, original programming, educational content, campus culture, and community experiences into a single streaming destination.",
    image: "/images/Selected%20Works/HBCUgo/experienceachitecture/content_ecosystem.webp",
    alt: "HBCUgo content ecosystem architecture diagram",
  },
  {
    title: "Reducing Friction Across the 10-Foot Experience",
    body:
      "Authentication is one of the largest drop-off points in connected TV products. We redesigned the onboarding experience to streamline account creation, device activation, and content access across Roku, Apple TV, Fire TV, and web platforms.",
    image: "/images/Selected%20Works/HBCUgo/experienceachitecture/tenfoot_architecture.webp",
    alt: "HBCUgo ten-foot connected TV experience architecture diagram",
  },
] as const;

const platformLifeVideos = [
  {
    videoId: "BfMaqNtKr9g",
    title: "HBCUgo promotional asset — platform awareness",
  },
  {
    videoId: "2GnYo7MQPG8",
    title: "HBCUgo promotional asset — platform discovery",
  },
] as const;

const AUDIENCE_SEGMENTS = [
  {
    id: "students",
    title: "Students",
    body: "Campus culture and representation.",
  },
  {
    id: "alumni",
    title: "Alumni",
    body: "Community, connection and institutional pride.",
  },
  {
    id: "fans",
    title: "Sports Fans",
    body: "Live sports and original entertainment.",
  },
  {
    id: "advertisers",
    title: "Advertisers",
    body: "Culturally relevant advertising and sponsorship opportunities.",
  },
  {
    id: "distribution",
    title: "Distribution Partners",
    body: "Differentiated programming and expanded audience reach.",
  },
] as const;

const AUDIENCE_SPOKES = [
  { id: "students", x1: 50, y1: 31, x2: 50, y2: 13 },
  { id: "alumni", x1: 39, y1: 38, x2: 30, y2: 30 },
  { id: "fans", x1: 61, y1: 38, x2: 70, y2: 30 },
  { id: "advertisers", x1: 39, y1: 58, x2: 30, y2: 66 },
  { id: "distribution", x1: 61, y1: 58, x2: 70, y2: 66 },
] as const;

function AudienceOrbit() {
  return (
    <figure className="case-audience-orbit" aria-label="HBCU GO audience ecosystem">
      <svg
        className="case-audience-lines"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {AUDIENCE_SPOKES.map((spoke) => (
          <line
            key={spoke.id}
            x1={spoke.x1}
            y1={spoke.y1}
            x2={spoke.x2}
            y2={spoke.y2}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <img
        className="case-audience-hub"
        src="/images/hbcu-go/hbcugo-logo.webp"
        alt="HBCU GO"
        width={966}
        height={658}
      />
      <ul>
        {AUDIENCE_SEGMENTS.map((segment) => (
          <li key={segment.id} className="case-audience-node" data-id={segment.id}>
            <strong>{segment.title}</strong>
            <span>{segment.body}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export default function HBCUGoCaseStudyPage() {
  return (
    <div className="case-page case-page--hbcugo">
      <main>
        <section className="case-hero" aria-label="HBCUgo case study">
          <picture className="case-hero-media">
            <source media="(max-width: 768px)" srcSet={HERO_IMAGE_MOBILE} />
            <img
              src={HERO_IMAGE_DESKTOP}
              alt="HBCUgo hero"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div className="case-hero-overlay" aria-hidden />
          <div className="case-hero-pattern" aria-hidden />
          <div className={`${styles.inner} case-hero-content`}>
            <p className="case-hero-eyebrow">
              Product Strategy · Design Leadership · Streaming Innovation
            </p>
            <h1 className="case-hero-title display-heading display-heading-xl">
              HBCU GO
            </h1>
            <p className="case-hero-subtitle">
              Building a culturally connected streaming ecosystem for HBCU sports
              and entertainment.
            </p>
            <Link href="/product" className="case-hero-back">
              Back to Product →
            </Link>
          </div>
        </section>

        <ExecutiveSummary slug="hbcugo" />

        <CaseStudyImpactMetrics
          headingId="hbcugo-impact-heading"
          heading="Results & Business Impact"
          lead="These figures describe audience growth, year-over-year growth, budget responsibility, and cross-functional collaboration during the HBCU GO platform expansion."
          note="Audience growth during platform expansion was an organizational outcome of the broader product and creative work. The 29% figure is year-over-year growth attributed to The Culture Rebuild and is separate from the monthly active user range."
          metrics={hbcuGoImpactMetrics}
        />

        <section
          className="case-section section-spacing"
          aria-labelledby="product-strategy-heading"
        >
          <div className={styles.inner}>
            <p className="case-overview-kicker">Product Strategy &amp; Market Expansion</p>
            <h2
              id="product-strategy-heading"
              className="display-heading display-heading-xl"
            >
              Building a platform for growth.
            </h2>
            <p className="case-section-lead">
              Led the evolution of HBCUgo&apos;s digital ecosystem, connecting
              audience needs, live sports programming, product strategy, and
              streaming distribution across multiple platforms.
            </p>
            <dl className="case-strategy-brief">
              <div>
                <dt>Audience Expansion</dt>
                <dd>Reach new audiences through accessible digital experiences.</dd>
              </div>
              <div>
                <dt>Platform Evolution</dt>
                <dd>
                  Connect web, mobile, and CTV through a cohesive streaming
                  ecosystem.
                </dd>
              </div>
              <div>
                <dt>Business Growth</dt>
                <dd>
                  Support audience growth, commercial partnerships, and long-term
                  platform development.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          className="case-section section-spacing"
          aria-labelledby="leadership-heading"
        >
          <div className={styles.inner}>
            <p className="case-overview-kicker">Product &amp; Design Leadership</p>
            <h2 id="leadership-heading" className="display-heading display-heading-xl">
              Connecting vision to execution.
            </h2>
            <p className="case-section-lead">
              As the first product and design hire, my responsibility extended beyond
              the interface. I aligned business objectives, audience needs, and
              cross-functional teams around a shared product vision, establishing a
              foundation for scalable streaming experiences.
            </p>
            <figure className="case-artifact">
              <img
                src="/images/Selected%20Works/HBCUgo/stakeholderalignment.webp"
                alt="Stakeholder alignment diagram connecting Design, Engineering, Executives, and Content around the HBCU GO app"
                width={5661}
                height={3240}
                loading="lazy"
                decoding="async"
              />
              <figcaption>HBCU GO — Stakeholder Alignment Framework, 2022–2024.</figcaption>
            </figure>
          </div>
        </section>

        <section
          className="case-section case-page-overview-band section-spacing"
          aria-labelledby="overview-heading"
        >
          <div className={styles.inner}>
            <h2
              id="overview-heading"
              className="display-heading display-heading-xl case-overview-heading"
            >
              How do we create a streaming destination centered around HBCU
              culture?
            </h2>
            <div className="case-overview-video">
              <HbcugoOverviewFilm />
            </div>
            <div className="case-overview-strategy-only">
              <p className="case-overview-kicker">Audience Expansion Strategy</p>
              <h3 className="case-audience-title">Beyond the campus.</h3>
              <p className="case-section-lead">
                Expanding HBCU GO into a connected sports, culture and entertainment
                platform.
              </p>
              <AudienceOrbit />
              <h3 className="case-overview-subheading case-overview-kicker--spaced">
                Strategy
              </h3>
              <div className="case-overview-strategy-grid case-overview-strategy-grid--three">
                {strategyFramework.map((group) => (
                  <div key={group.label} className="case-overview-strategy-group">
                    <p className="case-overview-kicker">{group.label}</p>
                    <ul className="case-overview-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="case-section case-hbcugo-ux section-spacing"
          aria-labelledby="ux-heading"
        >
          <div className={styles.inner}>
            <p className="case-overview-kicker">UX &amp; Interaction Design</p>
            <h2 id="ux-heading" className="display-heading display-heading-xl">
              Building the HBCU sports audience loop.
            </h2>
            <p className="case-section-lead">
              I led the product experience across mobile, web, and connected
              television, connecting how fans discover games, engage with live
              programming, and return for future content.
            </p>
            <figure className="case-hbcugo-audience-loop-figure">
              <img
                src={AUDIENCE_LOOP_DIAGRAM}
                alt="HBCU GO mobile audience journey across three phones: onboarding, an upcoming game, and live football with a Grambling and SCSU scoreboard, labeled Anticipation, Action, and Recap"
                loading="lazy"
                decoding="async"
                width={1920}
                height={1080}
              />
            </figure>
            <div className="case-grid case-grid--3 case-hbcugo-ux-stages">
              <article className="case-card case-card--light">
                <h3 className="case-card-title">Anticipation</h3>
                <p className="case-card-body">
                  Helping fans discover upcoming games, explore teams, and prepare
                  for game day.
                </p>
              </article>
              <article className="case-card case-card--light">
                <h3 className="case-card-title">Action</h3>
                <p className="case-card-body">
                  Bringing live programming and relevant game information into the
                  viewing experience.
                </p>
              </article>
              <article className="case-card case-card--light">
                <h3 className="case-card-title">Recap</h3>
                <p className="case-card-body">
                  Helping fans follow results and discover what comes next.
                </p>
              </article>
            </div>
            <HbcugoInteractionFilm
              src="/videos/hbcugo-platform.mp4"
              poster="/videos/hbcugo-platform-poster.webp"
              ariaLabel="HBCU GO web interaction walkthrough"
              summary="Home, live sports discovery, schedules, on-demand, and search across the HBCU GO web experience."
            />
          </div>
        </section>

        <section
          className="case-section case-hbcugo-engagement section-spacing"
          aria-labelledby="engagement-heading"
        >
          <div className={styles.inner}>
            <h2
              id="engagement-heading"
              className="display-heading display-heading--light display-heading-xl case-hbcugo-engagement-title"
            >
              Audience Engagement Strategy
            </h2>
            <p className="case-hbcugo-engagement-lead">
              HBCU GO was designed to become the digital home for HBCU sports, culture,
              and community—creating a unified viewing experience across streaming
              platforms while increasing audience engagement and content discovery.
            </p>
            <figure className="case-artifact">
              <img
                src="/images/Selected%20Works/HBCUgo/competitiveanalysis.webp"
                alt="Bar chart of HBCU GO design-practice maturity before acquisition and after the transition"
                width={5661}
                height={3240}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                HBCU GO — Design-practice maturity before acquisition and after the
                transition. The chart compares standards, systems, rituals, alignment,
                and scalability. It is not a competitive landscape or an audience metric.
              </figcaption>
            </figure>

            {engagementArchitectureBlocks.map((block) => (
              <article key={block.title} className="case-hbcugo-engagement-block">
                <h3 className="case-hbcugo-engagement-block-title">{block.title}</h3>
                <p className="case-hbcugo-engagement-block-body">{block.body}</p>
                <figure className="case-hbcugo-engagement-figure">
                  <img
                    src={block.image}
                    alt={block.alt}
                    loading="lazy"
                    decoding="async"
                    width={1920}
                    height={1080}
                  />
                </figure>
              </article>
            ))}

            <blockquote className="case-hbcugo-engagement-quote">
              <p className="case-hbcugo-engagement-quote-kicker">Strategic Goal</p>
              <p className="case-hbcugo-engagement-quote-text">
                Create multiple entry points into the HBCU ecosystem while increasing
                content discovery and cross-category engagement.
              </p>
            </blockquote>

            <article className="case-hbcugo-engagement-block case-hbcugo-engagement-block--after-quote">
              <h3 className="case-hbcugo-engagement-block-title">
                Multi-Platform Experience
              </h3>
              <p className="case-hbcugo-engagement-block-body">
                Building the digital home for HBCU culture. Distribution across
                connected television, web, and mobile widened where audiences could
                enter the experience.
              </p>
              <figure className="case-hbcugo-engagement-figure">
                <img
                  src="/images/Selected%20Works/HBCUgo/experienceachitecture/OTTPlatforms_architecture.webp"
                  alt="HBCUgo multi-platform OTT architecture diagram"
                  loading="lazy"
                  decoding="async"
                  width={1920}
                  height={1080}
                />
              </figure>
            </article>
          </div>
        </section>

        <section
          className="case-section case-section-challenge section-spacing"
          aria-labelledby="challenge-heading"
        >
          <div className={`${styles.inner} case-challenge-intro`}>
            <h2 id="challenge-heading" className="display-heading">
              Live sports need more than a video player.
            </h2>
            <div className="case-challenge-cards">
              {challengeCards.map((card) => (
                <article key={card.title} className="case-card">
                  <h3 className="case-card-title">{card.title}</h3>
                  <p className="case-card-body">{card.body}</p>
                </article>
              ))}
            </div>
            <p className="case-section-lead case-section-lead--muted">
              Sports and streaming experiences require clear event hierarchy, intuitive
              navigation, strong content presentation, and engagement systems that
              support audiences before, during, and after the game. Live engagement
              was meant to give the broadcast value beyond passive viewing.
            </p>
            <p className="case-overview-kicker">Experience Architecture</p>
            <h3 className="display-heading display-heading-md">Designing beyond the player.</h3>
            <p className="case-section-lead">
              The streaming experience was structured around three foundational
              pillars: intuitive navigation, contextual fan engagement, and organized
              content discovery. Together, these principles established a scalable
              framework for connecting audiences with live sports, entertainment, and
              HBCU culture.
            </p>
            <figure className="case-artifact" id="experience-architecture">
              <img
                src="/images/Selected%20Works/HBCUgo/experienceframework.webp"
                alt="Early HBCU GO desktop exploration annotated with navigation, a game-day panel, and content rails. The frame includes placeholder copy."
                width={5661}
                height={4575}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                HBCU GO — Early experience architecture and product exploration.
                Placeholder labels in the frame were working notes, not shipped
                interface copy.
              </figcaption>
            </figure>
          </div>

          <div className={styles.inner}>
            <div className="case-visual-lang-layout case-challenge-sticky-layout">
              <aside
                className="case-visual-lang-sticky"
                aria-labelledby="challenge-sticky-heading"
              >
                <h3
                  id="challenge-sticky-heading"
                  className="case-visual-lang-sticky-title"
                >
                  The Challenge
                </h3>
                <div className="case-visual-lang-sticky-copy">
                  <p className="case-visual-lang-sticky-text">
                    Most sports platforms are designed to maximize viewing sessions.
                  </p>
                  <p className="case-visual-lang-sticky-text">
                    HBCU GO needed to build something larger: a digital destination that
                    could deepen cultural connection, increase content discovery, and turn
                    casual viewers into repeat community members.
                  </p>
                  <p className="case-visual-lang-sticky-text case-visual-lang-sticky-text--question">
                    How might we transform a one-time viewer into a returning fan?
                  </p>
                </div>
              </aside>
              <div className="case-visual-lang-stills" role="list">
                {challengeCards.map((card) => (
                  <figure
                    key={card.title}
                    className="case-visual-lang-still case-challenge-still-figure"
                    role="listitem"
                  >
                    <img
                      src={card.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={800}
                      height={500}
                    />
                  </figure>
                ))}
              </div>
            </div>
            <blockquote className="case-challenge-quote">
              <p>
                &ldquo;The Culture Rebuild&trade; transformed HBCU GO into a scalable
                streaming platform that contributed to 29% YoY growth.&rdquo;
              </p>
            </blockquote>
            <p className="case-section-lead case-section-lead--muted">
              The 29% figure is year-over-year growth attributed to The Culture
              Rebuild. It is separate from the 50K to 200K+ monthly active user range
              in the impact section.
            </p>
          </div>
        </section>

        <section
          className="case-section case-section-approach section-spacing"
          aria-labelledby="approach-heading"
        >
          <div className={styles.inner}>
            <h2 id="approach-heading" className="display-heading">
              A product strategy built around audience behavior.
            </h2>
            <p className="case-section-lead">
              The approach connected product thinking, content hierarchy, and brand
              presentation into one streaming experience. Instead of treating the
              platform as a passive destination, the experience was shaped around how
              audiences discover content, follow live events, and stay connected to
              culture.
            </p>
            <div className="case-grid case-grid--4">
              {approachPillars.map((p) => (
                <article key={p.title} className="case-card case-card--light">
                  <h3 className="case-card-title">{p.title}</h3>
                  <p className="case-card-body">{p.body}</p>
                </article>
              ))}
            </div>

            <article
              className="case-hbcugo-audience-loop"
              aria-labelledby="audience-loop-heading"
            >
              <p id="audience-loop-heading" className="case-hbcugo-audience-loop-intro">
                Building the HBCU Sports Audience Loop - Connecting discovery, engagement,
                and retention across mobile, web, and streaming platforms.
              </p>
              <div className="case-hbcugo-audience-loop-flow" role="list">
                {audienceLoopStages.map((stage) => (
                  <div key={stage.title} className="case-hbcugo-audience-loop-stage" role="listitem">
                    <p className="case-hbcugo-audience-loop-stage-title">{stage.title}</p>
                    {"items" in stage && stage.items.length > 0 ? (
                      <ul className="case-hbcugo-audience-loop-list">
                        {stage.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section
          className="case-section case-section-dark case-section-journey section-spacing"
          aria-labelledby="experience-heading"
        >
          <div className={styles.inner}>
            <h2
              id="experience-heading"
              className="display-heading display-heading--light"
            >
              From game discovery to post-event engagement.
            </h2>
            <p className="case-section-lead case-section-lead--muted">
              The experience system considered the full audience journey — from
              discovering a live matchup to navigating content, engaging with moments,
              and returning for future programming.
            </p>
            <p className="case-overview-kicker">Contextual Engagement</p>
            <h3 className="display-heading display-heading-md display-heading--light">
              Keeping fans connected beyond the game.
            </h3>
            <p className="case-section-lead case-section-lead--muted">
              Exploring a continuous fan experience through personalized game
              reminders, contextual live updates, and post-game results. The objective
              was to create meaningful opportunities for engagement throughout the
              sports viewing journey.
            </p>
            <figure className="case-artifact" id="contextual-engagement">
              <img
                src="/images/Selected%20Works/HBCUgo/contextualfanengagement.webp"
                alt="Phone concept for HBCU GO game-day reminders, a live score, and a play update. The screen includes FPO placeholders."
                width={5661}
                height={3240}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                HBCU GO — Contextual fan engagement concepts. FPO marks in the frame
                are placeholders. These explorations are not presented as shipped
                features.
              </figcaption>
            </figure>
            <ol className="case-journey" aria-label="Audience journey">
              {journeySteps.map((step, i) => (
                <li key={step.title} className="case-journey-step">
                  <span className="case-journey-index" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="case-journey-title">{step.title}</h3>
                    <p className="case-journey-body">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="case-journey-stills" role="group" aria-label="Fan engagement">
              <div className="case-journey-stills-pair">
                {journeySupportStills.map((still) => (
                  <figure
                    key={still.src}
                    className="case-journey-still case-journey-still--pair"
                  >
                    <img
                      src={still.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={still.width}
                      height={still.height}
                    />
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="case-section case-hbcugo-platform-life section-spacing"
          aria-labelledby="platform-life-heading"
        >
          <div className={styles.inner}>
            <h2
              id="platform-life-heading"
              className="display-heading display-heading--light display-heading-xl"
            >
              Bringing the Platform to Life
            </h2>
            <p className="case-hbcugo-platform-life-lead">
              To support adoption across streaming platforms, we developed a suite of
              promotional assets designed to drive awareness, engagement, and platform
              discovery.
            </p>
            <div className="case-hbcugo-platform-life-videos">
              {platformLifeVideos.map((video) => (
                <CaseYouTubePlayCard
                  key={video.videoId}
                  videoId={video.videoId}
                  title={video.title}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="case-section section-spacing" aria-labelledby="visual-heading">
          <div className={styles.inner}>
            <h2 id="visual-heading" className="display-heading display-heading-xl">
              A premium sports-streaming language.
            </h2>
            <p className="case-section-lead">
              The visual direction should feel cinematic, energetic, and culturally
              connected — using bold imagery, strong contrast, and interface systems
              that can scale across web, mobile, and connected TV. University-specific
              schedules strengthened cultural affinity, and shared experience
              standards kept the product consistent as it scaled.
            </p>
            <div className="case-visual-lang-layout">
              <aside
                className="case-visual-lang-sticky"
                aria-labelledby="visual-lang-sticky-heading"
              >
                <h3 id="visual-lang-sticky-heading" className="case-visual-lang-sticky-title">
                  Redesign Objective
                </h3>
                <p className="case-visual-lang-sticky-text">
                  We redesigned the product experience, content structure, and platform
                  systems to improve fan engagement, streamline discovery, and create a
                  scalable foundation for future growth across mobile, web, and connected
                  TV.
                </p>
              </aside>
              <div className="case-visual-lang-stills" role="list">
                {visualLanguageStills.map((item) => (
                  <figure
                    key={item.title}
                    className="case-visual-lang-still"
                    role="listitem"
                  >
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={item.width}
                      height={item.height}
                    />
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="case-section case-section-outcome section-spacing"
          aria-labelledby="outcome-heading"
        >
          <div className={styles.inner}>
            <p className="case-overview-kicker">Product &amp; Business Impact</p>
            <h2
              id="outcome-heading"
              className="display-heading display-heading-xl"
            >
              Designing for growth.
            </h2>
            <p className="case-section-lead">
              Audience growth during platform expansion was an organizational
              outcome of the broader product and creative work. The product and
              design function was built from the ground up, with streaming
              distribution across connected television, web, and mobile.
            </p>
            <ul className="case-outcome-list">
              {outcomeBullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <figure className="case-outcome-figure">
              <img
                src="/images/Selected%20Works/HBCUgo/experienceachitecture/DeepeningFanEngagement.webp"
                alt="HBCUgo deepening fan engagement architecture diagram"
                loading="lazy"
                decoding="async"
                width={1920}
                height={1080}
              />
            </figure>
          </div>
        </section>

        <section
          className="case-cta case-cta--editorial section-spacing"
          aria-labelledby="case-cta-heading"
        >
          <div className={`${styles.inner} case-cta-editorial-wrap`}>
            <h2
              id="case-cta-heading"
              className="display-heading display-heading-xl case-cta-editorial-headline"
            >
              <span className="case-cta-editorial-line">Building a streaming</span>
              <span className="case-cta-editorial-line">experience that</span>
              <span className="case-cta-editorial-line">needs to feel bigger?</span>
            </h2>
            <div className="case-cta-editorial-rule" aria-hidden />
            <div className="case-cta-editorial-row">
              <p className="case-cta-editorial-body">
                Shaping streaming, storytelling, and cultural audience experiences across
                product and brand ecosystems.
              </p>
              <Link href="/#contact" className="case-cta-editorial-button">
                Book Strategy Call
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
