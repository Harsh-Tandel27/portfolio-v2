"use client";

import Image from "next/image";
import { site, skills } from "@/data/site";
import { timeline } from "@/data/achievements";
import { useReveal } from "./Reveal";
import { useUI } from "@/context/UIContext";
import styles from "./About.module.css";

export default function About() {
  const root = useReveal<HTMLElement>();
  const { openResume } = useUI();
  return (
    <section id="about" ref={root} className={styles.about}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.copy} data-reveal>
            <span className="kicker">About</span>
            <h2 className="display">a little about me.</h2>
            <p className={styles.lead}>{site.intro}</p>
            <p className={styles.small}>
              Based in {site.location}. {site.available ? "Open to internships, freelance builds and hackathon teams." : ""}
            </p>
            {site.resume && (
              <button className={`pill pill--dark ${styles.resume}`} onClick={openResume}>
                View resume
              </button>
            )}
          </div>
          {site.avatar && (
            <div className={`${styles.photoCard} glass`} data-reveal>
              <span className={styles.photo}>
                <Image src={site.avatar} alt={`${site.firstName} ${site.lastName}`} fill sizes="260px" />
              </span>
              <span className={styles.photoMeta}>
                <b>
                  {site.firstName} {site.lastName}
                </b>
                <small>{site.role}</small>
              </span>
            </div>
          )}
        </div>

        <div className={styles.skills}>
          {skills.map((g) => (
            <div key={g.group} className={`${styles.skill} glass`} data-reveal>
              <span className={styles.group}>{g.group}</span>
              <ul>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.timeline}>
          <span className="kicker" data-reveal>
            Journey
          </span>
          <ol>
            {timeline.map((t) => (
              <li key={t.title} data-reveal>
                <span className={styles.when}>{t.when}</span>
                <div>
                  <h3>{t.title}</h3>
                  <p className={styles.place}>{t.place}</p>
                  <p>{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
