"use client";

import { useCallback, useEffect, useReducer, useRef, useSyncExternalStore } from "react";
import { clsx } from "clsx";
import { HERO_EXAMPLES } from "@/data/hero-examples";
import { HeroCard } from "./hero-card";
import { phaseOf, solvedState, stageReducer, wirePath, TIMING, type Step } from "./hero-stage-state";
import styles from "./hero-stage.module.css";

const STEPS: readonly string[] = ["You tell us the problem", "We work out what it needs", "We build it"];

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

export function HeroStage() {
  const count = HERO_EXAMPLES.length;
  const [state, dispatch] = useReducer(stageReducer, count, solvedState);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const hoverable = useMediaQuery("(hover: hover)");

  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const played = useRef(false);

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  }, []);

  /** startAfter, then each card diagnoses and solves in turn; finish after the last solve. */
  const runAfter = useCallback(() => {
    dispatch({ type: "startAfter" });
    for (let i = 0; i < count; i++) {
      later(() => dispatch({ type: "face", index: i, face: "diag" }), i * TIMING.staggerMs);
      later(() => {
        dispatch({ type: "face", index: i, face: "solved" });
        if (i === count - 1) dispatch({ type: "finish" });
      }, i * TIMING.staggerMs + TIMING.solveMs);
    }
  }, [count, later]);

  const play = useCallback(() => {
    clearTimers();
    dispatch({ type: "before" });
    later(runAfter, TIMING.beforeMs);
  }, [clearTimers, later, runAfter]);

  // First play: once, when the stage is at least half in view. Reduced motion stays solved.
  useEffect(() => {
    if (reduced || played.current) return;
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (played.current) return;
        if (!entries.some((e) => e.isIntersecting && e.intersectionRatio >= 0.49)) return;
        played.current = true;
        io.disconnect();
        play();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, play]);

  // Leaving the page mid-sequence clears every pending timer.
  useEffect(() => clearTimers, [clearTimers]);

  // Connector lines from each card's inner edge to the hub, re-measured on resize.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const draw = () => {
      const box = { w: grid.offsetWidth, h: grid.offsetHeight };
      svgRef.current?.setAttribute("viewBox", `0 0 ${box.w} ${box.h}`);
      cardRefs.current.forEach((card, i) => {
        const path = pathRefs.current[i];
        if (!card || !path) return;
        path.setAttribute(
          "d",
          wirePath({ x: card.offsetLeft, y: card.offsetTop, w: card.offsetWidth, h: card.offsetHeight }, box),
        );
      });
    };
    draw();
    stageRef.current?.setAttribute("data-wired", "");
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(draw);
    ro.observe(grid);
    return () => ro.disconnect();
  }, []);

  /** Every visitor action cancels the running sequence and the first play. */
  const takeOver = () => {
    played.current = true;
    clearTimers();
  };

  const onBefore = () => {
    takeOver();
    dispatch({ type: "before" });
  };

  const onAfter = () => {
    if (state.faces.every((f) => f === "solved")) return;
    takeOver();
    // Reduced motion: switch states instantly, no timed sequence.
    if (reduced) dispatch({ type: "jump", step: 3 });
    else runAfter();
  };

  const onJump = (step: Step) => {
    takeOver();
    dispatch({ type: "jump", step });
  };

  const onPeek = useCallback((index: number | null) => dispatch({ type: "peek", index }), []);

  return (
    <div
      ref={stageRef}
      className={styles.stage}
      data-phase={phaseOf(state.faces)}
      data-peeking={state.peek !== null ? "true" : undefined}
    >
      <div className={styles.top}>
        <span className={styles.t}>
          <span className={styles.lbl}>Illustrative examples</span>
          <span className={styles.lblM}>Examples</span>
          <span className={clsx(styles.hint, styles.hintHover)}>Hover a card to compare</span>
          <span className={clsx(styles.hint, styles.hintTap)}>Tap a card</span>
        </span>
        <div className={styles.seg} role="group" aria-label="Before or after">
          <button type="button" className={styles.b} aria-pressed={state.tab === "before"} onClick={onBefore}>
            <span className={styles.d} aria-hidden="true" />
            Before
          </button>
          <button type="button" className={styles.a} aria-pressed={state.tab === "after"} onClick={onAfter}>
            <span className={styles.d} aria-hidden="true" />
            After
          </button>
        </div>
      </div>

      <div ref={gridRef} className={styles.slots}>
        {HERO_EXAMPLES.map((example, i) => (
          <HeroCard
            key={example.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            example={example}
            index={i}
            face={state.faces[i]}
            peek={state.peek === i}
            hoverable={hoverable}
            animate={!reduced}
            onPeek={onPeek}
          />
        ))}
        <svg ref={svgRef} className={styles.wires} data-wires="" aria-hidden="true">
          {HERO_EXAMPLES.map((example, i) => (
            <path
              key={example.id}
              ref={(el) => {
                pathRefs.current[i] = el;
              }}
            />
          ))}
        </svg>
        <div className={styles.hub} aria-hidden="true">
          A
        </div>
      </div>

      <div className={styles.rail} data-step={state.step} role="group" aria-label="How we work">
        <div className={styles.track} aria-hidden="true">
          <b />
        </div>
        {STEPS.map((label, i) => {
          const k = (i + 1) as Step;
          const on = k === state.step;
          return (
            <button
              key={label}
              type="button"
              className={styles.step}
              data-state={on ? "on" : k < state.step ? "past" : undefined}
              aria-current={on ? "step" : undefined}
              onClick={() => onJump(k)}
            >
              <span className={styles.n} aria-hidden="true">
                {k}
              </span>
              <span className={styles.sl}>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default HeroStage;
