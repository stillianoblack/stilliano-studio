"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  featuredWorkProjects,
  interactiveMediaProjects,
  type FeaturedWorkProject,
  type ProjectMediaItem,
} from "@/data/selected-work";
import { homeOnlyWorkProjects } from "@/data/home-selected-work";
import { FoxOneCard } from "./FoxOneCard";
import { projectVisibility } from "@/data/project-visibility";
import styles from "./work-showcase.module.css";
import homeStyles from "./home-editorial.module.css";

/** Product portfolio order — visual grids only (role + title + media). */
export const productPortfolioSlugs = [
  "genius-sports",
  "state-farm-architecture",
  "hbcugo",
  "caidens-courage",
  "mystatefarm",
  "state-farm-claims",
  "amira-learning",
  "us-bank",
  "montagecms",
  "local-now",
] as const;

const productCategories: Record<string, string> = {
  "us-bank": "Manager, Product Design II",
  "genius-sports": "Principal Product Designer",
  "state-farm-architecture": "Information Architecture, UX Strategy, Service Design",
  hbcugo: "Head of Product, Design & Content",
  "state-farm-claims": "Experience Architect & Design Team Lead",
  mystatefarm: "Experience Architect & Design Team Lead",
  "caidens-courage": "Product & Design Lead, Creative Technologist",
  "local-now": "Product Lead, Roku",
  "amira-learning": "UX Product Design Leader",
  montagecms: "Head of Product & Design",
};

/** Portfolio listing only. The shared case-study media stays unchanged. */
const caidenPortfolioMedia: ProjectMediaItem[] = [
  {
    label: "Caiden's Courage brand composition",
    image:
      "/images/Selected%20Works/caidencourage/images/Marketing_Branding/Hero/Courage_Brand_Hero%20copy.webp",
    wide: true,
    objectFit: "contain",
  },
  {
    label: "B-4 in the student learning experience",
    image:
      "/images/Selected%20Works/caidencourage/images/Marketing_Branding/B_4_interact_in_action.webp",
    objectFit: "contain",
  },
  {
    label: "B-4 in the product interface",
    image:
      "/images/Selected%20Works/caidencourage/images/Marketing_Branding/B_4_interact_in_action_1.webp",
    objectFit: "contain",
  },
];

function isExternalHref(href: string) {
  return href.startsWith("http://") || href.startsWith("https://");
}

function PortfolioProjectVideo({
  item,
  mediaStyle,
}: {
  item: ProjectMediaItem;
  mediaStyle?: React.CSSProperties;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [failed, setFailed] = useState(false);
  const fallback = item.fallbackImage ?? item.poster ?? item.image;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion || failed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          video.muted = true;
          void video.play().catch(() => setFailed(true));
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.35, 0.7] },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [failed, reduceMotion]);

  if ((reduceMotion || failed) && fallback) {
    return (
      <img
        className={styles.projectMediaImage}
        src={fallback}
        alt={item.label}
        style={mediaStyle}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      className={styles.projectVideo}
      src={item.video}
      poster={item.poster}
      style={mediaStyle}
      loop
      muted
      playsInline
      preload="metadata"
      aria-label={item.label}
      onError={() => setFailed(true)}
    >
      {item.video?.endsWith(".mov") ? (
        <source src={item.video} type="video/quicktime" />
      ) : null}
    </video>
  );
}

function ProjectMediaCard({
  item,
  href,
  ariaLabel,
}: {
  item: ProjectMediaItem;
  href?: string;
  ariaLabel: string;
}) {
  const className = `${styles.projectMediaCard}${
    item.wide ? ` ${styles.projectMediaCardWide}` : ""
  }${item.fillRowHeight ? ` ${styles.projectMediaCardRowFill}` : ""}${
    item.centerMedia ? ` ${styles.projectMediaCardCenteredMedia}` : ""
  }${item.aspectRatio ? ` ${styles.projectMediaCardFit}` : ""}`;

  const cardStyle = {
    ...(item.aspectRatio ? { aspectRatio: item.aspectRatio } : {}),
    ...(item.cardBackground ? { background: item.cardBackground } : {}),
  } as React.CSSProperties;

  const hasCardStyle = item.aspectRatio != null || item.cardBackground != null;

  const hasMediaStyle =
    item.objectPosition != null ||
    item.objectFit != null ||
    item.mediaScale != null;

  const mediaStyle: React.CSSProperties = {
    ...(item.objectPosition ? { objectPosition: item.objectPosition } : {}),
    ...(item.objectFit ? { objectFit: item.objectFit } : {}),
    ...(item.mediaScale != null
      ? { transform: `scale(${item.mediaScale})` }
      : {}),
  };

  const media = item.video ? (
    <PortfolioProjectVideo
      item={item}
      mediaStyle={hasMediaStyle ? mediaStyle : undefined}
    />
  ) : (
    <img
      className={styles.projectMediaImage}
      src={item.image}
      alt={item.label}
      style={hasMediaStyle ? mediaStyle : undefined}
      loading="lazy"
      decoding="async"
    />
  );

  if (href && isExternalHref(href)) {
    return (
      <a
        href={href}
        className={className}
        style={hasCardStyle ? cardStyle : undefined}
        aria-label={ariaLabel}
        target="_blank"
        rel="noopener noreferrer"
      >
        {media}
      </a>
    );
  }

  if (href) {
    return (
      <Link
        href={href}
        className={className}
        style={hasCardStyle ? cardStyle : undefined}
        aria-label={ariaLabel}
      >
        {media}
      </Link>
    );
  }

  return (
    <div className={className} style={hasCardStyle ? cardStyle : undefined} aria-label={ariaLabel}>
      {media}
    </div>
  );
}

