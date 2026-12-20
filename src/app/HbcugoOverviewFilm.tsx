"use client";

import { useEffect, useRef, useState } from "react";

export function HbcugoOverviewFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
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
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (reduceMotion || tabHidden || !entry.isIntersecting) {
          video.pause();
          return;
        }
        video.muted = true;
        void video.play().catch(() => undefined);
      },
      { threshold: 0.25 },
    );

    observer.observe(video);
    if (tabHidden || reduceMotion) {
      video.pause();
    } else {
      const rect = video.getBoundingClientRect();
      const visible = rect.bottom > 0 && rect.top < window.innerHeight;
      if (visible) {
        video.muted = true;
        void video.play().catch(() => undefined);
      }
    }
    return () => observer.disconnect();
  }, [reduceMotion, tabHidden]);

  return (
    <video
      ref={videoRef}
      className="case-overview-video-media"
      loop
      muted
      playsInline
      preload="metadata"
      aria-label="HBCU GO broadcast identity film"
    >
      <source
        src="/videos/Open_WIP_RandF_HBCUGO_071822.mp4"
        type="video/mp4"
      />
    </video>
  );
}
