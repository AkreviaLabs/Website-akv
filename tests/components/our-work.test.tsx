import { render, screen } from "@testing-library/react";
import { OurWork } from "@/components/home/our-work";
import { ProjectCard } from "@/components/project-card";
import { PROJECTS } from "@/data/projects";

test("three featured projects and a link to all work", () => {
  render(<OurWork />);
  expect(screen.getAllByRole("article")).toHaveLength(3);
  expect(screen.getByRole("link", { name: /See all work/ })).toHaveAttribute("href", "/work");
});

test("no image block without a real screenshot", () => {
  render(<ProjectCard project={{ ...PROJECTS[0], image: undefined }} compact />);
  expect(screen.queryByRole("img")).toBeNull();
});