function VisualProjectBlock({ project }: { project: FeaturedWorkProject }) {
  const category = productCategories[project.slug] ?? project.kicker;

  return (
    <article className={homeStyles.visualProject}>
      <div className={homeStyles.visualProjectHead}>
        <p className={homeStyles.workCategory}>{category}</p>
        {project.slug === "caidens-courage" && project.href ? (
          <h2 className={homeStyles.visualProjectTitle}>
            <Link href={project.href} className={homeStyles.visualProjectTitleLink}>
              {project.campaignTitle}
            </Link>
          </h2>
        ) : (
          <h2 className={homeStyles.visualProjectTitle}>{project.campaignTitle}</h2>
        )}
        {project.href ? (
          isExternalHref(project.href) ? (
            <a
              href={project.href}
              className={homeStyles.workCta}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project →
            </a>
          ) : (
            <Link href={project.href} className={homeStyles.workCta}>
              View Project →
            </Link>
          )
        ) : null}
      </div>

      <div
        className={`${styles.projectMediaGrid}${
          project.slug === "caidens-courage" ? ` ${styles.portfolioNativeGrid}` : ""
        }`}
        data-project={project.slug}
      >
        {project.media.map((item) => (
          <ProjectMediaCard
            key={`${project.slug}-${item.label}`}
            item={item}
            href={project.href}
            ariaLabel={`${project.campaignTitle}: ${item.label}`}
          />
        ))}
      </div>
    </article>
  );
}

/** Image-first product portfolio — role, title, CTA, media grids only. */
export function ProductPortfolioGrid() {
  const projectIndex = new Map(
    [...featuredWorkProjects, ...homeOnlyWorkProjects].map((project) => [
      project.slug,
      project,
    ]),
  );

  const projects = productPortfolioSlugs
    .map((slug) => projectIndex.get(slug))
    .filter((project): project is FeaturedWorkProject => project != null)
    .map((project) => {
      if (project.slug === "caidens-courage") {
        return { ...project, media: caidenPortfolioMedia };
      }
      if (project.slug === "genius-sports") {
        const [primary, ...rest] = project.media;
        if (!primary) return project;
        const lead: ProjectMediaItem = {
          ...primary,
          image: undefined,
          video: "/videos/GIQ-Machine-Learning.webm",
          poster:
            "/images/Selected%20Works/GeniusSports/GIQ-Machine-Learning-poster.webp",
          objectFit: "cover",
          objectPosition: "center center",
        };
        return {
          ...project,
          media: [lead, ...rest],
        };
      }
      return project;
    });

  return (
    <div className={`${styles.workSection} ${styles.workSectionLight} ${homeStyles.visualWork}`}>
      <div className={styles.workInner}>
        <div className={styles.featuredStack}>
          {projects.map((project) => (
            <VisualProjectBlock key={project.slug} project={project} />
          )).flatMap((block, index) =>
            projectVisibility.foxOne && projects[index]?.slug === "genius-sports"
              ? [block, <FoxOneCard key="fox-one" />]
              : [block],
          )}

          {projectVisibility.platformExperiences ? (
            <article className={homeStyles.visualProject}>
              <div className={homeStyles.visualProjectHead}>
                <p className={homeStyles.workCategory}>Interactive Media</p>
                <h2 className={homeStyles.visualProjectTitle}>Platform Experiences</h2>
              </div>
              <div className={homeStyles.filmGrid}>
                {interactiveMediaProjects.map((item) => (
                  <div key={item.slug} className={homeStyles.filmCard}>
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            </article>
          ) : null}
        </div>
      </div>
    </div>
  );
}
