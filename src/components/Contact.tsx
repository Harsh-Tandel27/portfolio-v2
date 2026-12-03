"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { useReveal } from "./Reveal";
import { useUI } from "@/context/UIContext";
import Star from "./Star";
import SocialIcon from "./SocialIcon";
import styles from "./Contact.module.css";

export default function Contact() {
  const root = useReveal<HTMLElement>();
  const { openResume } = useUI();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" ref={root} className={styles.contact}>
      <div className="container">
        <div className={styles.inner} data-reveal>
          <Star size={28} />
          <h2 className={styles.big}>
            let&apos;s build
            <br />
            something.
          </h2>
          <p>Internships, freelance builds or a hackathon team. My inbox is open.</p>
          <div className={styles.actions}>
            <a className="pill pill--dark" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <button className="pill pill--ghost" onClick={copy}>
              {copied ? "Copied" : "Copy email"}
            </button>
            {site.resume && (
              <button className="pill pill--ghost" onClick={openResume}>
                View resume
              </button>
            )}
          </div>
          <div className={styles.profiles}>
            <a className={styles.profile} href={site.github} target="_blank" rel="noopener noreferrer">
              <span className={styles.profileIcon}>
                <SocialIcon name="github" size={20} />
              </span>
              <span>
                <b>GitHub</b>
                <small>@{site.githubHandle}</small>
              </span>
              <span className={styles.profileArrow} aria-hidden>
                ↗
              </span>
            </a>
            {site.linkedin && (
              <a className={styles.profile} href={site.linkedin} target="_blank" rel="noopener noreferrer">
                <span className={styles.profileIcon}>
                  <SocialIcon name="linkedin" size={19} />
                </span>
                <span>
                  <b>LinkedIn</b>
                  <small>{site.firstName} {site.lastName}</small>
                </span>
                <span className={styles.profileArrow} aria-hidden>
                  ↗
                </span>
              </a>
            )}
          </div>
          <div className={styles.socials}>
            {site.resume && (
              <a href={site.resume} download="Harsh_Tandel_Resume.pdf">
                Download resume ↓
              </a>
            )}
            <span>{site.location}</span>
          </div>
        </div>
      </div>
      <footer className={styles.footer}>
        <div className="container">
          <span>
            © {new Date().getFullYear()} {site.firstName} {site.lastName}
          </span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button>
        </div>
      </footer>
    </section>
  );
}
