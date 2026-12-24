import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/data/site-seo";
import { ExecutiveSummary } from "@/app/ExecutiveSummary";
import { CaseStudyImpactMetrics } from "@/app/CaseStudyImpactMetrics";
import {
  CaseStudyExpandableFigure,
  CaseStudyLightboxProvider,
} from "@/app/CaseStudyImageLightbox";
import { StateFarmProjectNav } from "@/app/StateFarmProjectNav";
import { StateFarmLeadershipNote } from "@/app/StateFarmLeadershipNote";
import { StateFarmAuditArtifact } from "@/app/StateFarmAuditArtifact";
import { StateFarmNavShowcase } from "@/app/StateFarmNavShowcase";
import {
  stateFarmArchitectureImages,
  stateFarmArchitectureImageSize,
  stateFarmArchitectureResearchMetrics,
  stateFarmArchitectureRoutes,
  stateFarmAuditColumns,
  stateFarmNavSlides,
  stateFarmTreeTestingTasks,
} from "@/data/state-farm-architecture-case-study";
import styles from "../../page.module.css";
import studyStyles from "../../state-farm.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "State Farm Architecture",
  description:
    "A case study on enterprise information architecture, service design, and navigation strategy across State Farm’s digital ecosystem.",
  path: stateFarmArchitectureRoutes.architecture,
});

