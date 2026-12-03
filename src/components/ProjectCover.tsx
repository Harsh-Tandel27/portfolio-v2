import type { Project } from "@/data/projects";
import styles from "./ProjectCover.module.css";

/**
 * Generated artwork shown for a project until a real video / poster exists.
 * Pure CSS, so nothing here pretends to be a screenshot of the product.
 */
export default function ProjectCover({
  project,
  variant = 0,
  compact = false,
}: {
  project: Project;
  variant?: number;
  compact?: boolean;
}) {
  const v = variant % 4;
  const style = { "--h": project.hue } as React.CSSProperties;
  const initials = project.title
    .split(/[\s-]+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 3);

  if (project.image) {
    // Real screenshot: blurred copy fills the frame, the full shot sits on top uncropped.
    return (
      <div className={`${styles.cover} ${styles.shot} ${compact ? styles.compact : ""}`} style={style}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.shotBg} src={project.image} alt="" aria-hidden />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.shotImg} src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
        <div className={styles.meta}>
          <span className={styles.cat}>{project.category}</span>
          <span className={styles.year}>{project.year}</span>
        </div>
        <div className={styles.title}>{project.title}</div>
      </div>
    );
  }

  return (
    <div className={`${styles.cover} ${styles[`v${v}`]} ${compact ? styles.compact : ""}`} style={style}>
      <div className={styles.art} aria-hidden>
        {v === 0 && <span className={styles.giant}>{initials}</span>}
        {v === 1 && (
          <>
            <span className={styles.ring} />
            <span className={styles.ring2} />
          </>
        )}
        {v === 2 && <span className={styles.grid} />}
        {v === 3 && <span className={styles.stripes} />}
      </div>
      <div className={styles.meta}>
        <span className={styles.cat}>{project.category}</span>
        <span className={styles.year}>{project.year}</span>
      </div>
      <div className={styles.title}>{project.title}</div>
    </div>
  );
}
