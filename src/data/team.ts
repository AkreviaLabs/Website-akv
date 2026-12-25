// The people clients work with. Never show a count (CLAUDE.md §2).

export interface Person {
  slug: string;
  name: string;
  role: string;
  linkedin: string;
  photo?: string;
}

export const TEAM: readonly Person[] = [
  {
    slug: "prateek-kumar",
    name: "Prateek Kumar",
    role: "Systems, Backend and Applied AI Engineer",
    linkedin: "TODO: confirm",
  },
  { slug: "kumar-gautam", name: "Kumar Gautam", role: "Full-stack Developer", linkedin: "TODO: confirm" },
  { slug: "rishab-raj", name: "Rishab Raj", role: "Full-stack AI Engineer", linkedin: "TODO: confirm" },
  { slug: "kshitiz-singh", name: "Kshitiz Singh", role: "DevOps", linkedin: "TODO: confirm" },
];

/** Slug of the person shown in the homepage closing band. */
export const CLOSING_FACE: string = "TODO: confirm";
