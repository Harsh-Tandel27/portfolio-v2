"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { site } from "@/data/site";
import { useUI } from "@/context/UIContext";
import styles from "./ResumeModal.module.css";

/** In-page resume window: a scrollable preview of the PDF with download / open actions. */
export default function ResumeModal() {
  const { resumeOpen, closeResume } = useUI();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  // Keep it mounted through the closing animation.
  useEffect(() => {
    if (resumeOpen) {
      setMounted(true);
      requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
      const t = setTimeout(() => setMounted(false), 350);
      return () => clearTimeout(t);
    }
  }, [resumeOpen]);

  useEffect(() => {
    if (!resumeOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeResume();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [resumeOpen, closeResume]);

  if (!mounted || !site.resume) return null;

  return (
    <div className={`${styles.overlay} ${visible ? styles.open : ""}`} onClick={closeResume} role="dialog" aria-modal="true" aria-label="Resume">
      <div className={styles.window} onClick={(e) => e.stopPropagation()}>
        <div className={styles.bar}>
          <span className={styles.title}>
            <span className={styles.dot} />
            Resume
            <small>
              {site.firstName} {site.lastName}
            </small>
          </span>
          <div className={styles.actions}>
            <a className={styles.action} href={site.resume} download="Harsh_Tandel_Resume.pdf">
              Download PDF
            </a>
            <a className={`${styles.action} ${styles.ghost}`} href={site.resume} target="_blank" rel="noopener noreferrer">
              Open ↗
            </a>
            <button className={styles.close} onClick={closeResume} aria-label="Close resume">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>
        <div className={styles.body} data-lenis-prevent>
          <div className={styles.paper}>
            <Image
              src="/resume-preview-v2.jpg"
              alt={`${site.firstName} ${site.lastName} resume`}
              width={1870}
              height={2420}
              sizes="(max-width: 800px) 94vw, 720px"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
