"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { hackathons, wins, firstPlaces, type Hackathon, type HackathonPhoto } from "@/data/achievements";
import { useUI } from "@/context/UIContext";
import PhotoViewer from "./PhotoViewer";
import { scrollToId } from "./SmoothScroll";
import Star from "./Star";
import { onLoaderDone } from "./Loader";
import SocialIcon from "./SocialIcon";
import styles from "./Hero.module.css";

type Icon = "spark" | "chart" | "mic" | "cart";
type Panel =
  | { kind: "label"; slug: string; title: string; sub: string; tint: string; icon: Icon }
  | { kind: "photo"; hackathon: Hackathon; photo: HackathonPhoto };

const winsWithAward = hackathons
  .map((h) => ({ hackathon: h, photo: h.photos?.find((p) => p.kind === "Award") }))
  .filter((x): x is { hackathon: Hackathon; photo: HackathonPhoto } => !!x.photo);

const LABELS: Omit<Extract<Panel, { kind: "label" }>, "kind" | "title">[] = [
  { slug: "edugen", sub: "AI question papers", tint: "#e4f5a6", icon: "spark" },
  { slug: "logiq", sub: "Big-data logging", tint: "#ffd7bd", icon: "chart" },
  { slug: "prepora", sub: "Voice mock interviews", tint: "#ddd3ff", icon: "mic" },
  { slug: "dashcart", sub: "Vendor-first commerce", tint: "#cfe8ff", icon: "cart" },
];

// Alternate frosted project panels with black-and-white award photos. Every panel is clickable.
const PANELS: Panel[] = LABELS.flatMap((l, i) => {
  const project = projects.find((p) => p.slug === l.slug);
  const out: Panel[] = project ? [{ kind: "label", ...l, title: project.title }] : [];
  const win = winsWithAward[i];
  if (win) out.push({ kind: "photo", ...win });
  return out;
});
const awardPhotos = winsWithAward.map((w) => w.photo);

