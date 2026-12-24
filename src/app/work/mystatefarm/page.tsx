import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/data/site-seo";
import { ExecutiveSummary } from "@/app/ExecutiveSummary";
import { StateFarmProjectNav } from "@/app/StateFarmProjectNav";
import { StateFarmLeadershipNote } from "@/app/StateFarmLeadershipNote";
import { CaseStudyImpactMetrics } from "@/app/CaseStudyImpactMetrics";
import { CaseStudyControlledVideo } from "@/app/CaseStudyControlledVideo";
import {
  CaseStudyExpandableFigure,
  CaseStudyLightboxProvider,
} from "@/app/CaseStudyImageLightbox";
import styles from "../../page.module.css";
import {
  myStateFarmArchitectureDeliverables,
  myStateFarmImages,
  myStateFarmImageSize,
  myStateFarmImpactMetrics,
  myStateFarmRoleItems,
  myStateFarmStrategyPillars,
  myStateFarmUxPracticeVideo,
} from "@/data/mystatefarm-case-study";

export const metadata: Metadata = buildPageMetadata({
  title: "MyStateFarm",
  description:
    "A case study on leading the redesign and information architecture of State Farm’s authenticated desktop customer portal.",
  path: "/work/mystatefarm",
});

export default function MyStateFarmCaseStudyPage() {
  return (
    <div className="case-page case-page--state-farm case-page--mystatefarm">
      <CaseStudyLightboxProvider>
        <main>
          <section className="case-hero" aria-label="MyStateFarm case study">
            <picture className="case-hero-media">
              <source media="(max-width: 768px)" srcSet={myStateFarmImages.hero} />
              <img
                src={myStateFarmImages.hero}
                alt="MyStateFarm account portal redesign and architecture"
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
                MyStateFarm
              </h1>
              <p className="case-hero-subtitle">
                Leading the Transformation of an Enterprise Customer Portal
              </p>
              <Link href="/product" className="case-hero-back">
                Back to Product →
              </Link>
            </div>
          </section>

          <StateFarmProjectNav />

          <ExecutiveSummary slug="mystatefarm" />

          <StateFarmLeadershipNote />

          <section
            className="case-section section-spacing"
            aria-label="MyStateFarm wireframes"
          >
            <div className={styles.inner}>
              <CaseStudyExpandableFigure
                src={myStateFarmImages.wireframes}
                alt="MyStateFarm wireframes for Support Center, Notification Center, and Profile and Preferences"
                width={myStateFarmImageSize.wireframes.width}
                height={myStateFarmImageSize.wireframes.height}
                captionMeta="Wireframes"
                caption="Support Center, Notification Center, and Profile and Preferences"
              />
            </div>
          </section>

          <CaseStudyImpactMetrics
            headingId="msf-ia-impact-heading"
            heading="Results & Business Impact"
            lead="Tree testing evaluated whether customers could discover content through the proposed structure. The figures below distinguish MyStateFarm research outcomes from the wider State Farm global architecture initiative."
            note="The nine rounds of tree testing and 2,400+ pages describe the wider State Farm global architecture initiative. They do not mean the entire ecosystem was tested during the MyStateFarm project alone."
            metrics={myStateFarmImpactMetrics}
          />

          <section
            className="case-section case-sf-video-section section-spacing"
            aria-labelledby="msf-ux-practice-heading"
          >
            <div className={styles.inner}>
              <h2
                id="msf-ux-practice-heading"
                className="display-heading display-heading-md"
              >
                {myStateFarmUxPracticeVideo.heading}
              </h2>
              <p className="case-body case-section-lead">
                {myStateFarmUxPracticeVideo.description}
              </p>
              <CaseStudyControlledVideo
                src={myStateFarmUxPracticeVideo.src}
                poster={myStateFarmUxPracticeVideo.poster}
                label="State Farm Technology and UX Atlanta campaign film"
                width={myStateFarmUxPracticeVideo.width}
                height={myStateFarmUxPracticeVideo.height}
              />
              <p className="case-sf-video-credit">{myStateFarmUxPracticeVideo.credit}</p>
            </div>
          </section>

          <section
            className="case-section case-page-overview-band section-spacing"
            aria-labelledby="msf-overview-heading"
          >
            <div className={styles.inner}>
              <h2
                id="msf-overview-heading"
                className="display-heading display-heading-xl case-overview-heading"
              >
                Establishing a connected architecture for the authenticated
                customer portal.
              </h2>
              <div className="case-overview-media-block">
                <CaseStudyExpandableFigure
                  src={myStateFarmImages.hero}
                  alt="MyStateFarm desktop account overview in the redesigned portal"
                  width={myStateFarmImageSize.hero.width}
                  height={myStateFarmImageSize.hero.height}
                  className="case-montage-artifact-figure--overview"
                  loading="eager"
                />
              </div>
              <p className="case-body case-section-lead">
                I led the redesign and information architecture of State Farm’s
                authenticated desktop customer portal, addressing navigation, product
                discovery, account management, and complex self-service workflows.
              </p>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="msf-role-heading"
          >
            <div className={styles.inner}>
              <h2 id="msf-role-heading" className="display-heading display-heading-md">
                My Role
              </h2>
              <p className="case-body case-section-lead">
                Experience Architect &amp; Design Team Lead
              </p>
              <ul className="case-state-farm-focus-list" aria-label="Role responsibilities">
                {myStateFarmRoleItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="msf-challenge-heading"
          >
            <div className={styles.inner}>
              <h2
                id="msf-challenge-heading"
                className="display-heading display-heading-md"
              >
                The Challenge
              </h2>
              <div className="case-body case-section-prose">
                <p>
                  The legacy MyAccounts experience was shaped by siloed product
                  decisions, aging backend systems, and disconnected applications.
                </p>
                <p>
                  Customers struggled to locate insurance information, upcoming
                  payments, policy documents, billing history, and relevant help
                  resources.
                </p>
                <p>
                  The opportunity was to move beyond an aggregated dashboard and
                  establish a connected customer experience consistent with the State
                  Farm mobile application.
                </p>
              </div>
            </div>
          </section>

          <section
            className="case-section case-section-dark section-spacing"
            aria-labelledby="msf-strategy-heading"
          >
            <div className={styles.inner}>
              <h2
                id="msf-strategy-heading"
                className="display-heading display-heading-md display-heading--light"
              >
                The Strategy
              </h2>
              <p className="case-body case-section-lead case-section-lead--muted">
                Rather than treating each application as an isolated product,
                establish a shared architecture for managing products, services, and
                account information.
              </p>
              <div className="case-grid case-grid--4">
                {myStateFarmStrategyPillars.map((item) => (
                  <article key={item.title} className="case-card">
                    <h3 className="case-card-title">{item.title}</h3>
                    <p className="case-card-body">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="msf-ia-heading"
          >
            <div className={styles.inner}>
              <h2 id="msf-ia-heading" className="display-heading display-heading-md">
                Information Architecture and Research
              </h2>
              <p className="case-body case-section-lead">
                Taxonomy, sitemap, registration, authenticated help, ecosystem maps,
                and product hubs established clearer relationships between customer
                needs, navigation, product categories, and service workflows.
              </p>
              <ul
                className="case-state-farm-focus-list"
                aria-label="Architecture deliverables"
              >
                {myStateFarmArchitectureDeliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="case-body case-section-prose">
                Tree testing was used to evaluate whether customers could discover
                content through the proposed structure. The method helped the team
                judge findability of labels and groupings before interface
                execution. Those sessions informed architecture decisions for this
                portal. They are not presented here as production conversion or
                live usability metrics.
              </p>

              <CaseStudyExpandableFigure
                src={myStateFarmImages.taxonomy}
                alt="Unauthenticated and authenticated State Farm taxonomical structure"
                width={myStateFarmImageSize.taxonomy.width}
                height={myStateFarmImageSize.taxonomy.height}
                captionMeta="Taxonomy"
                caption="Unauthenticated product categories aligned with authenticated account tasks"
              />
              <CaseStudyExpandableFigure
                src={myStateFarmImages.sitemap}
                alt="MyStateFarm sitemap for policy, bills, claims, and banking"
                width={myStateFarmImageSize.sitemap.width}
                height={myStateFarmImageSize.sitemap.height}
                captionMeta="Sitemap"
                caption="Customer tasks grouped under MyPolicy, myBills, myClaims, and myBanking"
              />
              <div className="case-sf-equal-split">
                <CaseStudyExpandableFigure
                  src={myStateFarmImages.registrationFlow}
                  alt="MyStateFarm registration flow from Register to Account Overview"
                  width={myStateFarmImageSize.registrationFlow.width}
                  height={myStateFarmImageSize.registrationFlow.height}
                  captionMeta="Registration flow"
                  caption="Sign up and login paths converging on onboarding and Account Overview"
                />
                <CaseStudyExpandableFigure
                  src={myStateFarmImages.authenticatedHelp}
                  alt="Authenticated help experience flow for MyAccounts"
                  width={myStateFarmImageSize.authenticatedHelp.width}
                  height={myStateFarmImageSize.authenticatedHelp.height}
                  captionMeta="Authenticated help"
                  caption="Help module, FAQs, chat, callback, agent, and product help center paths"
                />
              </div>
              <CaseStudyExpandableFigure
                src={myStateFarmImages.ecosystemMap}
                alt="MyStateFarm ecosystem map connecting claims, billing, products, support, and settings"
                width={myStateFarmImageSize.ecosystemMap.width}
                height={myStateFarmImageSize.ecosystemMap.height}
                captionMeta="Ecosystem map"
                caption="Account overview connected to claims, billing, products, support, and global settings"
              />
              <CaseStudyExpandableFigure
                src={myStateFarmImages.productHubs}
                alt="State Farm product hubs and MyStateFarm hub architecture"
                width={myStateFarmImageSize.productHubs.width}
                height={myStateFarmImageSize.productHubs.height}
                captionMeta="Product hubs"
                caption="Unauthenticated product hubs connected to the authenticated MyStateFarm self-service ecosystem"
              />
            </div>
          </section>

          <section
            className="case-section case-section-dark section-spacing"
            aria-labelledby="msf-widgets-heading"
          >
            <div className={styles.inner}>
              <h2
                id="msf-widgets-heading"
                className="display-heading display-heading-md display-heading--light"
              >
                Reusable Widgets and Components
              </h2>
              <div className="case-body case-section-prose">
                <p className="case-section-lead case-section-lead--muted">
                  A reusable component approach supported consistency across account
                  management, policy information, claims, billing, and customer
                  service tasks.
                </p>
                <p className="case-section-lead case-section-lead--muted">
                  Shared widgets and tiles gave multiple product teams a coherent
                  design framework: the same interaction patterns could start a
                  payment, manage a claim, retrieve a document, or reach an agent
                  without inventing a new interface for each workflow.
                </p>
              </div>
              <CaseStudyExpandableFigure
                src={myStateFarmImages.widgets}
                alt="MyStateFarm widgets and tiles for payments, claims, documents, and agent contact"
                width={myStateFarmImageSize.widgets.width}
                height={myStateFarmImageSize.widgets.height}
                captionClassName="case-visual-caption case-visual-caption--dark"
                captionMeta="Widgets and tiles"
                caption="Reusable task components for account, policy, claims, and service actions"
              />
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="msf-execution-heading"
          >
            <div className={styles.inner}>
              <h2
                id="msf-execution-heading"
                className="display-heading display-heading-md"
              >
                Design Execution
              </h2>
              <p className="case-body case-section-lead">
                Original wireframes, the desktop account experience, upcoming bills,
                and the mobile experience show how the architecture became a
                connected portal.
              </p>
              <CaseStudyExpandableFigure
                src={myStateFarmImages.wireframes}
                alt="MyStateFarm wireframes for Support Center, Notification Center, and Profile and Preferences"
                width={myStateFarmImageSize.wireframes.width}
                height={myStateFarmImageSize.wireframes.height}
                captionMeta="Wireframes"
                caption="Support Center, Notification Center, and Profile and Preferences"
              />
              <CaseStudyExpandableFigure
                src={myStateFarmImages.desktop}
                alt="MyStateFarm redesigned desktop account experience"
                width={myStateFarmImageSize.desktop.width}
                height={myStateFarmImageSize.desktop.height}
                preview="tall"
                className="case-montage-artifact-figure--compact"
                captionMeta="Desktop account experience"
                caption="Account overview with bills, claims, policies, tools, and help. Open the preview to view the complete page."
              />
              <CaseStudyExpandableFigure
                src={myStateFarmImages.upcomingBills}
                alt="MyStateFarm upcoming bills interface"
                width={myStateFarmImageSize.upcomingBills.width}
                height={myStateFarmImageSize.upcomingBills.height}
                captionMeta="Upcoming bills"
                caption="Billing workflow within the authenticated account navigation"
              />
              <CaseStudyExpandableFigure
                src={myStateFarmImages.mobile}
                alt="MyStateFarm mobile account experience"
                width={myStateFarmImageSize.mobile.width}
                height={myStateFarmImageSize.mobile.height}
                preview="phone"
                className="case-sf-phone-figure"
                captionMeta="Mobile experience"
                caption="Account overview, bills, and tools carried into a mobile layout. Open the preview to view the complete screen."
              />
            </div>
          </section>

          <section
            className="case-cta case-cta--editorial section-spacing"
            aria-labelledby="msf-next-heading"
          >
            <div className={styles.inner}>
              <div className="case-cta-editorial-wrap">
                <h2
                  id="msf-next-heading"
                  className="case-cta-editorial-headline display-heading"
                >
                  <span className="case-cta-editorial-line">Continue exploring</span>
                </h2>
                <div className="case-cta-editorial-row">
                  <p className="case-cta-editorial-body">
                    Continue to the State Farm Claims journey, or return to the
                    product portfolio.
                  </p>
                  <div className="case-cta-editorial-actions">
                    <Link
                      href="/work/state-farm-claims"
                      className="case-cta-editorial-button"
                    >
                      State Farm Claims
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
