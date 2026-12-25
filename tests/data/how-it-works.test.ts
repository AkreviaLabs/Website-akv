import { HOW_IT_WORKS } from "@/data/how-it-works";
import { findBannedPhrases } from "@/lib/content-guard";
import { allStrings } from "../helpers";

test("copy is verbatim", () => {
  expect(HOW_IT_WORKS.heading).toBe("What happens after you book a call.");
  expect(HOW_IT_WORKS.lead).toBe("Four steps. You see the plan before we start building.");
  expect(HOW_IT_WORKS.ctaNote).toBe("Step one is free, with no obligation.");
  expect(HOW_IT_WORKS.steps.map((s) => [s.tag, s.title, s.body, s.get, s.extra])).toEqual([
    ["01 · Call", "A free 30-minute call", "You tell us how the business runs and what's slowing it down. We ask questions and listen.", "Free · 30 min", undefined],
    ["02 · Plan", "A written plan and timeline", "What we'd build, in what order, and roughly when.", "Scope and timeline", "You see it before we build"],
    ["03 · Build", "Demos while we build", "You try working software as it comes together and tell us what to change.", "Software you can try", undefined],
    ["04 · Live", "Launch and support", "We go live with you, then stay on to fix and improve things.", "Live, with support", undefined],
  ]);
});
test("art", () => expect(HOW_IT_WORKS.steps.map((s) => s.art)).toEqual([
  { kind: "call", slots: ["10:30", "11:00", "11:30"], selected: 1, notes: ["WhatsApp orders", "Excel at night"] },
  { kind: "plan", bars: [{ label: "Design", start: 0, width: 38 }, { label: "Build", start: 28, width: 66, strong: true }, { label: "Launch", start: 84, width: 16 }], approve: "Approve ✓" },
  { kind: "build", done: ["Order form", "Dispatch screen"], pending: "WhatsApp updates", feedback: '"Add the address?"' },
  { kind: "live", status: "● Live", feedback: '"Fixed today ✓"' },
]));
test("passes the content guard", () => expect(allStrings(HOW_IT_WORKS).flatMap(findBannedPhrases)).toEqual([]));
