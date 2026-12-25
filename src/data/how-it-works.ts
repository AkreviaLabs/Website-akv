export type StepArt =
  | { kind: "call"; slots: string[]; selected: number; notes: string[] }
  | { kind: "plan"; bars: { label: string; start: number; width: number; strong?: boolean }[]; approve: string }
  | { kind: "build"; done: string[]; pending: string; feedback: string }
  | { kind: "live"; status: string; feedback: string };

export interface HowStep {
  tag: string;
  title: string;
  body: string;
  get: string;
  extra?: string;
  art: StepArt;
}

export const HOW_IT_WORKS: {
  heading: string;
  lead: string;
  ctaNote: string;
  steps: readonly HowStep[];
} = {
  heading: "What happens after you book a call.",
  lead: "Four steps. You see the plan before we start building.",
  ctaNote: "Step one is free, with no obligation.",
  steps: [
    {
      tag: "01 · Call",
      title: "A free 30-minute call",
      body: "You tell us how the business runs and what's slowing it down. We ask questions and listen.",
      get: "Free · 30 min",
      art: { kind: "call", slots: ["10:30", "11:00", "11:30"], selected: 1, notes: ["WhatsApp orders", "Excel at night"] },
    },
    {
      tag: "02 · Plan",
      title: "A written plan and timeline",
      body: "What we'd build, in what order, and roughly when.",
      get: "Scope and timeline",
      extra: "You see it before we build",
      art: {
        kind: "plan",
        bars: [
          { label: "Design", start: 0, width: 38 },
          { label: "Build", start: 28, width: 66, strong: true },
          { label: "Launch", start: 84, width: 16 },
        ],
        approve: "Approve ✓",
      },
    },
    {
      tag: "03 · Build",
      title: "Demos while we build",
      body: "You try working software as it comes together and tell us what to change.",
      get: "Software you can try",
      art: { kind: "build", done: ["Order form", "Dispatch screen"], pending: "WhatsApp updates", feedback: '"Add the address?"' },
    },
    {
      tag: "04 · Live",
      title: "Launch and support",
      body: "We go live with you, then stay on to fix and improve things.",
      get: "Live, with support",
      art: { kind: "live", status: "● Live", feedback: '"Fixed today ✓"' },
    },
  ],
};
