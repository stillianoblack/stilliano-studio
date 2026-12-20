"use client";

import { useEffect, useRef, useState } from "react";
import { caseStudyVideoMimeType } from "./CaseStudyScrollVideo";

type HbcugoInteractionFilmProps = {
  src: string;
  poster?: string;
  ariaLabel: string;
  summary: string;
};

export function HbcugoInteractionFilm({
  src,
  poster,
  ariaLabel,
  summary,
}: HbcugoInteractionFilmProps) {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const programmaticPauseRef = useRef(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isNear, setIsNear] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const sync = () => setTabHidden(document.visibilityState === "hidden");
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
        }
        setIsNear(entry.isIntersecting);
      },
      { rootMargin: "280px 0px", threshold: 0.12 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) {
      return;
    }

    const pauseProgrammatically = () => {
      programmaticPauseRef.current = true;
      video.pause();
      window.setTimeout(() => {
        programmaticPauseRef.current = false;
      }, 0);
    };

    if (reduceMotion || tabHidden) {
      pauseProgrammatically();
      return;
    }

    if (isNear && !userPaused) {
      video.muted = true;
      void video.play().catch(() => undefined);
      return;
    }

    pauseProgrammatically();
  }, [isNear, shouldLoad, userPaused, reduceMotion, tabHidden]);

  return (
    <figure ref={rootRef} className="case-genius-video-figure">
      {shouldLoad ? (
        <video
          ref={videoRef}
          className="case-genius-video"
          controls
          playsInline
          muted
          loop
          preload="none"
          poster={poster}
          aria-label={ariaLabel}
          onPlay={() => setUserPaused(false)}
          onPause={() => {
            if (programmaticPauseRef.current) {
              return;
            }
            if (isNear) {
              setUserPaused(true);
            }
          }}
        >
          <source src={src} type={caseStudyVideoMimeType(src)} />
        </video>
      ) : (
        <div
          className="case-genius-video case-genius-video--scroll-placeholder"
          role="img"
          aria-label={ariaLabel}
          style={
            poster
              ? {
                  backgroundImage: `url(${poster})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                }
              : undefined
          }
        />
      )}
      <figcaption className="case-visual-caption case-genius-video-caption">
        <span className="case-visual-caption-meta">{ariaLabel}</span>
        <span className="case-genius-video-summary">{summary}</span>
      </figcaption>
    </figure>
  );
}
