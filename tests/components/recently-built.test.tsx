import { render, screen } from "@testing-library/react";
import { RecentlyBuilt } from "@/components/home/recently-built";
import { ProjectCard } from "@/components/project-card";
import { PROJECTS } from "@/data/projects";

test("links the three featured projects to their work entries", () => {
  render(<RecentlyBuilt />);
  expect(
    screen.getAllByRole("link").map((a) => [a.textContent?.trim(), a.getAttribute("href")]),
  ).toEqual([
    ["CRM for a group of 10+ companies", "/work#group-company-crm"],
    ["Field app that works offline", "/work#field-ops-crm"],
    ["Stock sync across warehouses", "/work#inventory-sync"],
  ]);
});

test("project cards are anchor targets", () => {
  render(<ProjectCard project={PROJECTS[0]} />);
  expect(document.getElementById(PROJECTS[0].slug)).not.toBeNull();
});
