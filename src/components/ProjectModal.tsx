"use client";

import { useEffect, useRef, useState } from "react";
import { useUI } from "@/context/UIContext";
import { projects, type Project } from "@/data/projects";
import ProjectCover from "./ProjectCover";
import PhotoViewer from "./PhotoViewer";
import styles from "./ProjectModal.module.css";

export default function ProjectModal() {
  const { activeProject, closeProject, openProject } = useUI();
  const [shown, setShown] = useState<Project | null>(null);
  const [visible, setVisible] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const [viewing, setViewing] = useState<number | null>(null);

  // Keep content mounted during the close animation.
  useEffect(() => {
    setViewing(null);
    if (activeProject) {
      setShown(activeProject);
      requestAnimationFrame(() => setVisible(true));
      panel.current?.scrollTo({ top: 0 });
    } else {
      setVisible(false);
      const t = setTimeout(() => setShown(null), 500);
      return () => clearTimeout(t);
    }
  }, [activeProject]);

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('[aria-label$=" photos"][role="dialog"]')) return; // the photo viewer handles keys
      if (e.key === "Escape") closeProject();
      const i = projects.findIndex((p) => p.slug === activeProject.slug);
      if (e.key === "ArrowRight") openProject(projects[(i + 1) % projects.length].slug);
      if (e.key === "ArrowLeft") openProject(projects[(i - 1 + projects.length) % projects.length].slug);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProject, closeProject, openProject]);

  if (!shown) return null;
  const p = shown;
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <div
      className={`${styles.overlay} ${visible ? styles.open : ""}`}
      onClick={closeProject}
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
    >
      <div ref={panel} className={styles.panel} onClick={(e) => e.stopPropagation()} data-lenis-prevent>
        <button className={styles.close} onClick={closeProject} aria-label="Close project">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className={styles.media}>
          {p.video ? (
            <video key={p.video} src={p.video} poster={p.poster} controls autoPlay muted loop playsInline className={styles.video} />
          ) : p.gallery?.length ? (
            <Slideshow key={p.slug} images={p.gallery} title={p.title} onOpen={setViewing} />
          ) : (
            <>
              <ProjectCover project={p} variant={i} />
              <span className={styles.soon}>Demo video coming soon</span>
            </>
          )}
        </div>

        <div className={styles.body}>
          <div className={styles.top}>
            <span className="eyebrow">
              {String(i + 1).padStart(2, "0")} · {p.category} · {p.year}
            </span>
            <span className={styles.badges}>
              {p.status && <span className={styles.status}>{p.status}</span>}
              <span className={p.role === "Owner" ? styles.roleOwner : styles.roleContrib}>
                {p.role === "Owner" ? "Lead developer" : "Contributor"}
              </span>
            </span>
          </div>
          <h3 className={styles.title}>{p.title}</h3>
          <p className={styles.tagline}>{p.tagline}</p>
          {p.team && <p className={styles.team}>Team: {p.team}</p>}

          <div className={styles.cols}>
            <p className={styles.desc}>{p.description}</p>
            <ul className={styles.highlights}>
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          {p.gallery && p.gallery.length > 0 && (
            <div className={styles.gallery}>
              <span className={styles.galleryLabel}>Screenshots</span>
              <div className={styles.strip} data-lenis-prevent>
                {p.gallery.map((src, n) => (
                  <button key={src} onClick={() => setViewing(n)} aria-label={`View ${p.title} screenshot ${n + 1}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`${p.title} screenshot ${n + 1}`} loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <ul className={styles.stack}>
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <div className={styles.actions}>
            {p.repo ? (
            <a className="btn" href={p.repo} target="_blank" rel="noreferrer">
              <span className="btn__icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.3 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
                </svg>
              </span>
              View source
            </a>
            ) : (
              <span className={styles.private}>Source is private · demo on request</span>
            )}
            {p.live && (
              <a className="btn btn--ghost" href={p.live} target="_blank" rel="noreferrer">
                Live site ↗
              </a>
            )}
            <button className={styles.next} onClick={() => openProject(next.slug)}>
              Next: {next.title} →
            </button>
          </div>
        </div>
      </div>
      {viewing !== null && p.gallery && (
        <PhotoViewer
          title={p.title}
          photos={p.gallery.map((src, n) => ({ src, alt: `${p.title} screenshot ${n + 1}`, label: "Screenshot" }))}
          start={viewing}
          onClose={() => setViewing(null)}
        />
      )}
    </div>
  );
}

/**
 * Screenshot slideshow for projects without a demo video.
 * Arrows, swipe, ← / → keys and dots all work; it auto-advances every 3.5 s
 * but pauses while hovered and for 8 s after you use any control.
 */
function Slideshow({ images, title, onOpen }: { images: string[]; title: string; onOpen: (n: number) => void }) {
  const [n, setN] = useState(0);
  const [hover, setHover] = useState(false);
  const [lastTouch, setLastTouch] = useState(0);
  const count = images.length;
  const swipe = useRef<{ x: number; moved: boolean } | null>(null);

  const go = (to: number) => {
    setN(((to % count) + count) % count);
    setLastTouch(Date.now());
  };

  // Auto-advance, unless hovered or recently used.
  useEffect(() => {
    if (count < 2 || hover) return;
    const t = setInterval(() => {
      if (Date.now() - lastTouch > 8000) setN((v) => (v + 1) % count);
    }, 3500);
    return () => clearInterval(t);
  }, [count, hover, lastTouch]);

  // ← / → step the slides (and not the project) while the full-screen viewer is closed.
  useEffect(() => {
    if (count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (document.querySelector('[aria-label$=" photos"][role="dialog"]')) return;
      e.stopImmediatePropagation();
      setN((v) => (((v + (e.key === "ArrowRight" ? 1 : -1)) % count) + count) % count);
      setLastTouch(Date.now());
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [count]);

  const onDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, moved: false };
  };
  const onUp = (e: React.PointerEvent) => {
    const s = swipe.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 40) {
      s.moved = true;
      go(n + (dx < 0 ? 1 : -1));
    }
  };

  return (
    <div
      className={styles.slides}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onPointerDown={onDown}
      onPointerUp={onUp}
    >
      {images.map((src, k) => (
        <button
          key={src}
          className={`${styles.slide} ${k === n ? styles.slideOn : ""}`}
          onClick={() => {
            if (swipe.current?.moved) return; // a swipe is not a tap
            onOpen(k);
          }}
          aria-label={`View ${title} screenshot ${k + 1} full screen`}
          tabIndex={k === n ? 0 : -1}
          draggable={false}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.slideBg} src={src} alt="" aria-hidden draggable={false} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.slideImg} src={src} alt={`${title} screenshot ${k + 1}`} draggable={false} />
        </button>
      ))}
      {count > 1 && (
        <>
          <button className={`${styles.arrow} ${styles.arrowPrev}`} onClick={() => go(n - 1)} aria-label="Previous screenshot">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button className={`${styles.arrow} ${styles.arrowNext}`} onClick={() => go(n + 1)} aria-label="Next screenshot">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
          <span className={styles.counter}>
            {n + 1} / {count}
          </span>
          <div className={styles.dots}>
            {images.map((src, k) => (
              <button key={src} className={k === n ? styles.dotOn : undefined} onClick={() => go(k)} aria-label={`Show screenshot ${k + 1}`} aria-current={k === n ? "true" : undefined}>
                <span />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
