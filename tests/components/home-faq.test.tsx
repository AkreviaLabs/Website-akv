import { render, screen, fireEvent } from "@testing-library/react";
import { HomeFaq } from "@/components/home/home-faq";
import { FaqItem } from "@/components/ui/faq-item";
import { HOME_FAQS } from "@/data/faqs";

test("heading, lead and ask card", () => {
  render(<HomeFaq />);
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Before you book a call");
  expect(screen.getByText("The short answers are right here. Open any question for the detail.")).toBeInTheDocument();
  expect(screen.getAllByText("Still have a question?").length).toBeGreaterThanOrEqual(1);
});

test("short answers are visible without clicking", () => {
  render(<HomeFaq />);
  HOME_FAQS.forEach((f) => expect(screen.getByText(f.short!)).toBeVisible());
});

test("first question starts open; aria-expanded toggles", () => {
  render(<HomeFaq />);
  const [first, second] = screen.getAllByRole("button").filter((b) => b.hasAttribute("aria-expanded"));
  expect(first).toHaveAttribute("aria-expanded", "true");
  expect(second).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(second);
  expect(second).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByText(HOME_FAQS[1].answer)).toBeInTheDocument();
  fireEvent.click(second);
  expect(second).toHaveAttribute("aria-expanded", "false");
});

test("service FAQ unchanged", () => {
  render(<FaqItem question="Q" answer="A" />);
  expect(screen.getByRole("button", { name: "Q" })).toHaveAttribute("aria-expanded", "false");
});

test("closing answer stays visible while it collapses, then hides; question column can shrink", () => {
  render(<HomeFaq />);
  const [first] = screen.getAllByRole("button").filter((b) => b.hasAttribute("aria-expanded"));
  expect(first.className).toContain("grid-cols-[minmax(0,1fr)_28px]");
  const inner = document.getElementById(first.getAttribute("aria-controls")!)!.firstElementChild!;
  expect(inner.className).toContain("visible");
  fireEvent.click(first);
  const cls = inner.className;
  expect(cls).toContain("invisible");
  expect(cls).toContain("delay-[250ms]");
  expect(cls).toContain("transition-[visibility]");
  expect(cls).toContain("motion-reduce:delay-0");
});
