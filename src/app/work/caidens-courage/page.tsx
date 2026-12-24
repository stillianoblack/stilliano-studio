import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { buildPageMetadata } from "@/data/site-seo";
import { CaseCinematicVideo } from "../../CaseCinematicVideo";
import { CaseStudyImpactMetrics } from "@/app/CaseStudyImpactMetrics";
import { ExecutiveSummary } from "@/app/ExecutiveSummary";
import {
  CaseStudyExpandableFigure,
  CaseStudyLightboxProvider,
} from "@/app/CaseStudyImageLightbox";
import { ResponsiveImg } from "../../ResponsiveImg";
import { responsiveImage } from "@/data/caiden-responsive";
import { B4Guide } from "./B4Guide";
import { CaidenEcosystemDiagram } from "./CaidenEcosystemDiagram";
import visual from "./caiden-case.module.css";
import styles from "../../page.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Caiden's Courage",
  description:
    "A 0-to-1 product design and education technology case study for Caiden's Courage, connecting a graphic novel with a digital learning platform for children, families and educators.",
  path: "/work/caidens-courage",
});

const HERO_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Device%20Mockups/mobile_courage_mockup.webp";
const OPPORTUNITY_IMAGE =
  "/images/Selected%20Works/caidencourage/images/The%20Opportunity_kid_Courage.webp";
const HANDHELD_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Device%20Mockups/mobile_courage_mockup_hand.webp";
const FRAMEWORK_IMAGE =
  "/images/Selected%20Works/caidencourage/images/B-4%20units_Interaction/focusflame_diagram.webp";
const COLLAGE_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Marketing_Branding/Hero/Courage_Brand_Hero%20copy.webp";
const BOOK_IMAGE = "/images/Portfolio%20Cards/Caidenscourage/CaidenBook.webp";
const STUDENT_ADVENTURE_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Chooseyournextadventure.webp";
const STUDENT_PHONES_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Device%20Mockups/PhoneScreens_CC-web.webp";
const STUDENT_PLATFORM_IMAGE =
  "/images/Portfolio%20Cards/Caidenscourage/InteractivePlatform.webp";
const FAMILY_DASHBOARD_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Device%20Mockups/1_dashboard_ui.webp";
const FAMILY_PROGRESS_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Device%20Mockups/2_progress_insight_ui.webp";
const FACILITATOR_DASHBOARD_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Marketing_Branding/B_4_interact_in_action.webp";
const FACILITATOR_ROSTER_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Marketing_Branding/B_4_interact_in_action_1.webp";
const B4_SHEET_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Marketing_Branding/B-4herosheet%20copy.webp";
const BRAND_SYSTEM_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Marketing_Branding/Campaigns/Caiden_brandsystem.webp";
const BRAND_CARDS_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Brand%20System/Caiden_brandsystem_cards-web.webp";
const PACKAGING_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Marketing_Branding/packaging/packaging_hero.webp";
const COURAGE_BOXES_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Marketing_Branding/courageboxes.webp";
const COMIC_CON_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Marketing_Branding/Realworld/ComicCon_grid.webp";
const COMMERCE_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Marketing_Branding/websample_landing-web.webp";
const PILOT_IMAGE =
  "/images/Selected%20Works/caidencourage/images/Testcampcourage.webp";
const INTERACTIVE_VIDEO =
  "/images/Selected%20Works/caidencourage/Videos/CaidensCourageInteractiveGame_2.mp4";

const FAMILY_SCREEN_SIZE = { width: 5148, height: 2982 } as const;

const productFacts = [
  {
    value: "132",
    label: "Pages in the original graphic novel",
    detail: "The original illustrated graphic novel is 132 pages.",
  },
  {
    value: "3",
    label: "Core learning audiences",
    detail: "The product is designed for children, families and educators.",
  },
  {
    value: "4",
    label: "Connected portal experiences",
    detail:
      "Student, family, facilitator and administrative experiences share one learning platform.",
  },
] as const;

