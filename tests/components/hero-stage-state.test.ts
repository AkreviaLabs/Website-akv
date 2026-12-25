import { phaseOf, solvedState, stageReducer, wirePath, TIMING } from "@/components/home/hero-stage-state";

const s0 = solvedState(6);

test("solvedState", () => expect(s0).toEqual({ faces: Array(6).fill("solved"), step: 3, tab: "after", peek: null }));

test("before", () =>
  expect(stageReducer({ ...s0, peek: 2 }, { type: "before" })).toEqual({
    faces: Array(6).fill("problem"),
    step: 1,
    tab: "before",
    peek: null,
  }));

test("startAfter keeps faces, moves to step 2 and clears peek", () => {
  const b = stageReducer({ ...s0, peek: 1 }, { type: "before" });
  expect(stageReducer({ ...b, peek: 3 }, { type: "startAfter" })).toEqual({
    faces: Array(6).fill("problem"),
    step: 2,
    tab: "after",
    peek: null,
  });
});

test("face and finish", () => {
  const b = stageReducer(s0, { type: "before" });
  const f = stageReducer(b, { type: "face", index: 2, face: "diag" });
  expect(f.faces[2]).toBe("diag");
  expect(f.faces[1]).toBe("problem");
  expect(stageReducer(f, { type: "finish" }).step).toBe(3);
});

test("jump 1, 2 and 3", () => {
  expect(stageReducer(s0, { type: "jump", step: 1 })).toEqual({ faces: Array(6).fill("problem"), step: 1, tab: "before", peek: null });
  expect(stageReducer(s0, { type: "jump", step: 2 })).toMatchObject({ faces: Array(6).fill("diag"), step: 2, tab: "after" });
  expect(stageReducer({ ...s0, peek: 4 }, { type: "jump", step: 3 })).toEqual(s0);
});

test("peek sets and clears", () => {
  expect(stageReducer(s0, { type: "peek", index: 3 }).peek).toBe(3);
  expect(stageReducer({ ...s0, peek: 3 }, { type: "peek", index: null }).peek).toBeNull();
});

test("no peek while diagnosing", () => {
  const d = stageReducer(s0, { type: "face", index: 0, face: "diag" });
  expect(stageReducer(d, { type: "peek", index: 0 }).peek).toBeNull();
});

test("phaseOf", () => {
  expect(phaseOf(["solved", "diag", "problem"])).toBe("diag");
  expect(phaseOf(["solved", "solved"])).toBe("solved");
  expect(phaseOf(["solved", "problem"])).toBe("problem");
});

test("wirePath left and right", () => {
  expect(wirePath({ x: 0, y: 0, w: 100, h: 40 }, { w: 248, h: 140 })).toBe("M100 20 C112 20 112 70 124 70");
  expect(wirePath({ x: 148, y: 100, w: 100, h: 40 }, { w: 248, h: 140 })).toBe("M148 120 C136 120 136 70 124 70");
});

test("timing values", () => expect(TIMING).toEqual({ beforeMs: 2000, staggerMs: 420, solveMs: 850, countMs: 700 }));
