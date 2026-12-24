import type { Metadata } from "next";
import Link from "next/link";
import {
  IDENTITY_BYLINE,
  IDENTITY_SUPPORTING_COPY,
  buildPageMetadata,
} from "@/data/site-seo";
import { portraitImage, portraitSizes } from "@/data/portrait-image";
import { HomeSpeakingSection } from "../HomeSpeakingSection";
import aboutStyles from "./about.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description: IDENTITY_SUPPORTING_COPY,
  path: "/about",
});

const selectedExperience = [
  {
    org: "HBCU GO",
    role: "Head of Product, Design & Content",
  },
  {
    org: "Primal Screen",
    role: "Creative Production, Agency Operations & Budget Management",
  },
  {
    org: "Genius Sports",
    role: "Principal Product Designer",
  },
  {
    org: "Amira Learning",
    role: "UX Product Design Leader",
  },
  {
    org: "MontageCMS / CutClass",
    role: "Head of Product & Design",
  },
  {
    org: "Caiden’s Courage",
    role: "Director, Creative Technology",
  },
] as const;

export default function AboutPage() {
  return (
    <div className={`case-page case-page--about ${aboutStyles.page}`}>
      <main>
        <section className={aboutStyles.hero} aria-labelledby="about-hero-heading">
          <div className={aboutStyles.inner}>
            <div className={aboutStyles.heroShell}>
              <div className={aboutStyles.heroLayout}>
                <div className={aboutStyles.heroCopy}>
                  <p className={aboutStyles.kicker}>About</p>
                  <h1 id="about-hero-heading" className={aboutStyles.heroHeading}>
                    Tarus D. Stills
                  </h1>
                  <p className={aboutStyles.heroByline}>{IDENTITY_BYLINE}</p>
                  <div className={aboutStyles.heroBody}>
                    <p>
                      I&apos;m a product and design leader working at the intersection of
                      product, design, and technology.
                    </p>
                    <p>
                      My work spans entertainment, sports, education, and emerging
                      technology, with a focus on building digital products, scaling design
                      systems, and leading cross-functional teams from concept to launch.
                    </p>
                    <p>
                      I&apos;m passionate about creating meaningful experiences that bring
                      together thoughtful design, technical innovation, and measurable
                      business impact.
                    </p>
                    <p>
                      Tarus D. Stills is the author and illustrator of Caiden&apos;s Courage.
                    </p>
                    <p className={aboutStyles.heroMission}>
                      My mission is to help kids see the way their minds work as something worth
                      believing in.
                    </p>
                  </div>
                </div>
                <div className={aboutStyles.heroMask}>
                  <img
                    src={portraitImage.src}
                    srcSet={portraitImage.srcSet}
                    sizes={portraitSizes.about}
                    alt={portraitImage.alt}
                    width={portraitImage.width}
                    height={portraitImage.height}
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={aboutStyles.section} aria-labelledby="business-leadership-heading">
          <div className={`${aboutStyles.inner} ${aboutStyles.blockInner}`}>
            <p className={aboutStyles.kicker}>Product &amp; Business Leadership</p>
            <h2 id="business-leadership-heading" className={aboutStyles.heading}>
              Design leadership with business accountability.
            </h2>
            <p className={aboutStyles.prose}>
              My experience brings together product strategy, design leadership,
              creative technology, and business operations. Across agency and in-house
              environments, I have managed multimillion-dollar budgets, led
              multidisciplinary teams, and partnered with stakeholders to develop
              products and experiences that support business growth.
            </p>
            <ul className={aboutStyles.metricList}>
              <li>
                <p className={aboutStyles.metricValue}>$7.5M</p>
                <p className={aboutStyles.metricLabel}>Budget managed at HBCU GO</p>
              </li>
              <li>
                <p className={aboutStyles.metricValue}>$3M</p>
                <p className={aboutStyles.metricLabel}>Budget managed at Primal Screen</p>
              </li>
            </ul>
          </div>
        </section>

        <section
          className={`${aboutStyles.section} ${aboutStyles.sectionAlt}`}
          aria-labelledby="experience-heading"
        >
          <div className={`${aboutStyles.inner} ${aboutStyles.blockInner}`}>
            <p className={aboutStyles.kicker}>Career</p>
            <h2 id="experience-heading" className={aboutStyles.heading}>
              Selected Experience
            </h2>
            <ul className={aboutStyles.experienceList}>
              {selectedExperience.map((item) => (
                <li key={item.org} className={aboutStyles.experienceItem}>
                  <p className={aboutStyles.experienceOrg}>{item.org}</p>
                  <p className={aboutStyles.experienceRole}>{item.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className={aboutStyles.section}
          aria-labelledby="creative-practice-heading"
        >
          <div className={`${aboutStyles.inner} ${aboutStyles.blockInner}`}>
            <p className={aboutStyles.kicker}>Creative</p>
            <h2 id="creative-practice-heading" className={aboutStyles.heading}>
              Creative Practice
            </h2>
            <p className={aboutStyles.prose}>
              Alongside product leadership, Tarus has worked across filmmaking, producing,
              motion design, and visual storytelling. That creative background informs how he
              approaches products built around content, audiences, and entertainment.
            </p>
          </div>
        </section>

        <HomeSpeakingSection />

        <section className={aboutStyles.section} aria-labelledby="current-work-heading">
          <div className={`${aboutStyles.inner} ${aboutStyles.blockInner}`}>
            <p className={aboutStyles.kicker}>Now</p>
            <h2 id="current-work-heading" className={aboutStyles.heading}>
              Current Focus
            </h2>
            <p className={aboutStyles.prose}>
              Today, Tarus D. Stills — author and illustrator of Caiden&apos;s
              Courage — is building the product, interactive learning platform, and
              design system around that story.
            </p>
          </div>
        </section>

        <section className={aboutStyles.cta} aria-labelledby="about-cta-heading">
          <div className={`${aboutStyles.inner} ${aboutStyles.ctaInner}`}>
            <h2 id="about-cta-heading" className={aboutStyles.ctaHeading}>
              Let&apos;s talk.
            </h2>
            <p className={aboutStyles.ctaBody}>
              Open to collaborations across streaming, media technology, entertainment, and
              original IP.
            </p>
            <div className={aboutStyles.ctaActions}>
              <Link href="/#contact" className={aboutStyles.ctaPrimary}>
                Get in Touch
              </Link>
              <Link href="/product" className={aboutStyles.ctaSecondary}>
                View Portfolio
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
