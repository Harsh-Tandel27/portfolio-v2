"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hackathons, wins, firstPlaces, type Hackathon } from "@/data/achievements";
import PhotoViewer from "./PhotoViewer";
import styles from "./Hackathons.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hackathon wins as a horizontal strip: the section pins and vertical scrolling
 * slides the strip sideways. Every photo keeps its own shape, so nobody is cropped.
 */
export default function Hackathons() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [viewing, setViewing] = useState<{ h: Hackathon; i: number } | null>(null);

  useEffect(() => {
    const el = section.current!;
    const tr = track.current!;
    // Photos start black-and-white and turn colourful as they slide toward the
    // middle of the screen: fully coloured in the centre, grey again as they leave.
    const imgs = Array.from(tr.querySelectorAll<HTMLElement>(`.${styles.img}`));
    const colourise = () => {
      const vw = window.innerWidth;
      for (const img of imgs) {
        const r = img.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - vw / 2) / (vw / 2 + r.width / 2);
        const grey = Math.min(1, Math.max(0, (d - 0.12) / 0.55));
        img.style.filter = `grayscale(${grey.toFixed(3)}) contrast(1.06)`;
      }
    };

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, tr.scrollWidth - window.innerWidth);
      gsap.to(tr, {
        x: () => -distance(),
        ease: "none",
        onUpdate: colourise,
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
    }, el);
    colourise();
    window.addEventListener("resize", colourise);
    return () => {
      window.removeEventListener("resize", colourise);
      ctx.revert();
    };
  }, []);

  return (
    <section id="hackathons" ref={section} className={styles.section}>
      <div ref={track} className={styles.track}>
        <div className={styles.intro}>
          <span className="kicker">Hackathons</span>
          <h2 className="display">wins, with receipts.</h2>
          <div className={styles.stats}>
            <span>
              <b>{wins}</b>hackathon wins
            </span>
            <span>
              <b>{firstPlaces}</b>first places
            </span>
          </div>
          <p className={styles.cue}>
            Keep scrolling
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </p>
        </div>

        {hackathons.map((h, n) => {
          const cover = h.photos?.[0];
          return (
            <article key={h.name} className={styles.card}>
              {!cover && (
                <div className={`${styles.media} ${styles.placeholder}`} style={{ "--ar": 0.8 } as React.CSSProperties}>
                  <span className={styles.result}>{h.result}</span>
                  <span className={styles.num}>{String(n + 1).padStart(2, "0")}</span>
                  <span className={styles.phYear}>{h.year}</span>
                  <span className={styles.phNote}>No photo from this one, just the memory.</span>
                </div>
              )}
              {cover && (
                <button
                  className={styles.media}
                  onClick={() => setViewing({ h, i: 0 })}
                  aria-label={`View ${h.name} photos`}
                  style={{ "--ar": cover.w / cover.h } as React.CSSProperties}
                >
                  <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 760px) 80vw, 560px" className={styles.img} />
                  <span className={styles.result}>{h.result}</span>
                  <span className={styles.num}>{String(n + 1).padStart(2, "0")}</span>
                </button>
              )}
              <div className={styles.body}>
                <div className={styles.titleRow}>
                  <h3>{h.name}</h3>
                  <span className={styles.date}>{h.date}</span>
                </div>
                {h.host && <p>{h.host}</p>}
                {(h.team || h.note) && <p className={styles.note}>{[h.team && `Team ${h.team}`, h.note].filter(Boolean).join(" · ")}</p>}
                {h.photos && h.photos.length > 1 && (
                  <div className={styles.thumbs}>
                    {h.photos.map((ph, i) => (
                      <button key={ph.src} onClick={() => setViewing({ h, i })} aria-label={`View ${ph.alt}`}>
                        <Image src={ph.src} alt="" fill sizes="72px" style={{ objectPosition: ph.focus }} />
                        <span>{ph.kind}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
        <div className={styles.end} aria-hidden />
      </div>

      <span className={styles.progress} aria-hidden>
        <span ref={bar} />
      </span>
      {viewing?.h.photos && <PhotoViewer title={viewing.h.name} photos={viewing.h.photos} start={viewing.i} onClose={() => setViewing(null)} />}
    </section>
  );
}
