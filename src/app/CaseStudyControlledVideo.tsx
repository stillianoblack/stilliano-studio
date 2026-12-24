"use client";

import { useEffect, useRef, useState } from "react";

type CaseStudyControlledVideoProps = {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
};

export function CaseStudyControlledVideo({
  src,
  poster,
  label,
  width,
  height,
}: CaseStudyControlledVideoProps) {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const programmaticPauseRef = useRef(false);
  const soundTouchedRef = useRef(false);
  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || soundTouchedRef.current) return;
    video.muted = true;
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.45;
        setInView(visible);
        if (!visible) setUserPaused(false);
      },
      { threshold: [0, 0.45, 0.75] },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!inView) {
      programmaticPauseRef.current = true;
      video.pause();
      programmaticPauseRef.current = false;
      return;
    }

    if (reduceMotion || userPaused) return;

    if (!soundTouchedRef.current) video.muted = true;
    void video.play().catch(() => {
      /* Autoplay can stay blocked until the visitor uses the controls. */
    });
  }, [inView, reduceMotion, userPaused]);

  return (
    <figure ref={rootRef} className="case-sf-video">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        width={width}
        height={height}
        controls
        playsInline
        preload="metadata"
        aria-label={label}
        onVolumeChange={() => {
          const video = videoRef.current;
          if (!video || video.muted) return;
          soundTouchedRef.current = true;
        }}
        onPlay={() => setUserPaused(false)}
        onPause={() => {
          if (programmaticPauseRef.current || !inView) return;
          setUserPaused(true);
        }}
      >
        Your browser does not support embedded video.
      </video>
    </figure>
  );
}
