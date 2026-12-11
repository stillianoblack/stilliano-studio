import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import {
  homeCaidenImages,
  homeCareerPoints,
  homeConnectAreas,
  homeIdeaItems,
  homeMontageImage,
  homeMontageProof,
  homeSocialLinks,
  homeSpeakingTopics,
  type HomeIdeaItem,
} from "@/data/home-thought-leadership";
import {
  HOME_META_DESCRIPTION,
  buildPageMetadata,
  pageTitle,
} from "@/data/site-seo";
import { portraitImage, portraitSizes } from "@/data/portrait-image";
import { HbcuBasketballHero } from "./HbcuBasketballHero";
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

  const publishedIdeas = homeIdeaItems.filter(
    (item): item is HomeIdeaItem & { href: string } => Boolean(item.href) && !item.placeholder,
  );
  const visibleSocialLinks = homeSocialLinks.filter((link) => link.href !== "#");

  const selectedExperience = [
    { org: "HBCU GO", role: "Head of Product & Design" },
    { org: "Genius Sports", role: "Principal Product Designer" },
    { org: "Amira Learning", role: "Interactive Creative Director" },
    { org: "Montage", role: "Head of Product & Design" },
    { org: "Caiden’s Courage", role: "Director, Creative Technology" },
  ] as const;

  return (
    <div className={`${styles.page} ${homeStyles.home}`}>
      <main>
        {/* 01 HERO — two columns: copy left, portrait right */}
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
                <a href="#caiden" className={homeStyles.heroCta}>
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
          id="experience"
          className={homeStyles.experienceBand}
          aria-labelledby="experience-heading"
        >
          <div className={styles.inner}>
            <p className={homeStyles.sectionEyebrow}>Experience</p>
            <h2 id="experience-heading" className={homeStyles.experienceHeading}>
              Selected experience
            </h2>
            <ul className={homeStyles.experienceRow}>
              {selectedExperience.map((item) => (
                <li key={item.org}>
                  <p className={homeStyles.experienceOrg}>{item.org}</p>
                  <p className={homeStyles.experienceRole}>{item.role}</p>
                </li>
              ))}
            </ul>
            <Link href="/about" className={homeStyles.textCta}>
              A little more about me →
            </Link>
          </div>
        </section>

        <section className={homeStyles.foxHome} aria-label="HBCU GO Basketball">
          <div className={styles.inner}>
            <HbcuBasketballHero />
          </div>
        </section>

        {/* 03 AUTHOR + WORLD BUILDER — Caiden's Courage */}
        <section
          id="caiden"
          className={`${homeStyles.tlSection} ${homeStyles.tlSectionAlt}`}
          aria-labelledby="caiden-heading"
        >
          <div className={`${styles.inner} ${homeStyles.splitSection}`}>
            <div className={homeStyles.splitCopy}>
              <p className={homeStyles.sectionEyebrow}>
                Product Design · Interactive Learning · Original IP
              </p>
              <h2 id="caiden-heading" className={homeStyles.tlHeadingWide}>
                Building an interactive world for different minds.
              </h2>
              <div className={homeStyles.tlProse}>
                <p>
                  Caiden&apos;s Courage brings storytelling, interactive learning, and
                  technology together to help children develop confidence, focus, and
                  emotional awareness.
                </p>
                <p>
                  From an original graphic novel and companion workbook to a digital
                  learning platform, I designed an interconnected experience for students,
                  educators, and families.
                </p>
              </div>
              <Link href="/work/caidens-courage" className={homeStyles.textCta}>
                Explore Caiden&apos;s Courage →
              </Link>
            </div>
            <div className={homeStyles.caidenVisuals}>
              <div className={homeStyles.caidenHeroMedia}>
                <img
                  src={homeCaidenImages.hero.src}
                  alt={homeCaidenImages.hero.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className={homeStyles.caidenSupportRow}>
                {homeCaidenImages.support.map((image) => (
                  <div key={image.src} className={homeStyles.caidenSupportMedia}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 FOUNDER — Montage */}
        <section
          id="montage"
          className={homeStyles.tlSection}
          aria-labelledby="montage-heading"
        >
          <div className={`${styles.inner} ${homeStyles.splitSection}`}>
            <div className={homeStyles.splitCopy}>
              <p className={homeStyles.sectionEyebrow}>
                Product Design · Streaming · Media Technology
              </p>
              <h2 id="montage-heading" className={homeStyles.tlHeadingWide}>
                Building the next generation of media platforms.
              </h2>
              <div className={homeStyles.tlProse}>
                <p>
                  At Montage, I led product and design across a media platform connecting
                  content management, streaming, distribution, and creative workflows.
                </p>
                <p>
                  From concept to execution, my work brought together product strategy,
                  experience design, and technology to simplify how creators and organizations
                  manage their media.
                </p>
              </div>
              <ul className={homeStyles.proofGrid}>
                {homeMontageProof.map((point) => (
                  <li key={point.id} className={homeStyles.proofItem}>
                    <p className={homeStyles.proofValue}>{point.value}</p>
                    <p className={homeStyles.proofLabel}>{point.label}</p>
                  </li>
                ))}
              </ul>
              <Link href="/work/montagecms" className={homeStyles.textCta}>
                Explore Montage →
              </Link>
            </div>
            <div className={homeStyles.splitMedia}>
              <img
                src={homeMontageImage.src}
                alt={homeMontageImage.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>

        {/* 05 CAREER CREDIBILITY */}
        <section
          id="career"
          className={`${homeStyles.tlSection} ${homeStyles.tlSectionAlt}`}
          aria-labelledby="career-heading"
        >
          <div className={styles.inner}>
            <h2 id="career-heading" className={homeStyles.tlHeadingWide}>
              I&apos;ve spent my career building what&apos;s next.
            </h2>
            <p className={homeStyles.tlLead}>
              Before building my own companies, I helped shape products and experiences
              across streaming, sports, entertainment, education, and consumer technology.
            </p>
            <ul className={homeStyles.careerGrid}>
              {homeCareerPoints.map((point) => (
                <li key={point.id} className={homeStyles.careerItem}>
                  <p className={homeStyles.careerOrg}>{point.org}</p>
                  <p className={homeStyles.careerValue}>{point.value}</p>
                  <p className={homeStyles.careerLabel}>{point.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {publishedIdeas.length > 0 ? (
          <section id="ideas" className={homeStyles.tlSection} aria-labelledby="ideas-heading">
            <div className={styles.inner}>
              <p className={homeStyles.sectionEyebrow}>Ideas</p>
              <h2 id="ideas-heading" className={homeStyles.tlHeadingWide}>
                I&apos;m sharing what I&apos;m learning.
              </h2>
              <p className={homeStyles.tlLead}>
                I&apos;m building in public across media, AI, original IP, the creator
                economy, and product leadership — sharing the ideas, experiments, and
                lessons I&apos;m learning along the way.
              </p>
              <ul className={homeStyles.ideaCards}>
                {publishedIdeas.map((item) => (
                  <li key={item.id} className={homeStyles.ideaCard}>
                    <a href={item.href} className={homeStyles.ideaCardLink}>
                      <span className={homeStyles.ideaCategory}>{item.category}</span>
                      <p className={homeStyles.ideaTitle}>{item.title}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {/* 07 SPEAKING */}
        <section
          id="speaking"
          className={`${homeStyles.tlSection} ${homeStyles.tlSectionAlt}`}
          aria-labelledby="speaking-heading"
        >
          <div className={`${styles.inner} ${homeStyles.speakingLayout}`}>
            <div className={homeStyles.speakingCopy}>
              <p className={homeStyles.sectionEyebrow}>Speaking</p>
              <h2 id="speaking-heading" className={homeStyles.tlHeadingWide}>
                I speak about what I&apos;m building.
              </h2>
              <p className={homeStyles.tlLead}>
                I share what I&apos;m learning about entrepreneurship, media technology,
                AI, storytelling, product innovation, original IP, and the creator
                economy.
              </p>
              <ul className={homeStyles.topicList}>
                {homeSpeakingTopics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
              <p className={homeStyles.speakingCredit}>
                Speaker — Compton College Film Festival
              </p>
              <a
                className={homeStyles.heroCta}
                href="mailto:tarusstills06@gmail.com?subject=Speaking%20Inquiry"
              >
                Invite Tarus to Speak
              </a>
            </div>
            <div className={homeStyles.speakingMedia}>
              <img
                src="/images/home/mespeaking.webp"
                alt="Tarus D. Stills speaking with a microphone"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>

        {/* 08 MISSION */}
        <section
          id="mission"
          className={homeStyles.missionSection}
          aria-labelledby="mission-heading"
        >
          <div className={`${styles.inner} ${homeStyles.missionLayout}`}>
            <div className={homeStyles.missionMedia}>
              <img
                src="/images/home/meandkid_reading.webp"
                alt="Tarus reading with a young storyteller"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className={homeStyles.missionCopy}>
              <h2 id="mission-heading" className={homeStyles.missionHeading}>
                Stories should create more storytellers.
              </h2>
              <p>
                I believe the things we build should create opportunities for other
                people to build, too. That means supporting young storytellers, creators,
                educators, and communities with the confidence and tools to bring their
                own ideas into the world.
              </p>
            </div>
          </div>
        </section>

        {/* 09 CONNECT */}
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
