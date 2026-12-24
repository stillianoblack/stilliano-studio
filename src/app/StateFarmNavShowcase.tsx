"use client";

import { useContext, useEffect, useId, useRef, useState } from "react";
import { CaseStudyLightboxContext } from "@/app/CaseStudyImageLightbox";
import styles from "./state-farm.module.css";

export type StateFarmNavSlide = {
  id: string;
  label: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  captionMeta: string;
  caption: string;
};

export function StateFarmNavShowcase({ slides }: { slides: StateFarmNavSlide[] }) {
  const lightbox = useContext(CaseStudyLightboxContext);
  const tablistId = useId();
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const enlargeRef = useRef<HTMLButtonElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const active = slides[activeIndex] ?? slides[0];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    slides.forEach((slide) => {
      lightbox.register({
        id: `${tablistId}-${slide.id}`,
        src: slide.src,
        alt: slide.alt,
        caption: slide.caption,
        captionMeta: slide.captionMeta,
        width: slide.width,
        height: slide.height,
      });
    });
    return () => {
      slides.forEach((slide) => lightbox.unregister(`${tablistId}-${slide.id}`));
    };
  }, [lightbox, slides, tablistId]);

  function selectIndex(index: number) {
    const next = (index + slides.length) % slides.length;
    setActiveIndex(next);
    buttonRefs.current[next]?.focus();
  }

  if (!active) return null;

  return (
    <div className={styles.navShowcase}>
      <div
        className={styles.navTabs}
        role="tablist"
        aria-label="Product navigation examples"
        id={tablistId}
      >
        {slides.map((slide, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={slide.id}
              ref={(node) => {
                buttonRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${tablistId}-${slide.id}-tab`}
              aria-selected={selected}
              aria-controls={`${tablistId}-panel`}
              tabIndex={selected ? 0 : -1}
              className={selected ? styles.navTabActive : styles.navTab}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                  event.preventDefault();
                  selectIndex(index + 1);
                } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                  event.preventDefault();
                  selectIndex(index - 1);
                } else if (event.key === "Home") {
                  event.preventDefault();
                  selectIndex(0);
                } else if (event.key === "End") {
                  event.preventDefault();
                  selectIndex(slides.length - 1);
                }
              }}
            >
              {slide.label}
            </button>
          );
        })}
      </div>

      <figure
        className={styles.navStage}
        role="tabpanel"
        id={`${tablistId}-panel`}
        aria-labelledby={`${tablistId}-${active.id}-tab`}
      >
        <button
          ref={enlargeRef}
          type="button"
          className={styles.navEnlarge}
          onClick={() =>
            lightbox?.open(`${tablistId}-${active.id}`, enlargeRef.current)
          }
        >
          <span
            className={`${styles.navFrames}${reduceMotion ? ` ${styles.navFramesInstant}` : ""}`}
            style={{ aspectRatio: `${active.width} / ${active.height}` }}
          >
            {slides.map((slide, index) => (
              <img
                key={slide.id}
                src={slide.src}
                alt={index === activeIndex ? slide.alt : ""}
                width={slide.width}
                height={slide.height}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                className={
                  index === activeIndex ? styles.navFrameActive : styles.navFrame
                }
              />
            ))}
          </span>
          <span className={styles.navEnlargeLabel}>View full image</span>
        </button>
        <figcaption className="case-visual-caption case-visual-caption--architecture">
          <span className="case-visual-caption-meta">{active.captionMeta}</span>
          {active.caption}
        </figcaption>
      </figure>
    </div>
  );
}
