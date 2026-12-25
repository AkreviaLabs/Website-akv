import { render, screen } from "@testing-library/react";
import WorkPage from "@/app/work/page";
import TeamPage from "@/app/team/page";
import { PROJECTS } from "@/data/projects";
import { TEAM } from "@/data/team";
import { findBannedPhrases } from "@/lib/content-guard";

test("work lists every project", () => {
  render(<WorkPage />);
  for (const p of PROJECTS) expect(screen.getByText(p.title)).toBeInTheDocument();
});

test("team page shows people, no headcount", () => {
  const { container } = render(<TeamPage />);
  for (const p of TEAM) expect(screen.getByText(p.name)).toBeInTheDocument();
  expect(findBannedPhrases(container.textContent!)).toEqual([]);
  expect(container.textContent).not.toMatch(/\b(4|four)\b/i);
});

test("team page never renders a placeholder as a link href", () => {
  const { container } = render(<TeamPage />);
  for (const a of container.querySelectorAll("main a")) expect(a.getAttribute("href") ?? "").not.toMatch(/TODO/);
});

import { metadata as workMeta } from "@/app/work/page";
import { metadata as teamMeta } from "@/app/team/page";
import { metadata as contactMeta } from "@/app/contact/page";

test.each([["/work", workMeta], ["/team", teamMeta], ["/contact", contactMeta]] as const)("%s has its own social metadata", (url, m) => {
  expect(m.openGraph?.url).toBe(url);
  expect(m.openGraph?.title).toBe(m.title);
  expect(m.openGraph?.description).toBe(m.description);
  expect((m.twitter as { title: string }).title).toBe(m.title);
});

test("hero sections clear the fixed navbar", () => {
  for (const el of [render(<WorkPage />), render(<TeamPage />)]) {
    expect(el.container.querySelector("main section")!.className).toContain("pt-28");
  }
});
