import { render, screen } from "@testing-library/react";
import { Hero } from "@/components/home/hero";
import { site } from "@/data/site";

test("hero reads copy from site config", () => {
  render(<Hero />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(site.hero.headline);
  expect(screen.getByText(site.hero.highlight)).toHaveClass("hl-marker");
  expect(screen.getByText(site.hero.subhead)).toBeInTheDocument();
  site.hero.reassurance.forEach((r) => expect(screen.getByText(r)).toBeInTheDocument());
});

test("hero contains the stage and both actions", () => {
  render(<Hero />);
  expect(screen.getByRole("group", { name: "Before or after" })).toBeInTheDocument();
  expect(screen.getAllByRole("link").length).toBeGreaterThanOrEqual(1);
});

test("hero copy is fixed and needs founder approval", () => {
  expect(site.hero.headline).toBe("We make running your business easier with software.");
  expect(site.hero.highlight).toBe("easier");
  expect(site.heroApproved).toBe("TODO: confirm");
});
