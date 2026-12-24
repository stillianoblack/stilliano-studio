import styles from "./page.module.css";
import homeStyles from "./home-editorial.module.css";

/** Preserved homepage storytelling section. Hidden from the live homepage. */
export function HomeMissionSection() {
  return (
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
  );
}
