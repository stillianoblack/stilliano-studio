import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/data/site-seo";
import { StateFarmProjectNav } from "@/app/StateFarmProjectNav";
import {
  stateFarmArchitectureImages,
  stateFarmArchitectureImageSize,
  stateFarmArchitectureRoutes,
} from "@/data/state-farm-architecture-case-study";
import styles from "../../state-farm.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "State Farm",
  description:
    "A State Farm collection covering enterprise architecture and service design, the Claims experience, and My State Farm.",
  path: stateFarmArchitectureRoutes.overview,
});

const PROJECTS = [
  {
    index: "01",
    title: "Enterprise Architecture & Service Design",
    href: stateFarmArchitectureRoutes.architecture,
    image: stateFarmArchitectureImages.definingNav,
    width: stateFarmArchitectureImageSize.definingNav.width,
    height: stateFarmArchitectureImageSize.definingNav.height,
    alt: "State Farm navigation model showing product categories and utility destinations",
    body: "Information architecture, service design, and experience strategy across the State Farm digital ecosystem.",
  },
  {
    index: "02",
    title: "Claims Experience",
    href: stateFarmArchitectureRoutes.claims,
    image: stateFarmArchitectureImages.claimsHero,
    width: stateFarmArchitectureImageSize.claimsHero.width,
    height: stateFarmArchitectureImageSize.claimsHero.height,
    alt: "State Farm Claims landing experience on tablet and mobile",
    body: "A unified claims journey spanning filing, tracking, education, and self-service.",
  },
  {
    index: "03",
    title: "My State Farm",
    href: stateFarmArchitectureRoutes.myStateFarm,
    image: stateFarmArchitectureImages.myStateFarmHero,
    width: stateFarmArchitectureImageSize.myStateFarmHero.width,
    height: stateFarmArchitectureImageSize.myStateFarmHero.height,
    alt: "MyStateFarm account portal redesign and architecture",
    body: "Authenticated account architecture for products, billing, claims, and help.",
  },
] as const;

export default function StateFarmCollectionPage() {
  return (
    <div className="case-page case-page--state-farm">
      <main>
        <section className={styles.studyHero} aria-labelledby="sf-collection-title">
          <div className={styles.studyInner}>
            <p className={styles.studyEyebrow}>State Farm collection</p>
            <h1
              id="sf-collection-title"
              className="display-heading display-heading-xl"
            >
              State Farm
            </h1>
            <p className={styles.studyLead}>
              Three related studies from the State Farm engagement: enterprise
              architecture and service design, the Claims experience, and My
              State Farm.
            </p>
          </div>
        </section>
        <StateFarmProjectNav />
        <section className="case-section section-spacing" aria-label="State Farm projects">
          <div className={styles.studyInner}>
            <ol className={styles.overviewList}>
              {PROJECTS.map((project) => (
                <li key={project.href} className={styles.overviewItem}>
                  <Link href={project.href} aria-label={project.title}>
                    <img
                      src={project.image}
                      alt={project.alt}
                      width={project.width}
                      height={project.height}
                    />
                  </Link>
                  <div>
                    <p className={styles.overviewIndex}>{project.index}</p>
                    <h2 className="display-heading display-heading-md">
                      {project.title}
                    </h2>
                    <p>{project.body}</p>
                    <Link href={project.href}>View case study</Link>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
    </div>
  );
}
