import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

test("homepage sections in order", () => {
  render(<Home />);
  const h2s = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent!);
  expect(h2s).toEqual(
    expect.arrayContaining([
      "Things we've built for businesses like yours.",
      "Start with the problem. We'll work out what to build.",
      "What happens after you book a call.",
    ]),
  );
  const order = ["Things we've built", "Start with the problem", "What happens after you book a call"].map((t) =>
    h2s.findIndex((h) => h.startsWith(t)),
  );
  expect(order).toEqual([...order].sort((a, b) => a - b));
  expect(screen.queryByText("What's going on in your business?")).toBeNull();
});
