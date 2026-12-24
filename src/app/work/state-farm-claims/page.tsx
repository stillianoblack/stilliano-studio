import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/data/site-seo";
import { ExecutiveSummary } from "@/app/ExecutiveSummary";
import { StateFarmProjectNav } from "@/app/StateFarmProjectNav";
import { StateFarmLeadershipNote } from "@/app/StateFarmLeadershipNote";
import { CaseStudyImpactMetrics } from "@/app/CaseStudyImpactMetrics";
import {
  CaseStudyExpandableFigure,
  CaseStudyLightboxProvider,
} from "@/app/CaseStudyImageLightbox";
import styles from "../../page.module.css";
import {
  stateFarmClaimsImages,
  stateFarmClaimsImageSize,
  stateFarmClaimsImpactMetrics,
  stateFarmClaimsLiveUrl,
  stateFarmClaimsResearchInsight,
  stateFarmClaimsResearchIntents,
  stateFarmClaimsRoleItems,
  stateFarmClaimsStrategyPoints,
} from "@/data/state-farm-claims-case-study";

export const metadata: Metadata = buildPageMetadata({
  title: "State Farm Claims",
  description:
    "A case study on transforming State Farm’s fragmented digital claims experience into a unified customer journey.",
  path: "/work/state-farm-claims",
});

