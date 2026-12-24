import styles from "./page.module.css";

export type CaseStudyImpactMetric = {
  value: string;
  label: string;
  detail: string;
  visual?:
    | { type: "fill"; percent: number }
    | { type: "share"; percent: number }
    | { type: "compare"; before: number; after: number };
};

type CaseStudyImpactMetricsProps = {
  headingId: string;
  heading: string;
  lead: string;
  note?: string;
  metrics: readonly CaseStudyImpactMetric[];
};

export function CaseStudyImpactMetrics({
  headingId,
  heading,
  lead,
  note,
  metrics,
}: CaseStudyImpactMetricsProps) {
  return (
    <section
      className="case-section case-sf-impact section-spacing"
      aria-labelledby={headingId}
    >
      <div className={styles.inner}>
        <h2 id={headingId} className="display-heading display-heading-md">
          {heading}
        </h2>
        <p className="case-body case-section-lead">{lead}</p>
        <div className="case-sf-metric-grid">
          {metrics.map((metric) => (
            <article key={metric.label} className="case-sf-metric">
              <p className="case-sf-metric-value">{metric.value}</p>
              <p className="case-sf-metric-label">{metric.label}</p>
              <p className="case-sf-metric-detail">{metric.detail}</p>
              {metric.visual?.type === "fill" ? (
                <div
                  className="case-sf-metric-bar"
                  aria-hidden="true"
                >
                  <span style={{ width: `${metric.visual.percent}%` }} />
                </div>
              ) : null}
              {metric.visual?.type === "share" ? (
                <div
                  className="case-sf-metric-bar case-sf-metric-bar--share"
                  aria-hidden="true"
                >
                  <span style={{ width: `${metric.visual.percent}%` }} />
                </div>
              ) : null}
              {metric.visual?.type === "compare" ? (
                <div className="case-sf-metric-compare" aria-hidden="true">
                  <div className="case-sf-metric-compare-row">
                    <span>Before</span>
                    <div className="case-sf-metric-bar">
                      <span style={{ width: `${metric.visual.before}%` }} />
                    </div>
                    <strong>{metric.visual.before}%</strong>
                  </div>
                  <div className="case-sf-metric-compare-row">
                    <span>After</span>
                    <div className="case-sf-metric-bar">
                      <span style={{ width: `${metric.visual.after}%` }} />
                    </div>
                    <strong>{metric.visual.after}%</strong>
                  </div>
                </div>
              ) : null}
            </article>
          ))}
        </div>
        {note ? <p className="case-body case-section-prose case-sf-metric-note">{note}</p> : null}
      </div>
    </section>
  );
}
