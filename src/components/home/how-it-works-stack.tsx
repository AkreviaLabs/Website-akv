"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import type { HowStep } from "@/data/how-it-works";
import { HowItWorksArt } from "./how-it-works-art";
import styles from "./how-it-works.module.css";

/** How long each step stays active while the section plays through once. */
export const STEP_MS = 6000;
/** Longest frame counted, so a background tab coming back does not skip steps. */
const MAX_FRAME_MS = 64;

type Mode = "idle" | "playing" | "done" | "manual";

function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      if (mql.addEventListener) mql.addEventListener("change", onChange);
      else mql.addListener?.(onChange);
      return () => {
        if (mql.removeEventListener) mql.removeEventListener("change", onChange);
        else mql.removeListener?.(onChange);
      };
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function HowItWorksStack({ steps, children }: { steps: readonly HowStep[]; children?: ReactNode }) {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<Mode>("idle");
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const hoverable = useMediaQuery("(hover: hover)");

  const panelRef = useRef<HTMLDivElement>(null);
  const progRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const played = useRef(false);
  const paused = useRef(false);

  // First play: once, when the panel is at least half in view. Reduced motion never plays.
  useEffect(() => {
    if (reduced || played.current) return;
    const el = panelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (played.current) return;
        if (!entries.some((e) => e.isIntersecting && e.intersectionRatio >= 0.49)) return;
        played.current = true;
        io.disconnect();
        setMode("playing");
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  // The play-through: one frame loop, the active line fills over STEP_MS, then the next step.
  useEffect(() => {
    if (mode !== "playing" || reduced) return;
    const count = steps.length;
    let step = 0;
    let elapsed = 0;
    let last = Date.now();
    let frame = 0;
    const setWidth = (i: number, k: number) => {
      const el = progRefs.current[i];
      if (el) el.style.width = `${k * 100}%`;
    };
    const tick = () => {
      const now = Date.now();
      const dt = Math.min(now - last, MAX_FRAME_MS);
      last = now;
      if (!paused.current) {
        elapsed += dt;
        const k = Math.min(1, elapsed / STEP_MS);
        setWidth(step, k);
        if (k >= 1) {
          if (step === count - 1) {
            setMode("done");
            return;
          }
          setWidth(step, 0);
          step += 1;
          elapsed = 0;
          setActive(step);
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [mode, reduced, steps.length]);

  const choose = (i: number) => {
    played.current = true;
    progRefs.current.forEach((el) => {
      if (el) el.style.width = "0%";
    });
    setMode("manual");
    setActive(i);
  };

  return (
    <div
      ref={panelRef}
      className={styles.panel}
      data-panel=""
      data-mode={mode}
    >
      <div className={styles.scene} aria-hidden="true">
        <div className={styles.iso}>
          {steps.map((s, i) => (
            <div
              key={s.tag}
              className={styles.layer}
              data-state={i === active ? "on" : i < active ? "below" : "above"}
              style={{ "--i": i } as CSSProperties}
            >
              <span className={styles.tag}>{s.tag}</span>
              <div className={styles.art}>
                <HowItWorksArt art={s.art} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        {/* Pause only on a real mouse move over the list: mouseenter also fires when the page
            scrolls under a still cursor, which would pause before anyone sees the play. */}
        <ol
          className={styles.list}
          onPointerMove={(e) => {
            if (hoverable && e.pointerType === "mouse") paused.current = true;
          }}
          onPointerLeave={() => {
            paused.current = false;
          }}
        >
          {steps.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.tag} className={styles.item} data-active={on ? "true" : undefined}>
                <button
                  type="button"
                  className={styles.step}
                  aria-current={on ? "step" : undefined}
                  onClick={() => choose(i)}
                >
                  <span className={styles.n} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className={styles.title}>{s.title}</span>{" "}
                    <span className={styles.body}>{s.body}</span>{" "}
                    <span className={styles.get}>
                      <span className={styles.getLabel}>You get</span> {s.get}
                    </span>
                    {s.extra && (
                      <>
                        {" "}
                        <span className={styles.gate}>{s.extra}</span>
                      </>
                    )}
                  </span>
                </button>
                <span
                  ref={(el) => {
                    progRefs.current[i] = el;
                  }}
                  className={styles.prog}
                  aria-hidden="true"
                />
              </li>
            );
          })}
        </ol>
        {children}
      </div>
    </div>
  );
}
