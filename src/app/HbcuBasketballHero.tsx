"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import homeStyles from "./home-editorial.module.css";

const VIDEO = "/videos/HBCUgo/hbcugo_basketball_clip_02_1080p_-min.mp4";
const POSTER = "/videos/HBCUgo/hbcugo_basketball_clip_02_poster.jpg";

export function HbcuBasketballHero() {
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduce, setReduce] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const media = mediaRef.current;
    const video = videoRef.current;
    if (!media || !video || reduce) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(media);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <Link href="/work/hbcugo" className={homeStyles.foxCard}>
      <p className={homeStyles.workCategory}>Head of Product &amp; Design</p>
      <h2 className={homeStyles.visualProjectTitle}>HBCU GO Basketball</h2>
      <div ref={mediaRef} className={homeStyles.foxCardMedia}>
        <img src={POSTER} alt="" width={960} height={540} />
        {reduce ? null : (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={POSTER}
            aria-label="HBCU GO basketball broadcast animation"
          >
            <source src={VIDEO} type="video/mp4" />
          </video>
        )}
      </div>
    </Link>
  );
}
