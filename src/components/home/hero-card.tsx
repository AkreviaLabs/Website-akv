"use client";

import type { Ref } from "react";
import { clsx } from "clsx";
import { Check } from "lucide-react";
import type { HeroExample } from "@/data/hero-examples";
import { ICONS } from "./icons";
import { HeroPreview } from "./hero-preview";
import type { Face } from "./hero-stage-state";
import styles from "./hero-stage.module.css";

interface HeroCardProps {
  example: HeroExample;
  index: number;
  face: Face;
  peek: boolean;
  hoverable: boolean;
  animate: boolean;
  onPeek: (index: number | null) => void;
  ref?: Ref<HTMLButtonElement>;
}

/** The face the visitor currently sees: a peeked card shows its other side. */
function shownFace(face: Face, peek: boolean): Face {
  if (!peek) return face;
  if (face === "solved") return "problem";
  if (face === "problem") return "solved";
  return face;
}

export function HeroCard({ example, index, face, peek, hoverable, animate, onPeek, ref }: HeroCardProps) {
  const Icon = ICONS[example.icon];
  const shown = shownFace(face, peek);
  const peeked = peek;
  const hidden = (side: Face) => (shown === side ? undefined : true);

  return (
    <button
      ref={ref}
      type="button"
      className={styles.slot}
      data-face={face}
      data-peek={peek ? "true" : undefined}
      aria-pressed={peeked}
      aria-label={`${example.customer} example. Problem: ${example.problem.detail}. Solved: ${example.solvedTitle}.`}
      onClick={(e) => {
        // With a mouse, hover already flips the card; only keyboard activation (detail 0) toggles.
        if (hoverable && e.detail > 0) return;
        onPeek(peek ? null : index);
      }}
      onBlur={() => {
        if (peek) onPeek(null);
      }}
      onMouseEnter={hoverable ? () => onPeek(index) : undefined}
      onMouseLeave={hoverable ? () => onPeek(null) : undefined}
    >
      <span className={clsx(styles.face, styles.bf)} data-side="problem" aria-hidden={hidden("problem")}>
        <span className={styles.head}>
          <span className={styles.who}>
            {example.customer}
            <span className={styles.flag}>Problem</span>
          </span>
          <span className={styles.ttl}>{example.problem.title}</span>
        </span>
        <span className={styles.dsc}>{example.problem.detail}</span>
      </span>

      <span className={clsx(styles.face, styles.dg)} data-side="diag" aria-hidden={hidden("diag")}>
        <span className={styles.chip}>
          <span className={styles.chipIcon}>
            <Icon aria-hidden="true" />
          </span>
          <small>Needs</small>
          {example.need}
        </span>
      </span>

      <span className={clsx(styles.face, styles.af)} data-side="solved" aria-hidden={hidden("solved")}>
        <span className={styles.head}>
          <span className={styles.who}>
            <span className={styles.tagp}>
              <Icon aria-hidden="true" />
              {example.type}
            </span>
            <span className={styles.done}>
              <Check aria-hidden="true" />
              Solved
            </span>
          </span>
          <span className={styles.ttl}>{example.solvedTitle}</span>
        </span>
        <span className={styles.vz}>
          <HeroPreview preview={example.preview} solved={face === "solved"} animate={animate} />
        </span>
      </span>
    </button>
  );
}
