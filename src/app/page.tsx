import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import {
  homeConnectAreas,
  homeSocialLinks,
} from "@/data/home-thought-leadership";
import {
  HOME_META_DESCRIPTION,
  buildPageMetadata,
  pageTitle,
} from "@/data/site-seo";
import { portraitImage, portraitSizes } from "@/data/portrait-image";
import { HomeWorkGrid } from "./HomeWorkGrid";
import styles from "./page.module.css";
import homeStyles from "./home-editorial.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle("Product Design & Technology"),
  description: HOME_META_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  preload(portraitImage.src, {
    as: "image",
    imageSrcSet: portraitImage.srcSet,
    imageSizes: portraitSizes.home,
    fetchPriority: "high",
  });

  const visibleSocialLinks = homeSocialLinks.filter((link) => link.href !== "#");

  return (
    <div className={`${styles.page} ${homeStyles.home}`}>
      <main>
        <section className={homeStyles.hero} aria-labelledby="home-hero-heading">
          <div className={styles.inner}>
            <p className={homeStyles.heroLocation}>Based in Los Angeles, California.</p>
            <h1 className={homeStyles.heroStatement} id="home-hero-heading">
              <span>Product &amp; Design Leader.</span>
              <span>Strategist.</span>
              <span>Creative Technologist.</span>
            </h1>
            <div className={homeStyles.heroContent}>
              <div className={homeStyles.heroInner}>
                <div className={homeStyles.heroIntro}>
                  <p>
                    With 15+ years of experience across product, design, and technology, I
                    build and lead multidisciplinary teams to deliver meaningful digital
                    experiences, strengthen design operations, and drive business impact.
                  </p>
                  <p>
                    My work connects product strategy, creative innovation, emerging
                    technology, and cross-functional collaboration to solve complex
                    challenges and create meaningful customer experiences.
                  </p>
                </div>
                <div className={homeStyles.heroActions}>
                  <a href="#selected-work" className={homeStyles.heroCta}>
                    Explore My Work
                  </a>
                </div>
              </div>
              <div className={homeStyles.heroPortrait}>
                <img
                  src={portraitImage.src}
                  srcSet={portraitImage.srcSet}
                  sizes={portraitSizes.home}
                  alt={portraitImage.alt}
                  width={portraitImage.width}
                  height={portraitImage.height}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="selected-work"
          className={`${homeStyles.tlSection} ${homeStyles.homeSelectedWorkSection}`}
          aria-labelledby="selected-work-heading"
        >
          <div className={styles.inner}>
            <p className={homeStyles.sectionEyebrow}>Selected Work</p>
            <h2 id="selected-work-heading" className={homeStyles.tlHeadingWide}>
              Product and design leadership across complex customer experiences.
            </h2>
            <p className={homeStyles.tlLead}>
              Featured work spanning enterprise architecture, fan engagement,
              streaming platforms, and 0-to-1 learning technology.
            </p>
          </div>
          <HomeWorkGrid />
          <div className={`${styles.inner} ${homeStyles.viewAllWork}`}>
            <Link href="/product" className={homeStyles.viewAllWorkLink}>
              View All Work →
            </Link>
          </div>
        </section>

        <section
          id="contact"
          className={homeStyles.connectSection}
          aria-labelledby="contact-heading"
        >
          <div className={styles.inner}>
            <h2 id="contact-heading" className={homeStyles.connectHeading}>
              Let&apos;s connect.
            </h2>
            <p className={homeStyles.connectBody}>
              I&apos;m always interested in conversations around media, technology,
              original IP, emerging platforms, and what&apos;s being built next.
            </p>
            <ul className={homeStyles.connectAreas}>
              {homeConnectAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
            <a className={homeStyles.heroCta} href="mailto:tarusstills06@gmail.com">
              Get in Touch
            </a>
            <ul className={homeStyles.socialLinks}>
              {visibleSocialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
