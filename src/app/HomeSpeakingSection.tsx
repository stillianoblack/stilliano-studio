import { homeSpeakingTopics } from "@/data/home-thought-leadership";
import styles from "./page.module.css";
import homeStyles from "./home-editorial.module.css";

export function HomeSpeakingSection() {
  return (
    <section
      id="speaking"
      className={`${homeStyles.home} ${homeStyles.tlSection} ${homeStyles.tlSectionAlt}`}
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
  );
}
