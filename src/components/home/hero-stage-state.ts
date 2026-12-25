export type Face = "problem" | "diag" | "solved";
export type Step = 1 | 2 | 3;

export interface StageState {
  faces: Face[];
  step: Step;
  tab: "before" | "after";
  peek: number | null;
}

export type StageAction =
  | { type: "before" }
  | { type: "startAfter" }
  | { type: "face"; index: number; face: Face }
  | { type: "finish" }
  | { type: "jump"; step: Step }
  | { type: "peek"; index: number | null };

export const TIMING = { beforeMs: 2000, staggerMs: 420, solveMs: 850, countMs: 700 } as const;

const STEP_FACE: Record<Step, Face> = { 1: "problem", 2: "diag", 3: "solved" };

export const solvedState = (n: number): StageState => ({
  faces: Array<Face>(n).fill("solved"),
  step: 3,
  tab: "after",
  peek: null,
});

export function stageReducer(s: StageState, a: StageAction): StageState {
  switch (a.type) {
    case "before":
      return { faces: s.faces.map(() => "problem"), step: 1, tab: "before", peek: null };
    case "startAfter":
      return { ...s, step: 2, tab: "after", peek: null };
    case "face": {
      const faces = s.faces.slice();
      faces[a.index] = a.face;
      // A card that starts diagnosing must not stay flipped.
      const peek = a.face === "diag" && s.peek === a.index ? null : s.peek;
      return { ...s, faces, peek };
    }
    case "finish":
      return { ...s, step: 3 };
    case "jump":
      return {
        faces: s.faces.map(() => STEP_FACE[a.step]),
        step: a.step,
        tab: a.step === 1 ? "before" : "after",
        peek: null,
      };
    case "peek":
      if (a.index !== null && s.faces[a.index] === "diag") return s;
      return { ...s, peek: a.index };
  }
}

export function phaseOf(faces: Face[]): Face {
  if (faces.includes("diag")) return "diag";
  if (faces.every((f) => f === "solved")) return "solved";
  return "problem";
}

export function wirePath(
  card: { x: number; y: number; w: number; h: number },
  box: { w: number; h: number },
): string {
  const cx = box.w / 2;
  const cy = box.h / 2;
  const ex = card.x < cx ? card.x + card.w : card.x;
  const ey = card.y + card.h / 2;
  const mx = (ex + cx) / 2;
  return `M${ex} ${ey} C${mx} ${ey} ${mx} ${cy} ${cx} ${cy}`;
}
