// Real, anonymised past work. Clients cannot be named (CLAUDE.md §6).
// Anything the founders haven't confirmed carries the placeholder marker (see content-guard).
// No images until real, redacted screenshots exist.

import type { ServiceSlug } from "@/data/services";

export interface Project {
  slug: string;
  title: string;
  /** Type of work, e.g. "Custom software". */
  kind: string;
  businessType: string;
  problem: string;
  built: string;
  timeline: string;
  outcome: string;
  services: ServiceSlug[];
  /** Short label for compact cards. */
  shortTitle?: string;
  /** The "before" line for compact cards. */
  was?: string;
  image?: { src: string; alt: string; frame?: "laptop" | "phone" };
  featured?: boolean;
}

export const PROJECTS: readonly Project[] = [
  {
    slug: "group-company-crm",
    title: "One CRM for a group of 10+ companies",
    shortTitle: "CRM for a group of 10+ companies",
    was: "TODO: confirm each company kept its own customer records",
    kind: "Custom software",
    businessType: "A group of 10+ companies",
    problem:
      "TODO: confirm (each company kept its own customer records and sales pipeline, so nobody could see the whole group in one place)",
    built:
      "A central CRM with shared customer records, sales pipelines and reporting across every company in the group.",
    timeline: "TODO: confirm",
    outcome: "TODO: confirm",
    services: ["custom-software"],
    featured: true,
  },
  {
    slug: "field-ops-crm",
    title: "A CRM for field technicians that works without signal",
    shortTitle: "Field app that works offline",
    was: "TODO: confirm job updates typed up later from memory",
    kind: "Mobile app",
    businessType: "TODO: confirm (a service business with technicians working on site)",
    problem:
      "TODO: confirm (technicians often had no signal on site, so visit logs and job updates were lost or typed up later)",
    built:
      "A mobile CRM for field technicians. Visit logs, job updates and photos are saved on the phone and sync on their own once the signal returns.",
    timeline: "TODO: confirm",
    outcome: "TODO: confirm",
    services: ["mobile-apps", "custom-software"],
    featured: true,
  },
  {
    slug: "inventory-sync",
    title: "Stock counts that match across warehouses and shop counters",
    shortTitle: "Stock sync across warehouses",
    was: "TODO: confirm stock counts that kept drifting apart",
    kind: "Custom software",
    businessType: "TODO: confirm (a business selling from several warehouses and billing counters)",
    problem: "TODO: confirm (stock counts in the warehouses and at the billing counters kept drifting apart)",
    built:
      "A service that keeps inventory counts the same across warehouses and point-of-sale counters, updating almost as soon as a sale happens.",
    timeline: "TODO: confirm",
    outcome: "TODO: confirm",
    services: ["custom-software"],
    featured: true,
  },
  {
    slug: "internal-ops-dashboard",
    title: "One dispatch screen in place of a stack of spreadsheets",
    kind: "Custom software",
    businessType: "TODO: confirm",
    problem: "TODO: confirm (the operations staff planned dispatch and schedules across several spreadsheets)",
    built:
      "A dispatch and scheduling dashboard that moved a spreadsheet-based workflow onto one screen for the operations staff.",
    timeline: "TODO: confirm",
    outcome: "TODO: confirm",
    services: ["custom-software", "automation"],
  },
  {
    slug: "interior-design-website",
    title: "An animated website for an interior design studio",
    kind: "Website",
    businessType: "An interior design studio",
    problem: "TODO: confirm (the studio's old site didn't show its projects well)",
    built: "A fully animated website with scroll-driven motion and large showcases of the studio's projects.",
    timeline: "TODO: confirm",
    outcome: "TODO: confirm",
    services: ["websites"],
  },
];

const featuredFirst = (list: readonly Project[]): Project[] =>
  [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

export function projectsFor(slug: ServiceSlug): Project[] {
  return featuredFirst(PROJECTS.filter((p) => p.services.includes(slug)));
}

export function featuredProjects(limit = 3): Project[] {
  return featuredFirst(PROJECTS).slice(0, limit);
}
