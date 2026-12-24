"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import homeStyles from "./home-editorial.module.css";

const VIDEO = "/images/Selected%20Works/FoxSports/logo_intro03_FoxOne.mp4";
const POSTER = "/images/Selected%20Works/FoxSports/logo_intro03_FoxOne-poster.webp";

function LockIcon() {
  return (
    <svg className={homeStyles.foxLock} viewBox="0 0 16 16" aria-hidden="true">
      <rect x="3.25" y="7" width="9.5" height="7" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M5.25 7V5.1a2.75 2.75 0 0 1 5.5 0V7" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function FoxOneCard() {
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
    const video = videoRef.current;
    if (!video || reduce) return;
    video.muted = true;
    void video.play().catch(() => undefined);
  }, [reduce]);

  return (
    <Link href="/work/streaming-experience" className={homeStyles.foxCard}>
      <p className={homeStyles.workCategory}>
        <LockIcon />
        <span className={homeStyles.srOnly}>Restricted. </span>
        Product Design · Streaming Innovation
      </p>
      <h2 className={homeStyles.visualProjectTitle}>FOX One / FOX Sports</h2>
      <div className={homeStyles.foxCardMedia}>
        <img src={POSTER} alt="" />
        {reduce ? null : (
          <video
            ref={videoRef}
            src={VIDEO}
            poster={POSTER}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-label="FOX ONE logo animation"
          />
        )}
      </div>
    </Link>
  );
}
