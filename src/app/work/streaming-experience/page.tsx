import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { FoxOneAccess } from "../../FoxOneAccess";
import { projectVisibility } from "@/data/project-visibility";
import { buildPageMetadata } from "@/data/site-seo";
import styles from "../../page.module.css";
import homeStyles from "../../home-editorial.module.css";

/**
 * Proposed sections for a later protected case study. They stay unpublished
 * until the consulting scope and approved content are supplied:
 * Project Overview, My Role & Contributions, Streaming Experience Design,
 * Interaction Design, Sports Experience, Cross-Platform Design.
 */

export const metadata: Metadata = buildPageMetadata({
  title: "Streaming Experience | Private Case Study",
  description: "A private case study. The full study is available upon request.",
  path: "/work/streaming-experience",
  absoluteTitle: true,
  robots: { index: false, follow: false },
});

export default function StreamingExperiencePage() {
  if (!projectVisibility.foxOne) redirect("/product");

  return (
    <div className={`${styles.page} ${homeStyles.home}`}>
      <main>
        <article className={`${styles.inner} ${homeStyles.foxStudy}`}>
          <p className={homeStyles.sectionEyebrow}>Product Design · Streaming Innovation</p>
          <h1 className={homeStyles.foxTitle}>FOX One / FOX Sports</h1>
          <p className={homeStyles.foxRole}>Principal Product Designer — Consultant</p>
          <img
            className={homeStyles.foxHero}
            src="/images/Selected%20Works/FoxSports/foxone_sports.webp"
            alt="FOX One on television, phone, and laptop, including sports and entertainment browsing."
            width={1728}
            height={1117}
          />
          <FoxOneAccess />
        </article>
      </main>
    </div>
  );
}
