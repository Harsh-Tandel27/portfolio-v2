"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { site } from "@/data/site";
import Star from "./Star";
import styles from "./Loader.module.css";

declare global {
  interface Window {
    __loaderDone?: boolean;
  }
}

const WORDS = ["ideas", "code", "shipped."];
const MIN_MS = 1800;

/** Run `cb` once the intro curtain starts lifting (or right away if it already has). */
export function onLoaderDone(cb: () => void) {
  if (window.__loaderDone) {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener("loader:done", handler, { once: true });
  return () => window.removeEventListener("loader:done", handler);
}

/**
 * Ink curtain shown on first paint. A counter runs to 100 while fonts and
 * images load, a word cycles under the spinning star, then the curtain lifts
 * and the hero plays its own intro underneath.
 */
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const html = document.documentElement;
    html.classList.add("is-loading");
    window.__lenis?.stop();
    window.scrollTo(0, 0);

    const finish = () => {
      html.classList.remove("is-loading");
      window.__lenis?.start();
      setGone(true);
    };
    const announce = () => {
      window.__loaderDone = true;
      window.dispatchEvent(new Event("loader:done"));
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      announce();
      const t = gsap.to(el, { opacity: 0, duration: 0.4, delay: 0.2, onComplete: finish });
      return () => {
        t.kill();
        html.classList.remove("is-loading");
      };
    }

    // Progress eases toward a target: 80 while the page loads, 100 once it has.
    const progress = { value: 0, target: 80 };
    const start = performance.now();
    let loaded = document.readyState === "complete";
    const onLoad = () => (loaded = true);
    window.addEventListener("load", onLoad);
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    let fontsDone = false;
    fontsReady.then(() => (fontsDone = true));

    let outro: gsap.core.Timeline | null = null;
    const ctx = gsap.context(() => {
      // Intro: chrome and star fade in, words cycle on a loop until the outro.
      gsap.from(`.${styles.top}, .${styles.foot}`, { opacity: 0, y: 10, duration: 0.8, ease: "expo.out", stagger: 0.06 });
      gsap.from(`.${styles.star}`, { scale: 0, rotate: -180, duration: 1.2, ease: "expo.out" });
      gsap.to(`.${styles.star}`, { rotate: "+=360", duration: 6, ease: "none", repeat: -1 });

      const words = gsap.utils.toArray<HTMLElement>(`.${styles.word}`);
      // CSS parks words below the mask before hydration; reset that px offset so only yPercent drives them.
      gsap.set(words, { y: 0, yPercent: 135 });
      const cycle = gsap.timeline({ repeat: -1 });
      words.forEach((w) => {
        cycle
          .to(w, { yPercent: 0, duration: 0.6, ease: "expo.out" })
          .to(w, { yPercent: -135, duration: 0.5, ease: "expo.in" }, "+=0.35")
          .set(w, { yPercent: 135 });
      });

      const tick = () => {
        const elapsed = performance.now() - start;
        if (loaded && fontsDone && elapsed > MIN_MS * 0.6) progress.target = 100;
        // Never reach 100 before the minimum time, so the loader reads as a beat, not a flicker.
        const cap = Math.min(progress.target, 100 * Math.min(1, elapsed / MIN_MS) + 8);
        progress.value += (cap - progress.value) * 0.08;
        if (cap === 100 && progress.value > 99.5) progress.value = 100;
        const v = Math.floor(progress.value);
        if (count.current) count.current.textContent = String(v).padStart(3, "0");
        if (bar.current) bar.current.style.transform = `scaleX(${progress.value / 100})`;
        if (progress.value === 100 && !outro) runOutro();
      };
      gsap.ticker.add(tick);

      const runOutro = () => {
        gsap.ticker.remove(tick);
        cycle.pause();
        outro = gsap
          .timeline({ onComplete: finish })
          .to(words, { yPercent: -135, duration: 0.45, ease: "expo.in" })
          .to(`.${styles.star}`, { rotate: "+=270", scale: 1.6, duration: 0.7, ease: "expo.inOut" }, 0)
          .to(`.${styles.top}, .${styles.foot}, .${styles.star}, .${styles.track}`, { opacity: 0, duration: 0.35 }, 0.45)
          .add(announce, 0.75)
          // Lift past the viewport plus the lip's height so no ink is left on screen.
          .to(el, { y: () => -window.innerHeight * 1.24, duration: 1.1, ease: "expo.inOut" }, 0.55)
          .to(`.${styles.edge}`, { scaleY: 1, duration: 1.1, ease: "expo.inOut" }, 0.55);
      };

      // Safety net: never hold the page for more than 6 s.
      gsap.delayedCall(6, () => {
        loaded = true;
        fontsDone = true;
      });
    }, el);

    // No setGone here: React's dev double-mount runs this cleanup and the loader must survive it.
    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
      html.classList.remove("is-loading");
      window.__lenis?.start();
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={root} className={styles.loader} role="status" aria-live="polite" aria-label="Loading">
      <div className={styles.top}>
        <span className={styles.meta}>
          {site.firstName} {site.lastName}
        </span>
        <span className={styles.meta}>Portfolio · ©{new Date().getFullYear()}</span>
      </div>

      <div className={styles.center}>
        <Star size={30} className={styles.star} />
        <span className={styles.line}>
          <span className={styles.lead}>building</span>
          <span className={styles.mask}>
            {WORDS.map((w) => (
              <span key={w} className={styles.word}>
                {w}
              </span>
            ))}
          </span>
        </span>
      </div>

      <div className={styles.foot}>
        <span className={styles.meta}>{site.role}</span>
        <span className={styles.count}>
          <span ref={count}>000</span>
          <small>%</small>
        </span>
      </div>
      <span className={styles.track}>
        <span ref={bar} className={styles.bar} />
      </span>
      {/* Curved trailing edge that stretches as the curtain lifts. */}
      <span className={styles.edge} aria-hidden />
    </div>
  );
}
