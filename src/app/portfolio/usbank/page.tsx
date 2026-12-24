import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { buildPageMetadata } from "@/data/site-seo";
import { ExecutiveSummary } from "@/app/ExecutiveSummary";
import {
  CaseStudyExpandableFigure,
  CaseStudyLightboxProvider,
} from "@/app/CaseStudyImageLightbox";
import { projectVisibility } from "@/data/project-visibility";
import styles from "../../page.module.css";
import {
  usBankAnnouncementUrl,
  usBankImages,
  usBankImageSize,
  usBankLeadershipPillars,
  usBankRoleItems,
} from "@/data/us-bank-case-study";

export const metadata: Metadata = buildPageMetadata({
  title: "U.S. Bank",
  description:
    "Design management case study on leading six design team members through business banking work and the strategic integration of State Farm banking services into U.S. Bank.",
  path: "/portfolio/usbank",
});

export default function UsBankCaseStudyPage() {
  if (!projectVisibility.usBank) redirect("/product");

  return (
    <div className="case-page case-page--state-farm case-page--us-bank">
      <CaseStudyLightboxProvider>
        <main>
          <section className="case-hero" aria-label="U.S. Bank case study">
            <picture className="case-hero-media">
              <source media="(max-width: 768px)" srcSet={usBankImages.hero} />
              <img
                src={usBankImages.hero}
                alt="Co-branded U.S. Bank and State Farm business banking experience across desktop, laptop, tablet, and phone"
                fetchPriority="high"
                decoding="async"
                style={{ objectPosition: "center center" }}
              />
            </picture>
            <div className="case-hero-overlay" aria-hidden />
            <div className="case-hero-pattern" aria-hidden />
            <div className={`${styles.inner} case-hero-content`}>
              <p className="case-hero-eyebrow">
                MANAGER, PRODUCT DESIGN II — BUSINESS BANKING
              </p>
              <h1 className="case-hero-title display-heading display-heading-xl">
                U.S. Bank
              </h1>
              <p className="case-hero-subtitle">
                Leading Design Through an Enterprise Banking Transformation
              </p>
              <div className="case-hero-actions">
                <a
                  href={usBankAnnouncementUrl}
                  className="case-hero-live"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official Announcement
                </a>
                <Link href="/product" className="case-hero-back">
                  Back to Product →
                </Link>
              </div>
            </div>
          </section>

          <ExecutiveSummary slug="us-bank" />

          <section
            className="case-section case-sf-impact section-spacing"
            aria-labelledby="usb-results-heading"
          >
            <div className={styles.inner}>
              <h2
                id="usb-results-heading"
                className="display-heading display-heading-md"
              >
                Results &amp; Business Impact
              </h2>
              <p className="case-body case-section-lead">
                I led six design team members focused on business banking
                experiences and supporting the strategic integration of State Farm
                banking services into U.S. Bank.
              </p>
              <div className="case-body case-section-prose">
                <p>
                  The official U.S. Bank announcement documents a later public
                  milestone in the alliance. It is included here as supporting
                  business context for the enterprise environment around this
                  work.
                </p>
              </div>
              <p className="case-sf-live-wrap">
                <a
                  href={usBankAnnouncementUrl}
                  className="case-sf-live-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official announcement: U.S. Bank and State Farm business banking
                </a>
              </p>
            </div>
          </section>

          <section
            className="case-section case-page-overview-band section-spacing"
            aria-labelledby="usb-overview-heading"
          >
            <div className={styles.inner}>
              <h2
                id="usb-overview-heading"
                className="display-heading display-heading-xl case-overview-heading"
              >
                Leading design through an enterprise banking transformation.
              </h2>
              <div className="case-overview-media-block">
                <CaseStudyExpandableFigure
                  src={usBankImages.hero}
                  alt="Co-branded U.S. Bank and State Farm Silver Business Checking application across devices"
                  width={usBankImageSize.hero.width}
                  height={usBankImageSize.hero.height}
                  className="case-montage-artifact-figure--overview"
                  loading="eager"
                  captionMeta="Co-branded experience"
                  caption="U.S. Bank and State Farm business banking application carried across desktop, laptop, tablet, and phone."
                />
              </div>
              <p className="case-body case-section-lead">
                I led six design team members focused on business banking
                experiences and supporting the strategic integration of State Farm
                banking services into U.S. Bank.
              </p>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="usb-role-heading"
          >
            <div className={styles.inner}>
              <h2 id="usb-role-heading" className="display-heading display-heading-md">
                Role and Leadership
              </h2>
              <p className="case-body case-section-lead">
                Manager, Product Design II — Business Banking
              </p>
              <ul className="case-state-farm-focus-list" aria-label="Role responsibilities">
                {usBankRoleItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="usb-challenge-heading"
          >
            <div className={styles.inner}>
              <h2
                id="usb-challenge-heading"
                className="display-heading display-heading-md"
              >
                The Business Challenge
              </h2>
              <div className="case-body case-section-prose">
                <p>
                  U.S. Bank and State Farm formed a strategic alliance in early 2020.
                  U.S. Bank acquired and converted the deposit and credit card
                  portfolios of State Farm’s former federal savings bank subsidiary,
                  then continued expanding the relationship into a broader set of
                  banking products and digital capabilities.
                </p>
                <p>
                  A later public milestone in that alliance brought business banking
                  into the partnership. Starting October 25, 2021, small business
                  customers could access U.S. Bank business banking products and
                  services through their State Farm agents. That announcement is
                  supporting context for the enterprise environment around this
                  work. It is not presented as a launch delivered by the design
                  team.
                </p>
                <p>
                  The design challenge was enterprise in scale. Two established
                  brands, an agent-assisted distribution model, and business banking
                  workflows had to come together without losing the customer
                  relationship each organization already held. The work required
                  design leadership that could hold product complexity, brand
                  partnership, and team execution at the same time.
                </p>
              </div>
              <p className="case-sf-live-wrap">
                <a
                  href={usBankAnnouncementUrl}
                  className="case-sf-live-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read the official U.S. Bank announcement
                </a>
              </p>
            </div>
          </section>

          <section
            className="case-section case-section-dark section-spacing"
            aria-labelledby="usb-leadership-heading"
          >
            <div className={styles.inner}>
              <h2
                id="usb-leadership-heading"
                className="display-heading display-heading-md display-heading--light"
              >
                Leading the Design Team
              </h2>
              <p className="case-body case-section-lead case-section-lead--muted">
                The assignment was a people-management and design-leadership role:
                keep six design team members focused on business banking
                experiences while supporting the strategic integration of State Farm
                banking services into U.S. Bank.
              </p>
              <div className="case-grid case-grid--4">
                {usBankLeadershipPillars.map((item) => (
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
            aria-labelledby="usb-execution-heading"
          >
            <div className={styles.inner}>
              <h2
                id="usb-execution-heading"
                className="display-heading display-heading-md"
              >
                Design Execution
              </h2>
              <p className="case-body case-section-lead">
                The work spanned co-branded business banking acquisition, payments
                operations, and prototype exploration. Detailed interface views are
                available in the lightbox. Prototype imagery is identified as
                prototype work.
              </p>
              <CaseStudyExpandableFigure
                src={usBankImages.hero}
                alt="Co-branded U.S. Bank and State Farm business checking application on multiple devices"
                width={usBankImageSize.hero.width}
                height={usBankImageSize.hero.height}
                captionMeta="Co-branded multi-device experience"
                caption="Silver Business Checking application screens showing the U.S. Bank and State Farm partnership across desktop, laptop, tablet, and phone."
              />
              <CaseStudyExpandableFigure
                src={usBankImages.paymentsRoom}
                alt="U.S. Bank Business Center Payments Room interface"
                width={usBankImageSize.paymentsRoom.width}
                height={usBankImageSize.paymentsRoom.height}
                captionMeta="Business Center"
                caption="Payments Room in U.S. Bank Business Center, showing payment status, recipients, and transfer activity. Sample interface data is shown; a header avatar has been obscured."
              />
              <CaseStudyExpandableFigure
                src={usBankImages.prototype}
                alt="Prototype of a U.S. Bank business banking dashboard on a laptop"
                width={usBankImageSize.prototype.width}
                height={usBankImageSize.prototype.height}
                captionMeta="Prototype"
                caption="Prototype imagery of a U.S. Bank business banking dashboard. This is prototype work, not a production customer account view. Sample names, balances, and identifiers are shown."
              />
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="usb-impact-heading"
          >
            <div className={styles.inner}>
              <h2
                id="usb-impact-heading"
                className="display-heading display-heading-md"
              >
                Strategic Impact
              </h2>
              <div className="case-body case-section-prose">
                <p>
                  The impact of this work is design leadership during an
                  enterprise banking transformation: managing six design team
                  members, focusing the team on business banking experiences, and
                  supporting the strategic relationship between State Farm and
                  U.S. Bank.
                </p>
                <p>
                  Public partnership facts remain with the official announcement.
                  They describe the broader alliance and are presented here as
                  business context.
                </p>
              </div>
            </div>
          </section>

          <section
            className="case-cta case-cta--editorial section-spacing"
            aria-labelledby="usb-next-heading"
          >
            <div className={styles.inner}>
              <div className="case-cta-editorial-wrap">
                <h2
                  id="usb-next-heading"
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
