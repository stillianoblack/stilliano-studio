"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Nunito } from "next/font/google";
import { ResponsiveImg } from "../../ResponsiveImg";
import styles from "./b4-guide.module.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const BASE = "/images/Selected%20Works/caidencourage/images/B-4%20units_Interaction";

const GUIDES = [
  {
    id: "students",
    label: "Students",
    description: "Continue Your Quests, Games, And Weekly Adventures.",
    idle: `${BASE}/B-4%40caiden_blue.webp`,
    alternate: `${BASE}/B-4student-hover-frame.webp`,
  },
  {
    id: "facilitator",
    label: "Facilitator",
    description: "Students, Activities, And Program Progress.",
    idle: `${BASE}/B-4%40caiden_orange.webp`,
    alternate: `${BASE}/B-4orange-hover-frame.webp`,
  },
  {
    id: "parents",
    label: "Parents / Guardians",
    description: "Access Family Tools And View Your Child's Experience.",
    idle: `${BASE}/B-4%40caiden_green.webp`,
    alternate: `${BASE}/b-4facilitator-hover-frame.webp`,
  },
] as const;

const guideTone = {
  students: styles.guideCard_students,
  facilitator: styles.guideCard_facilitator,
  parents: styles.guideCard_parents,
} as const;

const SEQUENCE = ["students", "facilitator", "parents"] as const;
const FADE_MS = 350;
const HOLD_MS = 2000;
const REST_MS = 2000;

function GuideCard({
  id,
  label,
  description,
  idle,
  alternate,
  fine,
  ambient,
  onEngagedChange,
}: (typeof GUIDES)[number] & {
  fine: boolean;
  ambient: boolean;
  onEngagedChange: (id: string, engaged: boolean) => void;
}) {
  const [hot, setHot] = useState(false);
  const [locked, setLocked] = useState(false);
  const [loadAlt, setLoadAlt] = useState(false);
  const engaged = hot || locked;
  const shown = engaged || ambient;

  if (shown && !loadAlt) {
    setLoadAlt(true);
  }

  useEffect(() => {
    onEngagedChange(id, engaged);
  }, [engaged, id, onEngagedChange]);

  return (
    <button
      type="button"
      className={`${styles.guideCard} ${guideTone[id]}`}
      aria-pressed={shown}
      aria-label={`${label}. ${description}`}
      onMouseEnter={() => {
        if (fine) setHot(true);
      }}
      onMouseLeave={() => setHot(false)}
      onFocus={() => setHot(true)}
      onBlur={() => setHot(false)}
      onClick={(event) => {
        if (fine && event.detail !== 0) return;
        setLocked((value) => !value);
      }}
    >
      <span className={styles.guideStage}>
        <ResponsiveImg
          className={`${styles.guideIdle} ${shown ? styles.guideHidden : ""}`}
          src={idle}
          sizes="(max-width: 768px) 90vw, 280px"
          alt=""
          width={1200}
          height={680}
          loading="lazy"
          decoding="async"
        />
        {loadAlt ? (
          <ResponsiveImg
            className={`${styles.guideAlt} ${shown ? styles.guideShown : ""}`}
            src={alternate}
            sizes="(max-width: 768px) 90vw, 280px"
            alt=""
            width={1300}
            height={1537}
            decoding="async"
          />
        ) : null}
        <span className={styles.guideBadge}>{label}</span>
      </span>
      <span className={styles.guideCaption}>{description}</span>
    </button>
  );
}

export function B4Guide() {
  const portalRef = useRef<HTMLDivElement>(null);
  const [fine, setFine] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const [engagedIds, setEngagedIds] = useState<ReadonlySet<string>>(new Set());
  const [ambientId, setAmbientId] = useState<string | null>(null);
  const paused = engagedIds.size > 0;

  const onEngagedChange = useCallback((id: string, engaged: boolean) => {
    setEngagedIds((current) => {
      if (current.has(id) === engaged) return current;
      const next = new Set(current);
      if (engaged) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = portalRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || reduceMotion) return;
    let cancelled = false;
    let timer = 0;
    let finishWait = () => {};
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        finishWait = resolve;
        timer = window.setTimeout(resolve, ms);
      });

    void (async () => {
      await wait(REST_MS);
      let index = 0;
      while (!cancelled) {
        setAmbientId(SEQUENCE[index]);
        await wait(FADE_MS + HOLD_MS);
        if (cancelled) return;
        setAmbientId(null);
        await wait(FADE_MS + REST_MS);
        if (cancelled) return;
        index = (index + 1) % SEQUENCE.length;
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      finishWait();
      setAmbientId(null);
    };
  }, [visible, paused, reduceMotion]);

  return (
    <div>
      <div ref={portalRef} className={`${styles.guidePortal} ${nunito.className}`}>
        <div className={styles.guideSky} aria-hidden="true" />
        <div className={styles.guideShade} aria-hidden="true" />
        <div className={styles.guideDots} aria-hidden="true" />
        <div className={styles.guideContent}>
          <h3>Choose your guide.</h3>
          <p>Your adventure begins here.</p>
          <div className={styles.guidePanel}>
            {GUIDES.map((guide) => (
              <GuideCard
                key={guide.id}
                {...guide}
                fine={fine}
                ambient={ambientId === guide.id}
                onEngagedChange={onEngagedChange}
              />
            ))}
          </div>
        </div>
      </div>
      <p className={styles.demoNote}>Interactive portfolio demonstration.</p>
      <p className={styles.b4Live}>
        <a
          className={styles.liveLink}
          href="https://caidenscourage.com/portal"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore Focus Flame Academy. <span aria-hidden="true">↗</span>
          <span className={styles.srOnly}> (opens in a new tab)</span>
        </a>
      </p>
    </div>
  );
}
