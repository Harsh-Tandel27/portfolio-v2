"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useUI } from "@/context/UIContext";
import Reel, { type ReelControl } from "./Reel";
import styles from "./Work.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Projects: the wheel from v1. The section pins while you scroll down, and the
 * scroll spins the wheel; it also tilts up from flat as the section arrives.
 */
export default function Work() {
  const { openProject, activeProject } = useUI();
  const section = useRef<HTMLElement>(null);
  const control = useRef<ReelControl>({ scroll: 0, tilt: -62, scale: 0.7 });
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = section.current!;
    const c = control.current;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true } })
        .fromTo(c, { tilt: -62, scale: 0.7 }, { tilt: -14, scale: 1, ease: "none" });

      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "+=220%",
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          c.scroll = self.progress * 300;
          if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
        },
      });

      gsap.from(`.${styles.head} > *`, {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 70%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={section} className={styles.work}>
      <div className={styles.head}>
        <span className="kicker">Selected work</span>
        <h2 className="display">things I&apos;ve shipped.</h2>
      </div>

      <Reel onOpen={openProject} paused={!!activeProject} control={control} />

      <div className={styles.foot}>
        <span className={styles.track}>
          <span ref={bar} className={styles.fill} />
        </span>
        <span className={styles.hint}>Scroll to spin · drag · tap a card</span>
      </div>
    </section>
  );
}
