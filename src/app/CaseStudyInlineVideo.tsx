"use client";

import { useEffect, useState } from "react";

type CaseStudyInlineVideoProps = {
  src: string;
  poster: string;
  label: string;
};

export function CaseStudyInlineVideo({
  src,
  poster,
  label,
}: CaseStudyInlineVideoProps) {
  const [reduce, setReduce] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <figure className="case-giq-film">
      {reduce ? (
        <img src={poster} alt={label} width={1920} height={1080} decoding="async" />
      ) : (
        <video
          src={src}
          poster={poster}
          width={1920}
          height={1080}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-label={label}
        />
      )}
    </figure>
  );
}