export default function StateFarmClaimsCaseStudyPage() {
  return (
    <div className="case-page case-page--state-farm case-page--state-farm-claims">
      <CaseStudyLightboxProvider>
        <main>
          <section className="case-hero" aria-label="State Farm Claims case study">
            <picture className="case-hero-media">
              <source media="(max-width: 768px)" srcSet={stateFarmClaimsImages.hero} />
              <img
                src={stateFarmClaimsImages.hero}
                alt="State Farm Claims landing experience on tablet and mobile"
                fetchPriority="high"
                decoding="async"
                style={{ objectPosition: "center center" }}
              />
            </picture>
            <div className="case-hero-overlay" aria-hidden />
            <div className="case-hero-pattern" aria-hidden />
            <div className={`${styles.inner} case-hero-content`}>
              <p className="case-hero-eyebrow">EXPERIENCE ARCHITECT &amp; DESIGN TEAM LEAD</p>
              <h1 className="case-hero-title display-heading display-heading-xl">
                State Farm Claims
              </h1>
              <p className="case-hero-subtitle">
                Transforming a Fragmented Claims Experience into a Unified Customer
                Journey
              </p>
              <div className="case-hero-actions">
                <a
                  href={stateFarmClaimsLiveUrl}
                  className="case-hero-live"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Live Experience
                </a>
                <Link href="/product" className="case-hero-back">
                  Back to Product →
                </Link>
              </div>
            </div>
          </section>

          <StateFarmProjectNav />

          <ExecutiveSummary slug="state-farm-claims" />

          <StateFarmLeadershipNote />

          <CaseStudyImpactMetrics
            headingId="sfc-performance-heading"
            heading="Results & Business Impact"
            lead="These figures describe claim completion and the change in manual follow-up after clearer photo-upload instructions."
            metrics={stateFarmClaimsImpactMetrics}
          />

          <section
            className="case-section case-sf-impact section-spacing"
            aria-labelledby="sfc-research-insight-heading"
          >
            <div className={styles.inner}>
              <h2
                id="sfc-research-insight-heading"
                className="display-heading display-heading-md"
              >
                Research Insight
              </h2>
              <p className="case-body case-section-lead">
                The receipt-upload finding identified a point of friction in the
                claims journey. It is documented here as a research insight, not as
                a positive outcome.
              </p>
              <div className="case-sf-metric-grid">
                <article className="case-sf-metric">
                  <p className="case-sf-metric-value">
                    {stateFarmClaimsResearchInsight.value}
                  </p>
                  <p className="case-sf-metric-label">
                    {stateFarmClaimsResearchInsight.label}
                  </p>
                  <p className="case-sf-metric-detail">
                    {stateFarmClaimsResearchInsight.detail}
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section
            className="case-section case-page-overview-band section-spacing"
            aria-labelledby="sfc-overview-heading"
          >
            <div className={styles.inner}>
              <h2
                id="sfc-overview-heading"
                className="display-heading display-heading-xl case-overview-heading"
              >
                Connecting fragmented claims touchpoints into one self-service
                journey.
              </h2>
              <div className="case-overview-media-block">
                <CaseStudyExpandableFigure
                  src={stateFarmClaimsImages.hero}
                  alt="Redesigned State Farm Claims landing experience across tablet and mobile"
                  width={stateFarmClaimsImageSize.hero.width}
                  height={stateFarmClaimsImageSize.hero.height}
                  className="case-montage-artifact-figure--overview"
                  loading="eager"
                />
              </div>
              <p className="case-body case-section-lead">
                I led the redesign of State Farm’s digital claims experience, defining
                the experience strategy, information architecture, and customer
                workflows necessary to connect fragmented touchpoints into a unified
                self-service experience.
              </p>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="sfc-role-heading"
          >
            <div className={styles.inner}>
              <h2 id="sfc-role-heading" className="display-heading display-heading-md">
                My Role
              </h2>
              <p className="case-body case-section-lead">
                Experience Architect &amp; Design Team Lead
              </p>
              <ul className="case-state-farm-focus-list" aria-label="Role responsibilities">
                {stateFarmClaimsRoleItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="sfc-challenge-heading"
          >
            <div className={styles.inner}>
              <h2
                id="sfc-challenge-heading"
                className="display-heading display-heading-md"
              >
                The Challenge
              </h2>
              <div className="case-body case-section-prose">
                <p>
                  The original unauthenticated claims experience lacked clear guidance
                  about the claims process. Disconnected pages and inconsistent
                  navigation made it difficult for customers to find information,
                  manage their claims independently, and discover available
                  self-service tools.
                </p>
                <p>
                  Customers often needed to leave the digital experience and contact
                  State Farm or their agent for assistance.
                </p>
              </div>
            </div>
          </section>

          <section
            className="case-section case-section-dark section-spacing"
            aria-labelledby="sfc-research-heading"
          >
            <div className={styles.inner}>
              <h2
                id="sfc-research-heading"
                className="display-heading display-heading-md display-heading--light"
              >
                Customer Research and Insights
              </h2>
              <p className="case-body case-section-lead case-section-lead--muted">
                Cognitive interviews, remote UserZoom testing, and competitive
                evaluations revealed three primary reasons customers visited an
                insurance claims landing page.
              </p>
              <div className="case-grid case-grid--4">
                {stateFarmClaimsResearchIntents.map((item) => (
                  <article key={item.title} className="case-card">
                    <h3 className="case-card-title">{item.title}</h3>
                    <p className="case-card-body">{item.body}</p>
                  </article>
                ))}
              </div>
              <p className="case-body case-section-prose case-section-lead--muted">
                Research identified opportunities to make filing and tracking
                immediately accessible, provide clearer education about the claims
                process, and increase awareness of available self-service tools.
              </p>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="sfc-strategy-heading"
          >
            <div className={styles.inner}>
              <h2
                id="sfc-strategy-heading"
                className="display-heading display-heading-md"
              >
                Experience Strategy
              </h2>
              <p className="case-body case-section-lead">
                Translate research findings into a connected claims ecosystem that
                prioritizes customer intent over organizational complexity.
              </p>
              <div className="case-grid case-grid--4">
                {stateFarmClaimsStrategyPoints.map((item) => (
                  <article key={item.title} className="case-card case-card--light">
                    <h3 className="case-card-title">{item.title}</h3>
                    <p className="case-card-body">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            className="case-section case-section-dark section-spacing"
            aria-labelledby="sfc-execution-heading"
          >
            <div className={styles.inner}>
              <h2
                id="sfc-execution-heading"
                className="display-heading display-heading-md display-heading--light"
              >
                Design Execution
              </h2>
              <p className="case-body case-section-lead case-section-lead--muted">
                The redesigned claims landing page, desktop and mobile experiences,
                and auto claims landing page show how the strategy became a usable
                customer journey.
              </p>
              <CaseStudyExpandableFigure
                src={stateFarmClaimsImages.landingDesktopPreview}
                alt="State Farm Claims redesigned desktop landing page"
                width={stateFarmClaimsImageSize.landingDesktopPreview.width}
                height={stateFarmClaimsImageSize.landingDesktopPreview.height}
                lightboxSrc={stateFarmClaimsImages.landingDesktop}
                lightboxWidth={stateFarmClaimsImageSize.landingDesktop.width}
                lightboxHeight={stateFarmClaimsImageSize.landingDesktop.height}
                preview="upper-half"
                previewAspect="1164 / 1736"
                className="case-sf-design-preview"
                captionClassName="case-visual-caption case-visual-caption--dark"
                captionMeta="Claims landing"
                caption="Desktop claims center with filing, tracking, education, FAQs, and process navigation. Open the preview to view the complete page."
              />
              <CaseStudyExpandableFigure
                src={stateFarmClaimsImages.autoLandingDesktopMobile}
                alt="State Farm Claims landing and Auto Claims landing on desktop and mobile"
                width={stateFarmClaimsImageSize.autoLandingDesktopMobile.width}
                height={stateFarmClaimsImageSize.autoLandingDesktopMobile.height}
                preview="tall"
                captionClassName="case-visual-caption case-visual-caption--dark"
                captionMeta="Desktop and mobile"
                caption="Claims landing and auto claims landing carried across desktop and mobile. Open the preview to view the complete composition."
              />
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="sfc-impact-heading"
          >
            <div className={styles.inner}>
              <h2
                id="sfc-impact-heading"
                className="display-heading display-heading-md"
              >
                Designed for Lasting Impact
              </h2>
              <div className="case-body case-section-prose">
                <p>
                  More than eight years after the original design work, key elements
                  of the experience remain visible on State Farm’s live website,
                  demonstrating the longevity of a customer-centered experience
                  strategy.
                </p>
              </div>
              <p className="case-sf-live-wrap">
                <a
                  href={stateFarmClaimsLiveUrl}
                  className="case-sf-live-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Live Experience
                </a>
              </p>
            </div>
          </section>

          <section
            className="case-cta case-cta--editorial section-spacing"
            aria-labelledby="sfc-next-heading"
          >
            <div className={styles.inner}>
              <div className="case-cta-editorial-wrap">
                <h2
                  id="sfc-next-heading"
                  className="case-cta-editorial-headline display-heading"
                >
                  <span className="case-cta-editorial-line">Continue exploring</span>
                </h2>
                <div className="case-cta-editorial-row">
                  <p className="case-cta-editorial-body">
                    Continue to the MyStateFarm authenticated portal redesign, or
                    return to the product portfolio.
                  </p>
                  <div className="case-cta-editorial-actions">
                    <Link href="/work/mystatefarm" className="case-cta-editorial-button">
                      MyStateFarm
                    </Link>
                    <Link href="/product" className="case-cta-editorial-link-secondary">
                      Product Portfolio
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </CaseStudyLightboxProvider>
    </div>
  );
}