export default function StateFarmArchitectureCaseStudyPage() {
  return (
    <div className="case-page case-page--state-farm case-page--state-farm-architecture">
      <CaseStudyLightboxProvider>
        <main>
          <section className="case-hero" aria-label="State Farm Architecture case study">
            <picture className="case-hero-media">
              <source
                media="(max-width: 768px)"
                srcSet={stateFarmArchitectureImages.panelHeader}
              />
              <img
                src={stateFarmArchitectureImages.panelHeader}
                alt="State Farm architecture header showing insurance navigation, product pages, and the State Farm brand"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            <div className="case-hero-overlay" aria-hidden />
            <div className="case-hero-pattern" aria-hidden />
            <div className={`${styles.inner} case-hero-content`}>
              <p className="case-hero-eyebrow">
                Information Architect &amp; Design Lead
              </p>
              <h1 className="case-hero-title display-heading display-heading-xl">
                State Farm Architecture
              </h1>
              <p className="case-hero-subtitle">
                Designing the architecture behind a connected customer experience.
              </p>
              <p className="case-hero-intro">
                Leading enterprise information architecture, service design and
                navigation strategy across State Farm&apos;s digital ecosystem.
              </p>
              <div className="case-hero-actions">
                <Link
                  href={stateFarmArchitectureRoutes.overview}
                  className="case-hero-back"
                >
                  State Farm overview →
                </Link>
                <Link href="/product" className="case-hero-back">
                  Back to Product →
                </Link>
              </div>
            </div>
          </section>

          <StateFarmProjectNav />

          <ExecutiveSummary slug="state-farm-architecture" />

          <StateFarmLeadershipNote
            items={[
              { label: "Role", value: "Information Architect & Design Lead" },
              {
                label: "Team Leadership",
                value: "Led 3 designers and 2 content strategists.",
              },
              { label: "Scope", value: "Enterprise Digital Experience" },
              {
                label: "Disciplines",
                value:
                  "Information Architecture, UX Strategy, Service Design, Content Strategy and UI Design.",
              },
            ]}
            copy="I led the architecture work with three designers and two content strategists, in collaboration with product, engineering, research, content, and business partners."
          />

          <CaseStudyImpactMetrics
            headingId="sfa-research-heading"
            heading="Research & Validation"
            lead="These figures describe tree-testing research and team leadership. They are not production conversion metrics or business outcomes."
            metrics={stateFarmArchitectureResearchMetrics}
          />

          <section className="case-section section-spacing" aria-labelledby="sfa-challenge">
            <div className={styles.inner}>
              <h2 id="sfa-challenge" className="display-heading display-heading-md">
                One customer. Multiple destinations.
              </h2>
              <div className="case-body case-section-prose">
                <p>
                  State Farm&apos;s digital ecosystem spanned insurance, banking,
                  investments, claims and independent microsites. Customers often
                  needed to move between these experiences to accomplish a single
                  task.
                </p>
                <p>
                  My challenge was to establish a shared architecture that
                  connected product discovery, account management and customer
                  service across the enterprise.
                </p>
              </div>
              <div className={studyStyles.pair}>
                <CaseStudyExpandableFigure
                  src={stateFarmArchitectureImages.topology}
                  alt="Topology diagram connecting www.statefarm.com to insurance, banking, claims, authenticated accounts, customer care, and independent microsites."
                  width={stateFarmArchitectureImageSize.topology.width}
                  height={stateFarmArchitectureImageSize.topology.height}
                  captionMeta="Topology"
                  caption="Mapping the relationships between products, services and customer touchpoints."
                />
                <CaseStudyExpandableFigure
                  src={stateFarmArchitectureImages.establishHierarchy}
                  alt="Hierarchy diagram separating unauthenticated product hubs from authenticated My Products tasks, with microsites supporting the structure."
                  width={stateFarmArchitectureImageSize.establishHierarchy.width}
                  height={stateFarmArchitectureImageSize.establishHierarchy.height}
                  captionMeta="Hierarchy"
                  caption="Connecting public product discovery with authenticated account management."
                />
              </div>
            </div>
          </section>

          <section className="case-section section-spacing" aria-labelledby="sfa-strategy">
            <div className={styles.inner}>
              <h2 id="sfa-strategy" className="display-heading display-heading-md">
                Establishing a shared direction.
              </h2>
              <p className="case-body case-section-lead">
                The work began by aligning web strategy, naming, content
                structure, and information hierarchy.
              </p>
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.definingStrategy}
                alt="Define Strategy slide connecting web strategy, nomenclature, and business strategy."
                width={stateFarmArchitectureImageSize.definingStrategy.width}
                height={stateFarmArchitectureImageSize.definingStrategy.height}
                captionMeta="Define strategy"
                caption="Web strategy, naming, and business strategy treated as one direction."
              />
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.stepProcess}
                alt="Four-step process showing content audit, sitemaps, metadata and tags, and SWOT analysis."
                width={stateFarmArchitectureImageSize.stepProcess.width}
                height={stateFarmArchitectureImageSize.stepProcess.height}
                captionMeta="Documented process"
                caption="Content audit, sitemaps, metadata and taxonomy, and SWOT analysis."
              />
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.whiteboard}
                alt="Whiteboard sketches exploring page levels, product pages, My Accounts, servicing tasks, and acquisition paths."
                width={stateFarmArchitectureImageSize.whiteboard.width}
                height={stateFarmArchitectureImageSize.whiteboard.height}
                captionMeta="Whiteboard exploration"
                caption="Early sketches of page levels, product pages, servicing, and account tasks."
              />
            </div>
          </section>

          <section
            className="case-section case-section-dark section-spacing"
            aria-labelledby="sfa-journeys"
          >
            <div className={styles.inner}>
              <h2
                id="sfa-journeys"
                className="display-heading display-heading-md display-heading--light"
              >
                Following the customer beyond the screen.
              </h2>
              <p className="case-body case-section-lead case-section-lead--muted">
                Customer goals moved across digital tools, agents, and servicing.
                The journey maps record that path as it was observed.
              </p>
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.ecosystemJourney}
                alt="ASIA Ecosystem Customer Journey diagram covering awareness, consideration, apply, and informed stages across informational, acquisition, servicing, and advertising."
                width={stateFarmArchitectureImageSize.ecosystemJourney.width}
                height={stateFarmArchitectureImageSize.ecosystemJourney.height}
                captionClassName="case-visual-caption case-visual-caption--dark"
                captionMeta="Ecosystem journey"
                caption="Awareness, consideration, application, and retention across help, claims, billing, and accounts."
              />
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.autoInsuranceJourney}
                alt="Auto Insurance Shopping Journey map showing customer stages, channel handoffs, and historical drop-off observations."
                width={stateFarmArchitectureImageSize.autoInsuranceJourney.width}
                height={stateFarmArchitectureImageSize.autoInsuranceJourney.height}
                captionClassName="case-visual-caption case-visual-caption--dark"
                captionMeta="Auto insurance shopping journey"
                caption="Shopping, purchase, and servicing across digital tools and agents, including historical drop-off observations."
              />
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.applyForProducts}
                alt="Apply for Products service design map covering discovery, apply, register, and payment across activity, behavior, touchpoints, methods, and channels."
                width={stateFarmArchitectureImageSize.applyForProducts.width}
                height={stateFarmArchitectureImageSize.applyForProducts.height}
                captionClassName="case-visual-caption case-visual-caption--dark"
                captionMeta="Service design"
                caption="Discovery, application, registration, and payment across channels and touchpoints."
              />
            </div>
          </section>

          <section className="case-section section-spacing" aria-labelledby="sfa-ia">
            <div className={styles.inner}>
              <h2 id="sfa-ia" className="display-heading display-heading-md">
                Giving the ecosystem a structure.
              </h2>
              <p className="case-body case-section-lead">
                The proposed architecture organized public product hubs and
                authenticated tasks around Insurance, Banking and Loans,
                Investments, and Small Business.
              </p>
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.globalArchitecture}
                alt="Global Architecture slide showing Insurance, Bank and Loans, Investment, and Small Business under www.statefarm.com, with My Accounts and Help Center."
                width={stateFarmArchitectureImageSize.globalArchitecture.width}
                height={stateFarmArchitectureImageSize.globalArchitecture.height}
                captionMeta="Global architecture"
                caption="Four product areas under the homepage, with My Accounts and Help Center as supporting destinations."
              />
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.globalArchitectureSitemap}
                alt="Sitemap connecting the State Farm homepage to Search, Help Center, My Accounts, Billing and Payments, Insurance, Banking and Loans, Investments, Small Business, and Claims Center."
                width={stateFarmArchitectureImageSize.globalArchitectureSitemap.width}
                height={stateFarmArchitectureImageSize.globalArchitectureSitemap.height}
                captionMeta="Supporting experiences"
                caption="Search, Help Center, My Accounts, billing, and claims connected to the product areas."
              />
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.insuranceGlobalArchitecture}
                alt="Insurance architecture diagram breaking Insurance into Vehicle, Home and Property, Health and Disability, and Life Insurance categories."
                width={stateFarmArchitectureImageSize.insuranceGlobalArchitecture.width}
                height={stateFarmArchitectureImageSize.insuranceGlobalArchitecture.height}
                captionMeta="Insurance categories"
                caption="Insurance organized into customer-facing categories, then products and coverage."
              />
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.structuringMicrosites}
                alt="Structuring Microsites diagram grouping State Farm microsites into blogs and events, news and articles, miscellaneous, and product-related sites."
                width={stateFarmArchitectureImageSize.structuringMicrosites.width}
                height={stateFarmArchitectureImageSize.structuringMicrosites.height}
                captionMeta="Microsites"
                caption="Supporting sites grouped by purpose outside the primary navigation."
              />
              <p className="case-body case-section-lead">
                Source slides distinguish completed banking storefront analysis
                from insurance, investment, and small-business work still in
                progress.
              </p>
            </div>
          </section>

          <section className="case-section section-spacing" aria-labelledby="sfa-taxonomy">
            <div className={styles.inner}>
              <h2 id="sfa-taxonomy" className="display-heading display-heading-md">
                Creating a common language.
              </h2>
              <p className="case-body case-section-lead">
                A vehicle-loan content audit compared car loan pages with other
                vehicle loan pages to separate shared modules from
                product-specific language.
              </p>
              <div className={studyStyles.auditGrid}>
                {stateFarmAuditColumns.map((column) => (
                  <article key={column.title} className={studyStyles.auditCard}>
                    <h3>{column.title}</h3>
                    <ul>
                      {column.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
              <StateFarmAuditArtifact />
            </div>
          </section>

          <section className="case-section section-spacing" aria-labelledby="sfa-nav">
            <div className={styles.inner}>
              <h2 id="sfa-nav" className="display-heading display-heading-md">
                Making the structure visible.
              </h2>
              <p className="case-body case-section-lead">
                The navigation model defined utility, structural, and associative
                types so the architecture could be seen and used.
              </p>
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.definingNav}
                alt="Defining Navigation slide showing State Farm utility, structural, and associative navigation across Insurance, Banking and Loans, Investments, and Small Business."
                width={stateFarmArchitectureImageSize.definingNav.width}
                height={stateFarmArchitectureImageSize.definingNav.height}
                captionMeta="Navigation model"
                caption="Utility, structural, and associative navigation across the product categories."
              />
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.consistencyDesignElements}
                alt="Consistency in Design Elements diagram comparing a Level 0 storefront with a Level 1 product page and shared Learn With Us modules."
                width={stateFarmArchitectureImageSize.consistencyDesignElements.width}
                height={stateFarmArchitectureImageSize.consistencyDesignElements.height}
                captionMeta="Shared modules"
                caption="Storefront and product pages sharing related-product and educational modules."
              />
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.claimsLanding}
                alt="State Farm Claims landing page used as an interface example of product-level hierarchy and self-service actions."
                width={stateFarmArchitectureImageSize.claimsLanding.width}
                height={stateFarmArchitectureImageSize.claimsLanding.height}
                captionMeta="Claims interface"
                caption="A customer task organized after the architecture was in place."
              />
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.myStateFarmDesktop}
                alt="MyStateFarm desktop account experience used as an interface example of authenticated customer tasks."
                width={stateFarmArchitectureImageSize.myStateFarmDesktop.width}
                height={stateFarmArchitectureImageSize.myStateFarmDesktop.height}
                captionMeta="My State Farm interface"
                caption="Authenticated products, billing, claims, and help organized as customer tasks."
              />
            </div>
          </section>

          <section className="case-section section-spacing" aria-labelledby="sfa-nav-design">
            <div className={styles.inner}>
              <p className={studyStyles.studyEyebrow}>Navigation Design</p>
              <h2 id="sfa-nav-design" className="display-heading display-heading-md">
                From Architecture to Interface.
              </h2>
              <div className="case-body case-section-prose">
                <p>
                  The navigation system needed to accommodate distinct customer
                  needs across insurance, banking and investments while
                  maintaining a consistent experience.
                </p>
                <p>
                  I worked across design and content strategy to establish a
                  shared navigation framework that organized products, services
                  and supporting resources around customer intent. Each product
                  category could accommodate its own content hierarchy while
                  remaining part of a recognizable enterprise experience.
                </p>
              </div>
              <StateFarmNavShowcase
                slides={stateFarmNavSlides.map((slide) => ({
                  id: slide.id,
                  label: slide.label,
                  src: stateFarmArchitectureImages[slide.image],
                  alt: slide.alt,
                  width: stateFarmArchitectureImageSize[slide.image].width,
                  height: stateFarmArchitectureImageSize[slide.image].height,
                  captionMeta: slide.captionMeta,
                  caption: slide.caption,
                }))}
              />
            </div>
          </section>

          <section className="case-section section-spacing" aria-labelledby="sfa-research">
            <div className={styles.inner}>
              <h2 id="sfa-research" className="display-heading display-heading-md">
                Finding the answer was only part of the test.
              </h2>
              <div className="case-body case-section-prose">
                <p>
                  All seven evaluated tasks achieved 100% eventual completion
                  during tree testing. However, the paths participants took
                  revealed opportunities to improve category labels and
                  information hierarchy.
                </p>
                <p>
                  For example, 22% explored Insurance before locating a
                  motorcycle loan under Banking. Several participants also
                  explored multiple retirement categories before finding a Roth
                  IRA.
                </p>
                <p>
                  These findings highlighted the importance of evaluating both
                  task completion and the directness of the path.
                </p>
              </div>
              <ul className={studyStyles.taskList}>
                {stateFarmTreeTestingTasks.map((item) => (
                  <li key={item.task}>
                    <strong>{item.task}.</strong> {item.result}
                  </li>
                ))}
              </ul>
              <CaseStudyExpandableFigure
                src={stateFarmArchitectureImages.treeTestingResults}
                alt="Tree Testing Results slide listing seven tasks, each with 100 percent completion, and notes on categories participants explored before finding the destination."
                width={stateFarmArchitectureImageSize.treeTestingResults.width}
                height={stateFarmArchitectureImageSize.treeTestingResults.height}
                captionMeta="Tree testing"
                caption="Source results for the seven documented tasks and the paths participants explored."
              />
            </div>
          </section>

          <section className="case-section section-spacing" aria-labelledby="sfa-leadership-close">
            <div className={styles.inner}>
              <h2 id="sfa-leadership-close" className="display-heading display-heading-md">
                Connecting strategy to the customer experience.
              </h2>
              <p className="case-body case-section-lead">
                The architecture work set a shared direction. The Claims and My
                State Farm studies show how that direction was applied to
                specific customer experiences.
              </p>
              <div className={studyStyles.relatedRow}>
                <Link
                  href={stateFarmArchitectureRoutes.claims}
                  className={studyStyles.relatedLink}
                >
                  <img
                    src={stateFarmArchitectureImages.claimsHero}
                    alt="State Farm Claims landing experience"
                    width={stateFarmArchitectureImageSize.claimsHero.width}
                    height={stateFarmArchitectureImageSize.claimsHero.height}
                  />
                  <span>Explore the Claims Experience</span>
                </Link>
                <Link
                  href={stateFarmArchitectureRoutes.myStateFarm}
                  className={studyStyles.relatedLink}
                >
                  <img
                    src={stateFarmArchitectureImages.myStateFarmHero}
                    alt="MyStateFarm account portal redesign"
                    width={stateFarmArchitectureImageSize.myStateFarmHero.width}
                    height={stateFarmArchitectureImageSize.myStateFarmHero.height}
                  />
                  <span>Explore My State Farm</span>
                </Link>
              </div>
            </div>
          </section>
        </main>
      </CaseStudyLightboxProvider>
    </div>
  );
}
