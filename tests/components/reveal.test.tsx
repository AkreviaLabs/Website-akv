import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { Reveal } from "@/components/ui/reveal";

const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

test("renders hidden-initial wrapper marked data-reveal", () => {
  render(
    <Reveal>
      <p>Hi</p>
    </Reveal>,
  );
  const el = screen.getByText("Hi").parentElement!;
  expect(el).toHaveAttribute("data-reveal");
  expect(el.style.opacity).toBe("0");
  expect(el.style.transform).toContain("translateY(8px)");
});

test("css forces final state under prefers-reduced-motion", () => {
  const block = css.match(
    /@media \(prefers-reduced-motion: reduce\)\s*{\s*\[data-reveal\]\s*{([^}]*)}/,
  );
  expect(block).not.toBeNull();
  expect(block![1]).toMatch(/opacity:\s*1\s*!important/);
  expect(block![1]).toMatch(/transform:\s*none\s*!important/);
});
