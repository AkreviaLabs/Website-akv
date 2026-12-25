"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import type { HeroPreview as Preview } from "@/data/hero-examples";
import { TIMING } from "./hero-stage-state";
import styles from "./hero-stage.module.css";

/** Counts 0 → `to` (ease-out cubic) each time `solved` turns true. Renders the final value otherwise. */
function CountUp({ to, solved, animate }: { to: number; solved: boolean; animate: boolean }) {
  const [n, setN] = useState(to);
  const [prevSolved, setPrevSolved] = useState(solved);
  const wasSolved = useRef(solved);

  // Start from 0 on the render where the card becomes solved, so the final value never flashes first.
  if (solved !== prevSolved) {
    setPrevSolved(solved);
    if (solved && animate) setN(0);
  }

  useEffect(() => {
    const was = wasSolved.current;
    wasSolved.current = solved;
    if (!solved || was || !animate) return;
    let raf = 0;
    let t0: number | null = null;
    const tick = (t: number) => {
      if (t0 === null) t0 = t;
      const k = Math.min(1, (t - t0) / TIMING.countMs);
      setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [solved, animate, to]);

  // A card that is not solved (flipped, or interrupted mid-count) always shows the final number.
  return <b>{animate && solved ? n : to}</b>;
}

export function HeroPreview({ preview, solved, animate }: { preview: Preview; solved: boolean; animate: boolean }) {
  switch (preview.kind) {
    case "chat":
      return (
        <span className={styles.bub}>
          <span className={styles.dk}>{preview.text}</span>
          <span className={styles.mb}>{preview.textPhone}</span> <span className={styles.tk}>✓✓</span>
        </span>
      );
    case "slots":
      return (
        <>
          {preview.slots.map((slot, i) =>
            i === preview.selected ? (
              <span key={slot} className={styles.ts} data-on="">
                {slot} ✓
              </span>
            ) : (
              <span key={slot} className={styles.ts}>
                {slot}
              </span>
            ),
          )}
        </>
      );
    case "browser":
      return (
        <>
          <span className={clsx(styles.brw, styles.dk)}>
            <i className={styles.brwDot} />
            <i className={styles.brwDot} />
            <i className={styles.brwDot} />
            &nbsp;{preview.url}
          </span>
          <span className={styles.pill}>
            <CountUp to={preview.count} solved={solved} animate={animate} />{" "}
            <span className={styles.dk}>{preview.label}</span>
            <span className={styles.mb}>{preview.labelPhone}</span>
          </span>
        </>
      );
    case "progress":
      return (
        <>
          <span className={styles.muted}>{preview.label}</span>
          <span className={styles.bar}>
            <b />
          </span>
          <span className={styles.ok}>{preview.done}</span>
        </>
      );
    case "spark":
      return (
        <>
          <svg className={styles.sp} viewBox="0 0 64 20" aria-hidden="true">
            <path d="M2 18 L12 16 L22 15 L31 11 L40 12 L49 7 L56 5 L62 2" />
          </svg>
          <span>
            <CountUp to={preview.count} solved={solved} animate={animate} />
            <span className={styles.dk}> {preview.label}</span>
            <span className={styles.mb}> {preview.labelPhone}</span>
          </span>
        </>
      );
    case "reply":
      return (
        <>
          <span className={clsx(styles.bub, styles.dk)}>{preview.question}</span>
          <span className={styles.ok}>
            <span className={styles.dk}>{preview.done}</span>
            <span className={styles.mb}>{preview.donePhone}</span>
          </span>
        </>
      );
  }
}
