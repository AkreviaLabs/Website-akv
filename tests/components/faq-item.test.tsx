import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FaqItem } from "@/components/ui/faq-item";

test("closed answer is not in the tree; opens on click with aria wiring", async () => {
  render(<FaqItem question="Q?" answer="The answer" />);
  const btn = screen.getByRole("button", { name: "Q?" });
  expect(screen.queryByText("The answer")).toBeNull();
  expect(btn).toHaveAttribute("aria-expanded", "false");
  await userEvent.click(btn);
  const answer = screen.getByText("The answer");
  expect(answer).toBeVisible();
  expect(btn).toHaveAttribute("aria-expanded", "true");
  expect(answer.closest("[id]")!.id).toBe(btn.getAttribute("aria-controls"));
});

test("reduced motion renders open/closed instantly", async () => {
  vi.resetModules();
  vi.doMock("motion/react", async (orig) => ({ ...(await orig<typeof import("motion/react")>()), useReducedMotion: () => true }));
  const { FaqItem: Reduced } = await import("@/components/ui/faq-item");
  render(<Reduced question="Q2?" answer="Instant" />);
  expect(screen.queryByText("Instant")).toBeNull();
  await userEvent.click(screen.getByRole("button", { name: "Q2?" }));
  expect(screen.getByText("Instant")).toBeVisible();
  vi.doUnmock("motion/react");
});
