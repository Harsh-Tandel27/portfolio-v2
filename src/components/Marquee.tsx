import { marquee } from "@/data/site";
import Star from "./Star";
import styles from "./Marquee.module.css";

export default function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className={styles.marquee} aria-hidden>
      <div className={styles.track}>
        {row.map((w, i) => (
          <span key={i} className={styles.item}>
            {w}
            <Star size={12} />
          </span>
        ))}
      </div>
    </div>
  );
}
