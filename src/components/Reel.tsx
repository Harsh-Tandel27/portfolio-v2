"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { projects } from "@/data/projects";
import ProjectCover from "./ProjectCover";
import styles from "./Reel.module.css";

const MIN_CARDS = 24;

export type ReelControl = { scroll: number; tilt: number; scale: number };

/**
 * Spinning 3D ring of project cards. Rotation = slow auto-spin + optional
 * external spin (scroll) + drag / wheel with inertia. Sizes itself to its box.
 */
export default function Reel({
  onOpen,
  paused = false,
  control,
  wheel = false,
}: {
  onOpen: (slug: string) => void;
  paused?: boolean;
  /** Mutable values driven from outside (scroll position, entry tilt / scale). */
  control?: React.MutableRefObject<ReelControl>;
  /** Spin with the mouse wheel (used inside OS windows, where the page does not scroll). */
  wheel?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const cardEls = useRef<(HTMLButtonElement | null)[]>([]);
  const videoEls = useRef<(HTMLVideoElement | null)[]>([]);
  const [front, setFront] = useState(0);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const cards = useMemo(() => {
    const reps = Math.max(1, Math.ceil(MIN_CARDS / projects.length));
    return Array.from({ length: projects.length * reps }, (_, i) => ({
      project: projects[i % projects.length],
      variant: Math.floor(i / projects.length) + (i % 3),
    }));
  }, []);
  const count = cards.length;
  const step = 360 / count;

  useEffect(() => {
    const boxEl = box.current!;
    const ringEl = ring.current!;
    const sceneEl = scene.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { auto: 0, drag: 0, vel: 0 };
    const ctl = () => control?.current ?? { scroll: 0, tilt: -14, scale: 1 };

    const layout = () => {
      const w = boxEl.clientWidth || window.innerWidth;
      const h = boxEl.clientHeight || window.innerHeight;
      // Fit the ring's diameter to the box.
      const byWidth = (w * 0.86 * Math.PI) / (count * 1.32);
      const byHeight = h * 0.24;
      const cardW = Math.max(56, Math.min(124, byWidth, byHeight));
      const radius = (count * cardW * 1.32) / (2 * Math.PI);
      sceneEl.style.setProperty("--card-w", `${cardW}px`);
      sceneEl.style.setProperty("--radius", `${radius}px`);
      cardEls.current.forEach((c, i) => {
        if (c) c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
      });
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(boxEl);

    let dragging = false;
    let lastX = 0;
    let moved = 0;
    const down = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      lastX = e.clientX;
      sceneEl.classList.add(styles.grabbing);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      moved += Math.abs(dx);
      state.vel = dx * 0.18;
      state.drag += dx * 0.25;
    };
    const up = () => {
      dragging = false;
      sceneEl.classList.remove(styles.grabbing);
    };
    const clickGuard = (e: MouseEvent) => {
      if (moved > 6) {
        e.stopPropagation();
        e.preventDefault();
      }
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      state.vel -= (e.deltaY + e.deltaX) * 0.012;
    };
    sceneEl.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    sceneEl.addEventListener("click", clickGuard, true);
    if (wheel) boxEl.addEventListener("wheel", onWheel, { passive: false });

    let frame = 0;
    let lastFront = -1;
    const tick = (_t: number, dt: number) => {
      const c = ctl();
      if (!pausedRef.current && !dragging && !reduce) state.auto -= dt * 0.006;
      if (!dragging) {
        state.drag += state.vel;
        state.vel *= 0.94;
      }
      const rot = state.auto - c.scroll + state.drag;
      ringEl.style.transform = `translateZ(calc(var(--radius) * -0.4)) rotateX(${c.tilt}deg) scale(${c.scale}) rotateY(${rot}deg)`;

      const norm = ((-rot % 360) + 360) % 360;
      const idx = Math.round(norm / step) % count;
      if (idx !== lastFront) {
        lastFront = idx;
        setFront(idx);
      }

      if (++frame % 12 === 0) {
        videoEls.current.forEach((v, i) => {
          if (!v) return;
          const diff = 180 - Math.abs(((((i * step + rot) % 360) + 540) % 360) - 180);
          const visible = diff < 70 && !pausedRef.current;
          if (visible && v.paused) v.play().catch(() => {});
          else if (!visible && !v.paused) v.pause();
        });
      }
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      sceneEl.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      sceneEl.removeEventListener("click", clickGuard, true);
      boxEl.removeEventListener("wheel", onWheel);
    };
  }, [count, step, control, wheel]);

  const current = cards[front]?.project ?? projects[0];
  const projIndex = projects.indexOf(current);

  return (
    <div ref={box} className={styles.box}>
      <div className={styles.center} aria-live="polite">
        <span className={styles.counter}>
          {String(projIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <span key={current.slug} className={styles.centerTitle}>
          {current.title}
        </span>
        <span className={styles.centerTag}>{current.tagline}</span>
        {current.status ? (
          <span className={styles.badge}>{current.status}</span>
        ) : (
          current.role === "Contributor" && <span className={styles.badge}>Collaboration</span>
        )}
      </div>

      <div ref={scene} className={styles.scene}>
        <div ref={ring} className={styles.ring}>
          {cards.map(({ project, variant }, i) => (
            <button
              key={i}
              ref={(el) => {
                cardEls.current[i] = el;
              }}
              className={`${styles.card} ${i === front ? styles.isFront : ""}`}
              onClick={() => onOpen(project.slug)}
              aria-label={`Open ${project.title}`}
              tabIndex={i < projects.length ? 0 : -1}
            >
              <span className={styles.face}>
                {project.video ? (
                  <video
                    ref={(el) => {
                      videoEls.current[i] = el;
                    }}
                    src={project.video}
                    poster={project.poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    className={styles.video}
                  />
                ) : (
                  <ProjectCover project={project} variant={variant} compact />
                )}
              </span>
              <span className={styles.back} aria-hidden>
                <span>{project.title}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
