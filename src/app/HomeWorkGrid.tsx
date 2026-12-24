"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  featuredWorkProjects,
  type FeaturedWorkProject,
  type ProjectMediaItem,
} from "@/data/selected-work";
import {
  homeCaidenMedia,
  homeFeaturedWork,
  homeOnlyWorkProjects,
  homeSelectedWorkSlugs,
} from "@/data/home-selected-work";
import styles from "./work-showcase.module.css";
import homeStyles from "./home-editorial.module.css";

function HomeProjectVideo({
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
}: {
  item: ProjectMediaItem;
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
    <HomeProjectVideo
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

  return (
    <div className={className} style={hasCardStyle ? cardStyle : undefined}>
      {media}
    </div>
  );
}

function VisualProjectBlock({
  project,
  copy,
}: {
  project: FeaturedWorkProject;
  copy: (typeof homeFeaturedWork)[number];
}) {
  const mediaGrid = (
    <div
      className={`${styles.projectMediaGrid}${
        project.slug === "caidens-courage" ? ` ${styles.homeCaidenMedia}` : ""
      }`}
      data-project={project.slug}
    >
      {project.media.map((item) => (
        <ProjectMediaCard key={`${project.slug}-${item.label}`} item={item} />
      ))}
    </div>
  );

  return (
    <article className={homeStyles.visualProject}>
      <div className={homeStyles.visualProjectHead}>
        <p className={homeStyles.workCategory}>{copy.role}</p>
        <h3 className={homeStyles.visualProjectTitle}>{copy.title}</h3>
        <p className={homeStyles.homeProjectHeadline}>{copy.headline}</p>
        <p className={homeStyles.homeProjectDescription}>{copy.description}</p>
        {copy.results?.length ? (
          <div className={homeStyles.homeProjectResults}>
            <p className={homeStyles.homeProjectResultsKicker}>Results & Impact</p>
            <ul className={homeStyles.homeProjectResultsList}>
              {copy.results.map((result) => (
                <li key={result.label}>
                  <p className={homeStyles.homeProjectResultsValue}>{result.value}</p>
                  <p className={homeStyles.homeProjectResultsLabel}>{result.label}</p>
                </li>
              ))}
            </ul>
            {copy.resultsNote ? (
              <p className={homeStyles.homeProjectResultsNote}>{copy.resultsNote}</p>
            ) : null}
          </div>
        ) : null}
        {project.href ? (
          <Link href={project.href} className={homeStyles.workCta}>
            {copy.cta} →
          </Link>
        ) : null}
      </div>

      {project.href ? (
        <Link
          href={project.href}
          className={homeStyles.homeProjectMediaLink}
          aria-label={`${copy.title}: ${copy.cta}`}
        >
          {mediaGrid}
        </Link>
      ) : (
        mediaGrid
      )}
    </article>
  );
}

export function HomeWorkGrid() {
  const projectIndex = new Map(
    [...featuredWorkProjects, ...homeOnlyWorkProjects].map((project) => [
      project.slug,
      project,
    ]),
  );
  const copyIndex = new Map(homeFeaturedWork.map((item) => [item.slug, item]));

  const projects = homeSelectedWorkSlugs
    .map((slug) => {
      const project = projectIndex.get(slug);
      const copy = copyIndex.get(slug);
      if (!project || !copy) return null;
      if (project.slug === "caidens-courage") {
        return { project: { ...project, media: homeCaidenMedia }, copy };
      }
      if (project.slug === "genius-sports") {
        const [primary, ...rest] = project.media;
        if (!primary) return { project, copy };
        return {
          project: {
            ...project,
            media: [
              {
                ...primary,
                image: undefined,
                video: "/videos/GIQ-Machine-Learning.webm",
                poster:
                  "/images/Selected%20Works/GeniusSports/GIQ-Machine-Learning-poster.webp",
                objectFit: "cover" as const,
                objectPosition: "center center",
              },
              ...rest,
            ],
          },
          copy,
        };
      }
      return { project, copy };
    })
    .filter(
      (
        item,
      ): item is {
        project: FeaturedWorkProject;
        copy: (typeof homeFeaturedWork)[number];
      } => item != null,
    );

  return (
    <div
      className={`${styles.workSection} ${styles.workSectionLight} ${homeStyles.visualWork} ${homeStyles.homeSelectedWork}`}
    >
      <div className={styles.workInner}>
        <div className={styles.featuredStack}>
          {projects.map(({ project, copy }) => (
            <VisualProjectBlock
              key={project.slug}
              project={project}
              copy={copy}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
