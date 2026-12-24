"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import styles from "./case-study-lightbox.module.css";
import { responsiveImgProps } from "@/data/caiden-responsive";

export type CaseStudyLightboxItem = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  captionMeta?: string;
  width: number;
  height: number;
};

type LightboxContextValue = {
  register: (item: CaseStudyLightboxItem) => void;
  unregister: (id: string) => void;
  open: (id: string, trigger: HTMLElement | null) => void;
};

export const CaseStudyLightboxContext = createContext<LightboxContextValue | null>(
  null,
);
const LightboxContext = CaseStudyLightboxContext;

function ExpandIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M9.5 2.5H13.5V6.5M6.5 13.5H2.5V9.5M13.5 2.5L9 7M2.5 13.5L7 9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function CaseStudyLightboxProvider({ children }: { children: ReactNode }) {
  const itemsRef = useRef<CaseStudyLightboxItem[]>([]);
  const [items, setItems] = useState<CaseStudyLightboxItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const triggerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const titleId = useId();

  const syncItems = useCallback(() => {
    setItems([...itemsRef.current]);
  }, []);

  const register = useCallback(
    (item: CaseStudyLightboxItem) => {
      itemsRef.current = [
        ...itemsRef.current.filter((entry) => entry.id !== item.id),
        item,
      ];
      syncItems();
    },
    [syncItems],
  );

  const unregister = useCallback(
    (id: string) => {
      itemsRef.current = itemsRef.current.filter((entry) => entry.id !== id);
      syncItems();
    },
    [syncItems],
  );

  const close = useCallback(() => {
    setActiveId((current) => {
      if (current == null) {
        return current;
      }
      return null;
    });
    setZoom(1);
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    triggerRef.current?.focus();
  }, []);

  const open = useCallback((id: string, trigger: HTMLElement | null) => {
    triggerRef.current = trigger;
    setZoom(1);
    setActiveId(id);
  }, []);

  const activeIndex = items.findIndex((item) => item.id === activeId);
  const activeItem = activeIndex >= 0 ? items[activeIndex] : null;

  const goTo = useCallback(
    (nextIndex: number) => {
      if (!items.length) {
        return;
      }
      const wrapped = (nextIndex + items.length) % items.length;
      setZoom(1);
      setActiveId(items[wrapped].id);
      viewportRef.current?.scrollTo({ top: 0, left: 0 });
    },
    [items],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (activeItem) {
      if (!dialog.open) {
        dialog.showModal();
      }
      closeButtonRef.current?.focus();
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }

    if (dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  useEffect(() => {
    if (!activeItem) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(activeIndex + 1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(activeIndex - 1);
        return;
      }
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        setZoom((value) => clamp(Number((value + 0.25).toFixed(2)), 1, 3));
        return;
      }
      if (event.key === "-" || event.key === "_") {
        event.preventDefault();
        setZoom((value) => clamp(Number((value - 0.25).toFixed(2)), 1, 3));
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = [
          ...dialogRef.current.querySelectorAll<HTMLElement>(
            "button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
          ),
        ];
        if (!focusable.length) {
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, activeItem, close, goTo]);

  const fittedWidth = useMemo(() => {
    if (!activeItem || typeof window === "undefined") {
      return activeItem?.width ?? 0;
    }
    const viewportWidth = Math.max(window.innerWidth - 48, 240);
    return Math.min(activeItem.width, viewportWidth);
  }, [activeItem]);

  const displayWidth = activeItem ? Math.round(fittedWidth * zoom) : 0;

  const value = useMemo(
    () => ({ register, unregister, open }),
    [register, unregister, open],
  );

  return (
    <LightboxContext.Provider value={value}>
      {children}
      {mounted
        ? createPortal(
            <dialog
              ref={dialogRef}
              className={styles.dialog}
              aria-labelledby={titleId}
              onClose={close}
              onClick={(event) => {
                if (event.target === dialogRef.current) {
                  close();
                }
              }}
            >
              {activeItem ? (
                <div className={styles.shell}>
                  <div className={styles.toolbar}>
                    <div className={styles.toolbarGroup}>
                      <button
                        type="button"
                        className={styles.toolButton}
                        onClick={() => goTo(activeIndex - 1)}
                        disabled={items.length < 2}
                      >
                        Previous
                      </button>
                      <button
                        type="button"
                        className={styles.toolButton}
                        onClick={() => goTo(activeIndex + 1)}
                        disabled={items.length < 2}
                      >
                        Next
                      </button>
                    </div>
                    <div className={styles.toolbarGroup}>
                      <button
                        type="button"
                        className={styles.toolButton}
                        onClick={() =>
                          setZoom((value) =>
                            clamp(Number((value - 0.25).toFixed(2)), 1, 3),
                          )
                        }
                        disabled={zoom <= 1}
                        aria-label="Zoom out"
                      >
                        Zoom out
                      </button>
                      <button
                        type="button"
                        className={styles.toolButton}
                        onClick={() =>
                          setZoom((value) =>
                            clamp(Number((value + 0.25).toFixed(2)), 1, 3),
                          )
                        }
                        disabled={zoom >= 3}
                        aria-label="Zoom in"
                      >
                        Zoom in
                      </button>
                      <button
                        ref={closeButtonRef}
                        type="button"
                        className={styles.closeButton}
                        onClick={close}
                      >
                        Close
                      </button>
                    </div>
                  </div>
                  <div ref={viewportRef} className={styles.viewport}>
                    <div className={styles.stage}>
                      <img
                        className={styles.fullImage}
                        src={activeItem.src}
                        alt={activeItem.alt}
                        width={activeItem.width}
                        height={activeItem.height}
                        style={{
                          width: `${displayWidth}px`,
                          height: "auto",
                          maxWidth: "none",
                        }}
                      />
                    </div>
                  </div>
                  <p id={titleId} className={styles.caption}>
                    {activeItem.captionMeta ? (
                      <span className={styles.captionMeta}>
                        {activeItem.captionMeta}
                      </span>
                    ) : null}
                    {activeItem.caption ?? activeItem.alt}
                  </p>
                </div>
              ) : null}
            </dialog>,
            document.body,
          )
        : null}
    </LightboxContext.Provider>
  );
}

type CaseStudyExpandableFigureProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  captionMeta?: string;
  caption?: string;
  className?: string;
  captionClassName?: string;
  preview?: "full" | "upper-half" | "tall" | "phone";
  previewAspect?: string;
  loading?: "eager" | "lazy";
  lightboxSrc?: string;
  lightboxWidth?: number;
  lightboxHeight?: number;
};

export function CaseStudyExpandableFigure({
  src,
  alt,
  width,
  height,
  captionMeta,
  caption,
  className = "",
  captionClassName = "case-visual-caption",
  preview = "full",
  previewAspect,
  loading = "lazy",
  lightboxSrc,
  lightboxWidth,
  lightboxHeight,
}: CaseStudyExpandableFigureProps) {
  const lightbox = useContext(LightboxContext);
  const id = useId();
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!lightbox) {
      return;
    }
    lightbox.register({
      id,
      src: lightboxSrc ?? src,
      alt,
      caption,
      captionMeta,
      width: lightboxWidth ?? width,
      height: lightboxHeight ?? height,
    });
    return () => lightbox.unregister(id);
  }, [
    alt,
    caption,
    captionMeta,
    height,
    id,
    lightbox,
    lightboxHeight,
    lightboxSrc,
    lightboxWidth,
    src,
    width,
  ]);

  const mediaClass =
    preview === "upper-half"
      ? styles.previewUpper
      : preview === "tall"
        ? styles.previewTall
        : preview === "phone"
          ? styles.phonePanel
          : styles.media;
  const previewMedia = responsiveImgProps(
    src,
    "(max-width: 768px) 100vw, min(1120px, 92vw)",
  );

  return (
    <figure className={`case-montage-artifact-figure ${className}`.trim()}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.trigger}
        onClick={() => lightbox?.open(id, buttonRef.current)}
      >
        <span
          className={mediaClass}
          style={
            preview === "upper-half" && previewAspect
              ? { ["--preview-aspect" as string]: previewAspect }
              : undefined
          }
        >
          {preview === "phone" ? (
            <span className={styles.phoneFrame}>
              <img
                {...previewMedia}
                alt={alt}
                width={width}
                height={height}
                loading={loading}
                decoding="async"
              />
            </span>
          ) : (
            <img
              {...previewMedia}
              alt={alt}
              width={width}
              height={height}
              loading={loading}
              decoding="async"
            />
          )}
        </span>
        <span className={styles.expandIcon}>
          <ExpandIcon />
        </span>
        <span className={styles.srOnly}>View full image</span>
      </button>
      {caption || captionMeta ? (
        <figcaption className={captionClassName}>
          {captionMeta ? (
            <span className="case-visual-caption-meta">{captionMeta}</span>
          ) : null}
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