export default function CaidensCourageCaseStudyPage() {
  const hero = responsiveImage(HERO_IMAGE);
  if (hero) {
    preload(hero.src, {
      as: "image",
      imageSrcSet: hero.srcSet,
      imageSizes: "100vw",
      fetchPriority: "high",
    });
  }

  return (
    <div className="case-page case-page--caiden">
      <CaseStudyLightboxProvider>
        <main>
          <section className="case-hero" aria-label="Caiden's Courage case study">
            <picture className="case-hero-media">
              <ResponsiveImg
                src={HERO_IMAGE}
                sizes="100vw"
                alt="Caiden's Courage mobile interfaces arranged around the central B-4 Focus Flight Simulator screen."
                width={2250}
                height={1500}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            <div className="case-hero-overlay case-caiden-hero-overlay" aria-hidden />
            <div className="case-hero-pattern" aria-hidden />
            <div className={`${styles.inner} case-hero-content`}>
              <p className="case-hero-eyebrow">
                0→1 Product Design / Education Technology
              </p>
              <h1
                id="caiden-title"
                className="case-hero-title display-heading display-heading-xl"
              >
                Caiden&apos;s Courage
              </h1>
              <p className="case-hero-subtitle">
                From a graphic novel to a connected learning platform.
              </p>
              <Link href="/product" className="case-hero-back">
                Back to Product →
              </Link>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-label="Project introduction"
          >
            <div className={styles.inner}>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  I created Caiden&apos;s Courage to help neurodiverse children build
                  confidence, focus and emotional awareness through storytelling.
                </p>
                <p>
                  What began as an illustrated graphic novel evolved into a connected
                  learning experience for children, families and educators.
                </p>
              </div>
            </div>
          </section>

          <ExecutiveSummary slug="caidens-courage" />

          <CaseStudyImpactMetrics
            headingId="caiden-glance-heading"
            heading="Product at a Glance"
            lead="These figures describe the published product scope. They are not learning-outcome or dashboard demonstration metrics."
            metrics={productFacts}
          />

          <section
            className="case-section section-spacing"
            aria-labelledby="caiden-challenge-heading"
          >
            <div className={styles.inner}>
              <p className="platform-systems-label">The Challenge</p>
              <h2
                id="caiden-challenge-heading"
                className="display-heading display-heading-md"
              >
                How do we help neurodiverse kids
                <br />
                build confidence and focus?
              </h2>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  For children who struggle with focus and emotional regulation, learning
                  can sometimes feel like a series of corrections.
                </p>
                <p>
                  I wanted to create an experience where children could recognize their
                  strengths, practice new skills and see themselves reflected in the story.
                </p>
                <p>
                  The opportunity was to extend that experience beyond the pages of a
                  graphic novel and into everyday life.
                </p>
              </div>
              <div className={visual.challengeStack}>
                <CaseStudyExpandableFigure
                  src={OPPORTUNITY_IMAGE}
                  alt="A child using the Caiden's Courage learning experience on a laptop."
                  width={6000}
                  height={4000}
                  className={visual.challengeFigure}
                />
                <ResponsiveImg
                  className={visual.challengeImage}
                  src={HANDHELD_IMAGE}
                  alt="Caiden's Courage mobile dashboard displaying weekly challenges, learning activities and personalized progress on a handheld device."
                  width={2250}
                  height={1500}
                  loading="lazy"
                  decoding="async"
                />
                <CaseStudyExpandableFigure
                  src={HERO_IMAGE}
                  alt="Caiden's Courage mobile interfaces arranged around the central B-4 Focus Flight Simulator screen."
                  width={2250}
                  height={1500}
                  className={visual.challengeFigure}
                />
              </div>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="caiden-opportunity-heading"
          >
            <div className={styles.inner}>
              <p className="platform-systems-label">Product Strategy</p>
              <h2
                id="caiden-opportunity-heading"
                className="display-heading display-heading-md"
              >
                What happens after the last page?
              </h2>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  A graphic novel could introduce children to a character they identify
                  with. A connected digital experience could give them opportunities to
                  practice what they learned, revisit important moments and share their
                  progress with the adults supporting them.
                </p>
                <p>
                  I designed the product around three connected audiences, each with
                  different needs and motivations.
                </p>
              </div>
              <div className={visual.audienceGrid}>
                <article className={visual.audienceCard}>
                  <p className={visual.audienceKicker}>Children</p>
                  <h3 className={visual.audienceTitle}>Practice through play</h3>
                  <p className={visual.audienceCopy}>
                    Explore stories, complete activities and practice new skills through
                    interactive experiences.
                  </p>
                </article>
                <article className={visual.audienceCard}>
                  <p className={visual.audienceKicker}>Families</p>
                  <h3 className={visual.audienceTitle}>See progress clearly</h3>
                  <p className={visual.audienceCopy}>
                    Understand progress, support learning routines and identify meaningful
                    next steps.
                  </p>
                </article>
                <article className={visual.audienceCard}>
                  <p className={visual.audienceKicker}>Educators</p>
                  <h3 className={visual.audienceTitle}>Support the group</h3>
                  <p className={visual.audienceCopy}>
                    Facilitate activities, monitor participation and support classroom
                    learning.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="caiden-framework-heading"
          >
            <div className={styles.inner}>
              <p className="platform-systems-label">Product Strategy</p>
              <h2
                id="caiden-framework-heading"
                className="display-heading display-heading-md"
              >
                Where storytelling meets learning.
              </h2>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  I built Caiden&apos;s Courage around three connected disciplines:
                  storytelling, technology and education. Each plays a distinct role in how
                  children engage, practice new skills and continue learning beyond the
                  pages of the graphic novel.
                </p>
              </div>
              <CaseStudyExpandableFigure
                src={FRAMEWORK_IMAGE}
                alt="Focus Flame Academy framework connecting storytelling, technology and education around the central flame icon, with graphic novel, device mockups and curriculum artwork."
                width={2400}
                height={1350}
                className={visual.frameworkFigure}
              />
              <ul className={visual.frameworkList}>
                <li>
                  <h3>Storytelling</h3>
                  <p>
                    Original characters and narrative experiences create an emotional
                    connection and introduce real-world challenges through the story.
                  </p>
                </li>
                <li>
                  <h3>Technology</h3>
                  <p>
                    Interactive adventures, digital activities and progress tracking extend
                    the experience across devices and learning environments.
                  </p>
                </li>
                <li>
                  <h3>Education</h3>
                  <p>
                    Guided curriculum, facilitator tools and assessments support structured
                    learning at home and in the classroom.
                  </p>
                </li>
              </ul>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="caiden-architecture-heading"
          >
            <div className={styles.inner}>
              <p className="platform-systems-label">Systems Thinking</p>
              <h2
                id="caiden-architecture-heading"
                className="display-heading display-heading-md"
              >
                One story. Four connected experiences.
              </h2>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  Designing Caiden&apos;s Courage required a product architecture that could
                  support different audiences while maintaining a shared learning
                  experience.
                </p>
              </div>
              <CaidenEcosystemDiagram />
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="caiden-student-heading"
          >
            <div className={styles.inner}>
              <p className="platform-systems-label">Student Experience</p>
              <h2
                id="caiden-student-heading"
                className="display-heading display-heading-md"
              >
                Making practice feel like an adventure.
              </h2>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  I designed the student experience around familiar characters, approachable
                  activities and visible progress. Each interaction gives children a clear
                  next step while maintaining a connection to the world introduced in the
                  graphic novel.
                </p>
              </div>
              <div className={visual.decisionGrid}>
                <article className={visual.decisionCard}>
                  <p className={visual.decisionKicker}>Next actions</p>
                  <h3 className={visual.decisionTitle}>Clear next actions</h3>
                  <p className={visual.decisionCopy}>
                    Each screen points children toward one available adventure or activity.
                  </p>
                </article>
                <article className={visual.decisionCard}>
                  <p className={visual.decisionKicker}>Navigation</p>
                  <h3 className={visual.decisionTitle}>Age-appropriate navigation</h3>
                  <p className={visual.decisionCopy}>
                    Large targets, short labels and familiar character guidance keep the
                    path easy to follow.
                  </p>
                </article>
                <article className={visual.decisionCard}>
                  <p className={visual.decisionKicker}>Progress</p>
                  <h3 className={visual.decisionTitle}>Visible progress</h3>
                  <p className={visual.decisionCopy}>
                    Completion states, encouragement and consistent interactions make
                    practice feel continuous.
                  </p>
                </article>
              </div>
              <div className={visual.showcase}>
                <article className={visual.showcaseItem}>
                  <h3 className={visual.showcaseTitle}>Student adventure selection</h3>
                  <p className={visual.showcaseCopy}>
                    Children choose the next story mission with B-4 present as a guide and
                    a visible completion state.
                  </p>
                  <CaseStudyExpandableFigure
                    src={STUDENT_ADVENTURE_IMAGE}
                    alt="Caiden's Courage student interface for choosing the next Focus Flame adventure, with B-4 guidance and three story missions."
                    width={3456}
                    height={1744}
                    className={visual.figure}
                  />
                </article>
                <article className={visual.showcaseItem}>
                  <h3 className={visual.showcaseTitle}>Interactive learning activities</h3>
                  <p className={visual.showcaseCopy}>
                    Story activities, weekly challenges and reading practice stay connected
                    to the same character world.
                  </p>
                  <CaseStudyExpandableFigure
                    src={STUDENT_PHONES_IMAGE}
                    alt="Caiden's Courage mobile screens showing character activities, a weekly adventure question, a family challenge prompt and resource access."
                    width={1920}
                    height={1080}
                    className={visual.figure}
                  />
                </article>
                <article className={visual.showcaseItem}>
                  <h3 className={visual.showcaseTitle}>Cross-device student platform</h3>
                  <p className={visual.showcaseCopy}>
                    The student experience was designed to remain recognizable across
                    desktop, tablet and phone.
                  </p>
                  <ResponsiveImg
                    className={visual.nativeImage}
                    src={STUDENT_PLATFORM_IMAGE}
                    alt="Caiden's Courage student platform shown across desktop, laptop and phone."
                    width={5480}
                    height={3360}
                    loading="lazy"
                    decoding="async"
                  />
                </article>
                <article className={visual.showcaseItem}>
                  <h3 className={visual.showcaseTitle}>Interactive story play</h3>
                  <p className={visual.showcaseCopy}>
                    Gameplay keeps practice inside the story world, with character feedback
                    and a clear return path.
                  </p>
                  <CaseCinematicVideo
                    src={INTERACTIVE_VIDEO}
                    ariaLabel="Caiden's Courage interactive student gameplay"
                  />
                </article>
              </div>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="caiden-family-heading"
          >
            <div className={styles.inner}>
              <p className="platform-systems-label">Family Experience</p>
              <h2
                id="caiden-family-heading"
                className="display-heading display-heading-md"
              >
                Designing for the adults
                <br />
                behind every child.
              </h2>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  Supporting a child&apos;s development requires visibility into their
                  progress. I designed a family experience that brings learning activities,
                  milestones and personalized guidance into one connected dashboard.
                </p>
              </div>
              <div className={visual.showcase}>
                <article className={visual.showcaseItem}>
                  <h3 className={visual.showcaseTitle}>Family Dashboard</h3>
                  <p className={visual.showcaseCopy}>
                    Parents can review weekly activities, track learning progress, celebrate
                    milestones and identify areas that need attention from a single
                    dashboard.
                  </p>
                  <CaseStudyExpandableFigure
                    src={FAMILY_DASHBOARD_IMAGE}
                    alt="Caiden's Courage family dashboard showing activity completion, weekly adventures, family goals and progress across multiple learning categories."
                    width={FAMILY_SCREEN_SIZE.width}
                    height={FAMILY_SCREEN_SIZE.height}
                    className={visual.figure}
                  />
                </article>
                <article className={visual.showcaseItem}>
                  <h3 className={visual.showcaseTitle}>
                    From progress to personalized guidance.
                  </h3>
                  <p className={visual.showcaseCopy}>
                    B-4 translates activity data into approachable summaries and recommended
                    next steps, helping families understand how to support their
                    child&apos;s continued development.
                  </p>
                  <CaseStudyExpandableFigure
                    src={FAMILY_PROGRESS_IMAGE}
                    alt="B-4 progress insights panel displaying activity summaries, recommendations, supporting metrics and suggested next actions."
                    width={FAMILY_SCREEN_SIZE.width}
                    height={FAMILY_SCREEN_SIZE.height}
                    className={visual.figure}
                  />
                </article>
              </div>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="caiden-facilitator-heading"
          >
            <div className={styles.inner}>
              <p className="platform-systems-label">Facilitator Experience</p>
              <h2
                id="caiden-facilitator-heading"
                className="display-heading display-heading-md"
              >
                Bringing the experience into the classroom.
              </h2>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  Expanding into classroom environments introduced a different set of
                  product requirements. Educators needed a way to organize students,
                  facilitate activities and understand participation across an entire group.
                </p>
                <p>
                  I designed the facilitator experience around classroom management,
                  learning visibility and repeatable weekly activities.
                </p>
              </div>
              <div className={visual.showcase}>
                <article className={visual.showcaseItem}>
                  <h3 className={visual.showcaseTitle}>Facilitator dashboard</h3>
                  <p className={visual.showcaseCopy}>
                    The facilitator view brings camp progress, mission launch and explorer
                    status into one working surface. Demonstration data is used throughout.
                  </p>
                  <CaseStudyExpandableFigure
                    src={FACILITATOR_DASHBOARD_IMAGE}
                    alt="Caiden's Courage facilitator dashboard showing camp progress, mission launch, participation counts and B-4 guidance."
                    width={1728}
                    height={1117}
                    className={visual.figure}
                  />
                </article>
                <article className={visual.showcaseItem}>
                  <h3 className={visual.showcaseTitle}>Roster, baseline and program snapshot</h3>
                  <p className={visual.showcaseCopy}>
                    Educators can review the student roster, launch a session, inspect
                    baseline completion and share program access. The screens use
                    demonstration records rather than identifiable student information.
                  </p>
                  <CaseStudyExpandableFigure
                    src={FACILITATOR_ROSTER_IMAGE}
                    alt="Caiden's Courage facilitator roster with student session launcher, baseline completion insight and program snapshot using demonstration data."
                    width={1728}
                    height={1117}
                    className={visual.figure}
                  />
                </article>
              </div>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="caiden-b4-heading"
          >
            <div className={styles.inner}>
              <p className="platform-systems-label">Interaction Design</p>
              <h2 id="caiden-b4-heading" className="display-heading display-heading-md">
                B-4. A familiar guide across the experience.
              </h2>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  B-4 connects the fictional world of Caiden&apos;s Courage with the digital
                  learning experience. I developed different visual personalities and
                  interaction patterns to create a recognizable guide across student, family
                  and educator experiences.
                </p>
                <p>
                  The interaction model uses color, role and feedback to keep guidance
                  consistent: students receive encouragement, families receive progress
                  context, and facilitators receive classroom status.
                </p>
              </div>
              <ResponsiveImg
                className={visual.nativeImage}
                src={B4_SHEET_IMAGE}
                alt="B-4 character variations for student, facilitator and family experiences."
                width={1728}
                height={1815}
                loading="lazy"
                decoding="async"
              />
            </div>
          </section>

          <section className="case-section section-spacing" aria-label="Interactive B-4 guide">
            <div className={styles.inner}>
              <B4Guide />
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="caiden-system-heading"
          >
            <div className={styles.inner}>
              <p className="platform-systems-label">Design System</p>
              <h2
                id="caiden-system-heading"
                className="display-heading display-heading-md"
              >
                A design system that connects story and software.
              </h2>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  I developed a shared visual language that could translate across printed
                  materials, interactive learning activities and digital dashboards while
                  giving each audience an experience appropriate to their needs.
                </p>
              </div>
              <CaseStudyExpandableFigure
                src={COLLAGE_IMAGE}
                alt="Caiden's Courage brand collage featuring graphic novel illustrations, navy and gold identity, B-4 character artwork, digital product interfaces and story-world visuals."
                width={1728}
                height={1117}
                className={visual.collageFigure}
              />
              <div className={visual.systemGrid}>
                <ResponsiveImg
                  src={BRAND_SYSTEM_IMAGE}
                  alt="Caiden's Courage design system covering color, typography, character applications and interface patterns."
                  width={2880}
                  height={1860}
                  loading="lazy"
                  decoding="async"
                />
                <ResponsiveImg
                  src={BRAND_CARDS_IMAGE}
                  alt="Caiden's Courage interface and brand cards showing reusable visual components."
                  width={1920}
                  height={1357}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="caiden-build-heading"
          >
            <div className={styles.inner}>
              <p className="platform-systems-label">Product Development</p>
              <h2 id="caiden-build-heading" className="display-heading display-heading-md">
                Building the platform.
              </h2>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  Bringing the product to life required translating the learning experience
                  into a functioning platform with different roles, workflows and
                  operational requirements.
                </p>
                <p>
                  My work extended across product architecture, interface design,
                  development and the systems supporting the experience behind the scenes.
                </p>
              </div>
              <div className={visual.capabilityGrid}>
                <article className={visual.capabilityCard}>
                  <p className={visual.capabilityKicker}>Architecture</p>
                  <h3 className={visual.capabilityTitle}>Role-based experiences</h3>
                  <p className={visual.capabilityCopy}>
                    Student, family, facilitator and administrative workflows share one
                    product structure while presenting different tasks.
                  </p>
                </article>
                <article className={visual.capabilityCard}>
                  <p className={visual.capabilityKicker}>Learning</p>
                  <h3 className={visual.capabilityTitle}>Activities and progress</h3>
                  <p className={visual.capabilityCopy}>
                    Interactive activities, assessment visibility and progress tracking
                    connect practice with later review.
                  </p>
                </article>
                <article className={visual.capabilityCard}>
                  <p className={visual.capabilityKicker}>Operations</p>
                  <h3 className={visual.capabilityTitle}>Commerce and program tools</h3>
                  <p className={visual.capabilityCopy}>
                    Customer-facing purchase paths and operational tools support families
                    and programs using the product.
                  </p>
                </article>
                <article className={visual.capabilityCard}>
                  <p className={visual.capabilityKicker}>Build</p>
                  <h3 className={visual.capabilityTitle}>Working software</h3>
                  <p className={visual.capabilityCopy}>
                    I designed and built the interactive platform with React, TypeScript,
                    Supabase, SQL and APIs, using working software to test interaction
                    models and product states.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="caiden-gtm-heading"
          >
            <div className={styles.inner}>
              <p className="platform-systems-label">Go-to-Market Strategy</p>
              <h2 id="caiden-gtm-heading" className="display-heading display-heading-md">
                Taking the product to market.
              </h2>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  Bringing Caiden&apos;s Courage to market required decisions beyond the
                  interface. I managed the development of the physical product, packaging,
                  digital distribution and customer experience, connecting the learning
                  platform with a product families and schools could purchase and use.
                </p>
              </div>
              <div className={visual.fullBleed}>
                <ResponsiveImg
                  src={BOOK_IMAGE}
                  alt="Caiden Vale and the Focus Flame graphic novel, shown open and closed as a manufactured physical product."
                  width={5680}
                  height={3420}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className={visual.commerceGrid}>
                <ResponsiveImg
                  src={PACKAGING_IMAGE}
                  alt="Caiden's Courage physical product packaging."
                  width={3174}
                  height={1932}
                  loading="lazy"
                  decoding="async"
                />
                <ResponsiveImg
                  src={COURAGE_BOXES_IMAGE}
                  alt="Caiden's Courage Courage Box packaging and physical product set."
                  width={1728}
                  height={555}
                  loading="lazy"
                  decoding="async"
                />
                <ResponsiveImg
                  src={COMIC_CON_IMAGE}
                  alt="Caiden's Courage presented at LA Comic Con."
                  width={1728}
                  height={1117}
                  loading="lazy"
                  decoding="async"
                />
                <ResponsiveImg
                  src={COMMERCE_IMAGE}
                  alt="Caiden's Courage customer-facing website and commerce experience."
                  width={1600}
                  height={2110}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="caiden-validation-heading"
          >
            <div className={styles.inner}>
              <p className="platform-systems-label">Product Validation</p>
              <h2
                id="caiden-validation-heading"
                className="display-heading display-heading-md"
              >
                Learning from real classrooms.
              </h2>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  Introducing Caiden&apos;s Courage into educational settings gave me
                  opportunities to understand how the product supported different learning
                  environments and where the experience needed to evolve.
                </p>
                <p>
                  Educator feedback informed priorities around assessment visibility,
                  classroom management, guided activities and reporting.
                </p>
              </div>
              <div className={visual.fullBleed}>
                <ResponsiveImg
                  src={PILOT_IMAGE}
                  alt="Caiden's Courage pilot partnership page inviting schools and camps to test the classroom experience."
                  width={3456}
                  height={1744}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className={visual.validationGrid}>
                <article className={visual.validationCard}>
                  <p className={visual.validationIndex}>01</p>
                  <h3 className={visual.validationTitle}>Classroom pilots</h3>
                  <p className={visual.validationCopy}>
                    Introducing the physical and digital experience into real educational
                    environments.
                  </p>
                </article>
                <article className={visual.validationCard}>
                  <p className={visual.validationIndex}>02</p>
                  <h3 className={visual.validationTitle}>Educator feedback</h3>
                  <p className={visual.validationCopy}>
                    Understanding classroom workflows, reporting needs and the challenges of
                    supporting different learners.
                  </p>
                </article>
                <article className={visual.validationCard}>
                  <p className={visual.validationIndex}>03</p>
                  <h3 className={visual.validationTitle}>Product iteration</h3>
                  <p className={visual.validationCopy}>
                    Translating feedback into product requirements and improvements to
                    facilitator experiences.
                  </p>
                </article>
              </div>
              <article className={visual.validationCard} style={{ marginTop: "1.25rem" }}>
                <p className={visual.validationIndex}>04</p>
                <h3 className={visual.validationTitle}>Continued evaluation</h3>
                <p className={visual.validationCopy}>
                  Identifying opportunities to improve learning visibility, engagement and
                  product usability. These remain development priorities, distinct from
                  capabilities already in the product.
                </p>
              </article>
            </div>
          </section>

          <section
            className="case-section section-spacing"
            aria-labelledby="caiden-learned-heading"
          >
            <div className={styles.inner}>
              <p className="platform-systems-label">What I Learned</p>
              <h2
                id="caiden-learned-heading"
                className="display-heading display-heading-md"
              >
                Building the product meant understanding
                <br />
                the entire experience.
              </h2>
              <div className={`case-body case-section-prose ${visual.sectionLead}`}>
                <p>
                  Creating Caiden&apos;s Courage required me to move between product
                  strategy, design, engineering, storytelling and commercialization.
                </p>
                <p>
                  Every decision connected back to the people using the product, from the
                  child opening the book to the educator managing a classroom.
                </p>
                <p>
                  The experience strengthened my approach to building products from the
                  ground up, validating ideas in real environments and translating feedback
                  into a product roadmap.
                </p>
              </div>
            </div>
          </section>

          <section
            className="case-cta case-caiden-cta section-spacing"
            aria-labelledby="caiden-cta-heading"
          >
            <div className={`${styles.inner} case-caiden-cta-inner`}>
              <h2
                id="caiden-cta-heading"
                className="case-heading display-heading display-heading-xl case-caiden-cta-heading"
              >
                Continue exploring the product
              </h2>
              <p className="case-caiden-cta-subbody">
                Review the live learning platform, or continue to related product work.
              </p>
              <p className={visual.crossLink}>
                <a href="https://tdstills.com/projects/caidens-courage">
                  Explore the creative direction and brand experience →
                </a>
              </p>
              <div className="case-caiden-cta-actions">
                <a
                  href="https://caidenscourage.com/"
                  className="case-caiden-cta-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore Caiden&apos;s Courage
                </a>
                <Link href="/work/genius-sports" className="case-caiden-cta-secondary">
                  Genius Sports
                </Link>
                <Link href="/work/amira-learning" className="case-caiden-cta-secondary">
                  Amira AI Learning
                </Link>
                <Link href="/#contact" className="case-caiden-cta-secondary">
                  Get in Touch
                </Link>
              </div>
            </div>
          </section>
        </main>
      </CaseStudyLightboxProvider>
    </div>
  );
}
