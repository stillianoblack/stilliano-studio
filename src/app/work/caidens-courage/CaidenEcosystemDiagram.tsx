import styles from "./caiden-case.module.css";

const experiences = [
  {
    index: "01",
    title: "Student Experience",
    items: [
      "Story activities",
      "Weekly adventures",
      "Reading games",
      "Focus exercises",
      "Character guidance",
    ],
  },
  {
    index: "02",
    title: "Family Portal",
    items: [
      "Progress dashboard",
      "Family goals",
      "Activity summaries",
      "Recommended next steps",
    ],
  },
  {
    index: "03",
    title: "Facilitator Portal",
    items: [
      "Student roster",
      "Classroom activities",
      "Baseline assessment visibility",
      "Participation tracking",
    ],
  },
  {
    index: "04",
    title: "Administrative Portal",
    items: [
      "Program management",
      "Account management",
      "Operational reporting",
      "Platform oversight",
    ],
  },
] as const;

export function CaidenEcosystemDiagram() {
  return (
    <figure className={styles.diagram} aria-labelledby="caiden-ecosystem-diagram-title">
      <figcaption id="caiden-ecosystem-diagram-title" className={styles.diagramCaption}>
        Conceptual product ecosystem
      </figcaption>
      <div className={styles.diagramSource}>
        <p className={styles.diagramKicker}>Physical Graphic Novel</p>
        <p className={styles.diagramJoin} aria-hidden="true">
          Connected to
        </p>
        <p className={styles.diagramKicker}>Connected Digital Learning Platform</p>
      </div>
      <ol className={styles.diagramGrid}>
        {experiences.map((experience) => (
          <li key={experience.title} className={styles.diagramCard}>
            <p className={styles.diagramIndex}>{experience.index}</p>
            <h3 className={styles.diagramTitle}>{experience.title}</h3>
            <ul className={styles.diagramList}>
              {experience.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </figure>
  );
}
