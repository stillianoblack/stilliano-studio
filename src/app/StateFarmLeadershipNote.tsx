import styles from "./state-farm.module.css";

type LeadershipItem = {
  label: string;
  value: string;
};

const defaultItems: LeadershipItem[] = [
  { label: "Name", value: "Tarus D. Stills" },
  { label: "Role", value: "Principal User Experience Architect" },
  { label: "Years", value: "2015–2020" },
  { label: "Team leadership", value: "3 Designers and 2 Content Strategists" },
];

const defaultCopy =
  "I led three designers and two content strategists on the experience design work. That direct team sat alongside a wider collaboration with product, engineering, research, content, and business partners across the State Farm digital ecosystem.";

export function StateFarmLeadershipNote({
  items = defaultItems,
  copy = defaultCopy,
}: {
  items?: LeadershipItem[];
  copy?: string;
}) {
  return (
    <section
      className={`case-section section-spacing ${styles.leadership}`}
      aria-labelledby="state-farm-leadership-heading"
    >
      <div className={styles.leadershipInner}>
        <h2 id="state-farm-leadership-heading" className={styles.leadershipHeading}>
          Leadership
        </h2>
        <dl className={styles.leadershipGrid}>
          {items.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
        {copy ? <p className={styles.leadershipCopy}>{copy}</p> : null}
      </div>
    </section>
  );
}
