import { clsx } from "clsx";
import type { StepArt } from "@/data/how-it-works";
import styles from "./how-it-works.module.css";

/** The picture on one stack layer: a few large words, so it reads at an angle. Decorative. */
export function HowItWorksArt({ art }: { art: StepArt }) {
  switch (art.kind) {
    case "call":
      return (
        <>
          <div className={styles.rowp}>
            {art.slots.map((slot, i) => (
              <span key={slot} className={clsx(styles.pill, i === art.selected && styles.sel)}>
                {i === art.selected ? `${slot} ✓` : slot}
              </span>
            ))}
          </div>
          {art.notes.map((note) => (
            <span key={note} className={clsx(styles.pill, styles.soft)}>
              {note}
            </span>
          ))}
        </>
      );
    case "plan":
      return (
        <>
          <div className={styles.bars}>
            {art.bars.map((bar) => (
              <div key={bar.label}>
                {bar.label}
                <b
                  className={clsx(bar.strong && styles.strong)}
                  style={{ width: `${bar.width}%`, marginLeft: `${bar.start}%` }}
                />
              </div>
            ))}
          </div>
          <div className={clsx(styles.rowp, styles.approve)}>
            <span className={clsx(styles.pill, styles.ok)}>{art.approve}</span>
          </div>
        </>
      );
    case "build":
      return (
        <>
          <div className={styles.ticks}>
            {art.done.map((item) => (
              <span key={item}>
                <i>✓</i>
                {item}
              </span>
            ))}
            <span className={styles.pending}>
              <i>…</i>
              {art.pending}
            </span>
          </div>
          <span className={clsx(styles.pill, styles.soft)}>{art.feedback}</span>
        </>
      );
    case "live":
      return (
        <>
          <div className={styles.rowp}>
            <span className={clsx(styles.pill, styles.ok)}>{art.status}</span>
          </div>
          <svg className={styles.chart} viewBox="0 0 200 60" preserveAspectRatio="none">
            <path d="M2 54 L30 50 L58 46 L86 38 L114 34 L142 22 L170 16 L198 6" />
          </svg>
          <span className={clsx(styles.pill, styles.soft)}>{art.feedback}</span>
        </>
      );
  }
}
