"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
/** Anything with a src can be shown; `label` overrides the default caption. */
export type ViewerPhoto = { src: string; alt: string; kind?: string; label?: string };
import styles from "./PhotoViewer.module.css";

/**
 * Full-screen photo viewer. Rendered into <body> so it sits above OS mode.
 * Esc closes; arrow keys and the side buttons step through the set.
 */
export default function PhotoViewer({
  title,
  photos,
  start = 0,
  onClose,
}: {
  title: string;
  photos: ViewerPhoto[];
  start?: number;
  onClose: () => void;
}) {
  const [i, setI] = useState(start);
  const n = photos.length;
  const step = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        // Keep OS mode's own Esc handler from also closing the window behind.
        e.stopImmediatePropagation();
        onClose();
      } else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey, true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = prev;
    };
  }, [onClose, step]);

  const p = photos[i];
  return createPortal(
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={`${title} photos`} data-lenis-prevent onClick={onClose}>
      <figure className={styles.figure} onClick={(e) => e.stopPropagation()}>
        <div className={styles.frame}>
          <Image key={p.src} src={p.src} alt={p.alt} fill sizes="92vw" className={styles.img} priority />
        </div>
        <figcaption className={styles.caption}>
          <strong>{title}</strong>
          <span>
            {p.label ?? (p.kind === "Award" ? "Award photo" : "Certificate")}
            {n > 1 && ` · ${i + 1} / ${n}`}
          </span>
        </figcaption>
      </figure>
      {n > 1 && (
        <>
          <button className={`${styles.nav} ${styles.prev}`} onClick={(e) => (e.stopPropagation(), step(-1))} aria-label="Previous photo">
            ‹
          </button>
          <button className={`${styles.nav} ${styles.next}`} onClick={(e) => (e.stopPropagation(), step(1))} aria-label="Next photo">
            ›
          </button>
        </>
      )}
      <button className={styles.close} onClick={onClose} aria-label="Close photos">
        ✕
      </button>
    </div>,
    document.body
  );
}