function PanelIcon({ name }: { name: Icon }) {
  const common = { width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "spark") return <svg {...common}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></svg>;
  if (name === "chart") return <svg {...common}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>;
  if (name === "mic") return <svg {...common}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>;
  return <svg {...common}><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" /><circle cx="10" cy="20" r="1" /><circle cx="17" cy="20" r="1" /></svg>;
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);
  const { openProject, openResume } = useUI();
  const [viewing, setViewing] = useState<Hackathon | null>(null);

  useEffect(() => {
    let off = () => {};
    const ctx = gsap.context(() => {
      // Built paused so elements start hidden; plays as the intro loader lifts.
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, paused: true });
      tl.from(`.${styles.word}`, { yPercent: 115, duration: 1.3, stagger: 0.07 })
        .from(`.${styles.sub}, .${styles.ctas}`, { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, 0.35)
        .from(`.${styles.stage}`, { y: 80, opacity: 0, scale: 0.94, duration: 1.6, transformOrigin: "50% 100%" }, 0.3)
        .from(`.${styles.card}`, { y: 40, opacity: 0, duration: 1.2, stagger: 0.12 }, 0.7)
        .from(`.${styles.corner}, .${styles.badge}`, { opacity: 0, y: 16, duration: 1, stagger: 0.08 }, 0.9)
        .from(`.${styles.link}`, { strokeDashoffset: 1, duration: 1.6, ease: "power2.inOut" }, 0.9);
      off = onLoaderDone(() => tl.play());
    }, root);
    return () => {
      off();
      ctx.revert();
    };
  }, []);

  // Orbit: slow auto-spin, plus drag / swipe / horizontal trackpad scroll with momentum.
  // A drag never counts as a click, so panels only open on a real tap.
  useEffect(() => {
    const st = stage.current;
    const rg = ring.current;
    if (!st || !rg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0;
    let vel = 0;
    let dragging = false;
    let lastX = 0;
    let moved = 0;

    const down = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      lastX = e.clientX;
      vel = 0;
      st.classList.add(styles.grabbing);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      moved += Math.abs(dx);
      angle += dx * 0.35;
      vel = dx * 0.35;
    };
    const up = () => {
      dragging = false;
      st.classList.remove(styles.grabbing);
    };
    const guard = (e: MouseEvent) => {
      if (moved > 6) {
        e.stopPropagation();
        e.preventDefault();
      }
    };
    const wheel = (e: WheelEvent) => {
      // Only sideways scrolling spins the ring; vertical scrolling still scrolls the page.
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      vel -= e.deltaX * 0.025;
    };

    st.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    st.addEventListener("click", guard, true);
    st.addEventListener("wheel", wheel, { passive: false });

    const tick = (_t: number, dt: number) => {
      if (!dragging) {
        angle += vel;
        vel *= 0.94;
        if (!hovering.current && !reduce) angle -= dt * 0.0078; // one turn ≈ 46 s
      }
      rg.style.transform = `rotateX(-10deg) rotateZ(-7deg) rotateY(${angle}deg)`;
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      st.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      st.removeEventListener("click", guard, true);
      st.removeEventListener("wheel", wheel);
    };
  }, []);

  const headline = ["building", "what's", "next."];
  const coverProjects = projects.slice(0, 4);

  return (
    <section ref={root} className={styles.hero} id="top">
      <h1 className={styles.title} aria-label={`${site.firstName} ${site.lastName}, building what's next.`}>
        {headline.map((w) => (
          <span key={w} className={styles.mask} aria-hidden>
            <span className={styles.word}>{w}</span>
          </span>
        ))}
      </h1>
      <p className={styles.sub}>
        I&apos;m {site.firstName}, a full-stack and AI/ML developer from Mumbai. Next.js frontends, Python services, ML
        models and the pipelines between them, shipped end to end.
      </p>
      <div className={styles.ctas}>
        <button className="pill pill--dark" onClick={() => scrollToId("work")}>
          See my work
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
        {site.resume ? (
          <button className="pill pill--ghost" onClick={openResume}>
            <span className={styles.ctaDot}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
              <path d="M14 3v5h5M9 13h6M9 17h4" />
            </svg>
            </span>
            View resume
          </button>
        ) : (
          <a className="pill pill--ghost" href={`mailto:${site.email}`}>
            Say hello
          </a>
        )}
        <span className={styles.socialRow}>
          <a className={styles.social} href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <SocialIcon name="github" size={18} />
          </a>
          {site.linkedin && (
            <a className={styles.social} href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
              <SocialIcon name="linkedin" size={17} />
            </a>
          )}
        </span>
      </div>

      {/* Thin connector lines from the floating cards into the orbit. */}
      <svg className={styles.links} viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden>
        <path className={styles.link} pathLength={1} d="M240 478 C 232 560, 330 600, 548 606" />
        <path className={styles.link} pathLength={1} d="M1200 556 C 1206 630, 1110 650, 900 646" />
      </svg>

      <div className={`${styles.card} ${styles.cardLeft} glass`}>
        <span className={styles.cardIcon}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M4 10v4M8 6v12M12 9v6M16 4v16M20 10v4" />
          </svg>
        </span>
        <strong>
          Ideas into
          <br />
          shipped software.
        </strong>
        <span>Full-stack, AI/ML and data, end to end.</span>
      </div>

      <div className={`${styles.card} ${styles.cardRight} glass`}>
        <span className={styles.faces}>
          {awardPhotos.slice(0, 3).map((p) => (
            <span key={p.src} className={styles.face}>
              <Image src={p.src} alt="" fill sizes="40px" style={{ objectPosition: p.focus }} />
            </span>
          ))}
          <span className={`${styles.face} ${styles.faceMore}`}>+</span>
        </span>
        <strong>
          {wins} hackathon wins,
          <br />
          {firstPlaces} first places.
        </strong>
        <span>Built under 24-hour pressure.</span>
      </div>

      <div className={styles.badge} aria-hidden>
        <svg viewBox="0 0 100 100" className={styles.badgeText}>
          <defs>
            <path id="badge-circle" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
          </defs>
          <text>
            <textPath href="#badge-circle" textLength="236" lengthAdjust="spacing">
              HARSH TANDEL · BUILD · SHIP · REPEAT ·
            </textPath>
          </text>
        </svg>
        <Star size={22} className={styles.badgeStar} />
      </div>

      <div ref={stage} className={styles.stage}>
        <div className={styles.scene}>
          <div ref={ring} className={styles.ring}>
            {PANELS.map((p, i) => (
              <button
                key={i}
                className={`${styles.panel} ${p.kind === "photo" ? styles.photoPanel : ""}`}
                style={{ "--i": i, "--step": `${360 / PANELS.length}deg` } as React.CSSProperties}
                onClick={() => (p.kind === "photo" ? setViewing(p.hackathon) : openProject(p.slug))}
                onPointerEnter={(e) => e.pointerType === "mouse" && (hovering.current = true)}
                onPointerLeave={() => (hovering.current = false)}
                aria-label={p.kind === "photo" ? `View ${p.hackathon.name} photos` : `Open ${p.title}`}
              >
                {p.kind === "photo" ? (
                  <>
                    <Image src={p.photo.src} alt="" fill sizes="220px" className={styles.panelImg} style={{ objectPosition: p.photo.focus }} />
                    <span className={styles.panelTag}>{p.hackathon.name}</span>
                  </>
                ) : (
                  <>
                    <span className={styles.panelIcon} style={{ background: p.tint }}>
                      <PanelIcon name={p.icon} />
                    </span>
                    <span className={styles.panelText}>
                      <b>{p.title}</b>
                      <small>{p.sub}</small>
                    </span>
                  </>
                )}
              </button>
            ))}
          </div>
          {site.portrait && (
            <div className={styles.portrait}>
              <Image src={site.portrait} alt={`${site.firstName} ${site.lastName}`} fill priority sizes="(max-width: 760px) 80vw, 480px" className={styles.photo} />
            </div>
          )}
        </div>
      </div>

      <div className={`${styles.corner} ${styles.cornerLeft}`}>
        <span className={styles.rule} />
        <p>
          {projects.length} projects shipped,
          <br />
          end to end.
        </p>
        <span className={styles.faces}>
          {coverProjects.map((p) => (
            <span key={p.slug} className={`${styles.face} ${styles.initial}`} title={p.title}>
              {p.title[0]}
            </span>
          ))}
          <span className={`${styles.face} ${styles.faceMore}`}>+</span>
        </span>
      </div>

      <div className={`${styles.corner} ${styles.cornerRight}`}>
        <Star size={18} />
        <p>
          <span className={styles.rule} />
          Less talk.
          <br />
          More shipping.
        </p>
      </div>
      {viewing?.photos && <PhotoViewer title={viewing.name} photos={viewing.photos} onClose={() => setViewing(null)} />}
    </section>
  );
}
