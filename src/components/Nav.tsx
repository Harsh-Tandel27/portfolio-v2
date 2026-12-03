"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { useUI } from "@/context/UIContext";
import { scrollToId } from "./SmoothScroll";
import Star from "./Star";
import styles from "./Nav.module.css";

const SECTIONS = [
  ["top", "Home"],
  ["work", "Work"],
  ["about", "About"],
  ["hackathons", "Wins"],
  ["contact", "Contact"],
] as const;
type Id = (typeof SECTIONS)[number][0];

/**
 * Top scroll-progress bar plus a floating "island" navbar. The island shows
 * every section and slides a pill under the one you are reading. Past the
 * hero it shrinks to the current section; hover or tap opens it again.
 */
export default function Nav() {
  const { openResume } = useUI();
  const [active, setActive] = useState<Id>("top");
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const progress = useRef<HTMLSpanElement>(null);
  const percent = useRef<HTMLSpanElement>(null);
  const linkEls = useRef<Partial<Record<Id, HTMLButtonElement | null>>>({});
  const pill = useRef<HTMLSpanElement>(null);

  // Progress bar + active section, read once per frame while scrolling.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${p})`;
      if (percent.current) {
        // The % label rides the fill's leading edge; near the start it sits just outside the fill.
        percent.current.textContent = `${Math.round(p * 100)}%`;
        percent.current.style.left = `${p * 100}%`;
        percent.current.classList.toggle(styles.outside, p < 0.06);
      }
      setCompact(window.scrollY > window.innerHeight * 0.6);

      const probe = window.innerHeight * 0.4;
      let current: Id = "top";
      for (const [id] of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const expanded = !compact || open;

  // Slide the highlight pill under the active link.
  useEffect(() => {
    const el = linkEls.current[active];
    const p = pill.current;
    if (!el || !p) return;
    const place = () => {
      p.style.width = `${el.offsetWidth}px`;
      p.style.transform = `translateX(${el.offsetLeft}px)`;
    };
    place();
    const t = setTimeout(place, 420); // after the island finishes resizing
    return () => clearTimeout(t);
  }, [active, expanded]);

  const go = (id: Id) => {
    setOpen(false);
    if (id === "top") {
      if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.6 });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    } else scrollToId(id);
  };

  const activeLabel = SECTIONS.find(([id]) => id === active)?.[1] ?? "Home";

  return (
    <>
      {/* Ruler-style progress: minor tick every 1%, major every 10%; fill grows as you scroll. */}
      <div className={styles.progress} aria-hidden>
        <span className={styles.ticks} />
        <span ref={progress} className={styles.fill} />
        <span ref={percent} className={styles.percent}>
          0%
        </span>
      </div>

      <nav
        className={`${styles.island} ${expanded ? styles.expanded : styles.compact}`}
        aria-label="Sections"
        onMouseEnter={() => compact && setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <button className={styles.mark} onClick={() => (compact && !open ? setOpen(true) : go("top"))} aria-label={compact && !open ? "Open navigation" : `${site.firstName} ${site.lastName}, back to top`}>
          <Star size={13} />
          <span className={styles.current}>{compact && !open ? activeLabel : `${site.firstName}`}</span>
        </button>

        <div className={styles.links} aria-hidden={!expanded}>
          <span ref={pill} className={styles.pill} aria-hidden />
          {SECTIONS.map(([id, label]) => (
            <button
              key={id}
              ref={(el) => {
                linkEls.current[id] = el;
              }}
              className={active === id ? styles.on : undefined}
              onClick={() => go(id)}
              tabIndex={expanded ? 0 : -1}
              aria-current={active === id ? "true" : undefined}
            >
              {label}
            </button>
          ))}
        </div>

        {site.resume && (
          <button className={styles.resume} onClick={openResume} tabIndex={expanded ? 0 : -1}>
            Resume
          </button>
        )}
        <a className={styles.cta} href={`mailto:${site.email}`} tabIndex={expanded ? 0 : -1}>
          Let&apos;s talk
        </a>
      </nav>
    </>
  );
}
