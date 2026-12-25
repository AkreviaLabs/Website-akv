import { act, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { HeroStage } from "@/components/home/hero-stage";
import { TIMING } from "@/components/home/hero-stage-state";

const TIMING_COUNT = TIMING.countMs;

let ioCallback: IntersectionObserverCallback | null = null;
const originalIO = window.IntersectionObserver;
const originalMM = window.matchMedia;
const originalRO = window.ResizeObserver;

class IOMock {
  constructor(cb: IntersectionObserverCallback) {
    ioCallback = cb;
  }
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

function mockMatchMedia(reduce: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reduce && query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia;
}

function fireIntersect(ratio: number) {
  act(() => {
    ioCallback?.(
      [{ isIntersecting: ratio > 0, intersectionRatio: ratio } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );
  });
}

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

const stage = () => document.querySelector("[data-phase]") as HTMLElement;
const phase = () => stage().getAttribute("data-phase");
const button = (name: string) => screen.getByRole("button", { name });
const stepButton = (n: number) =>
  screen.getByRole("group", { name: "How we work" }).querySelectorAll("button")[n - 1] as HTMLElement;
const card = (who: string) => screen.getByRole("button", { name: new RegExp(`^${who} example`) });
const click = (target: string | HTMLElement) =>
  act(() => {
    fireEvent.click(typeof target === "string" ? button(target) : target);
  });

beforeEach(() => {
  vi.useFakeTimers();
  ioCallback = null;
  window.IntersectionObserver = IOMock as unknown as typeof IntersectionObserver;
  mockMatchMedia(false);
});

afterEach(() => {
  vi.useRealTimers();
  window.IntersectionObserver = originalIO;
  window.matchMedia = originalMM;
  window.ResizeObserver = originalRO;
});

test("server render is solved", () => {
  const html = renderToString(<HeroStage />);
  expect(html).toContain('data-phase="solved"');
  expect(html).toContain("Every order tracked");
});

test("reduced motion stays solved", () => {
  mockMatchMedia(true);
  render(<HeroStage />);
  fireIntersect(0.6);
  advance(10_000);
  expect(phase()).toBe("solved");
});

test("plays once when half visible and ends solved", () => {
  render(<HeroStage />);
  expect(phase()).toBe("solved");
  fireIntersect(0.6);
  expect(phase()).toBe("problem");
  expect(button("Before")).toHaveAttribute("aria-pressed", "true");
  advance(2000 + 5 * 420 + 850 + 10);
  expect(phase()).toBe("solved");
  expect(stepButton(3)).toHaveAttribute("aria-current", "step");
  expect(button("After")).toHaveAttribute("aria-pressed", "true");
});

test("does not play below half visible", () => {
  render(<HeroStage />);
  fireIntersect(0.2);
  expect(phase()).toBe("solved");
});

test("plays only once", () => {
  render(<HeroStage />);
  fireIntersect(0.6);
  advance(10_000);
  fireIntersect(0.6);
  expect(phase()).toBe("solved");
});

test("before shows problems and step 1", () => {
  render(<HeroStage />);
  click("Before");
  expect(phase()).toBe("problem");
  expect(button("Before")).toHaveAttribute("aria-pressed", "true");
  expect(button("After")).toHaveAttribute("aria-pressed", "false");
  expect(stepButton(1)).toHaveAttribute("aria-current", "step");
});

test("after plays to solved from problems", () => {
  render(<HeroStage />);
  click("Before");
  click("After");
  expect(stepButton(2)).toHaveAttribute("aria-current", "step");
  advance(5 * 420 + 850 + 10);
  expect(phase()).toBe("solved");
  expect(stepButton(3)).toHaveAttribute("aria-current", "step");
});

test("after does nothing when already solved", () => {
  render(<HeroStage />);
  click("After");
  expect(phase()).toBe("solved");
  expect(vi.getTimerCount()).toBe(0);
});

test("stale timers are cancelled", () => {
  render(<HeroStage />);
  fireIntersect(0.6);
  advance(2500);
  click("Before");
  advance(10_000);
  expect(phase()).toBe("problem");
});

test("rail step 2 shows diagnoses", () => {
  render(<HeroStage />);
  click(stepButton(2));
  expect(phase()).toBe("diag");
  expect(screen.getAllByText(/^Needs$/)).toHaveLength(6);
  expect(button("After")).toHaveAttribute("aria-pressed", "true");
});

test("card has a descriptive name and hides faces not shown", () => {
  render(<HeroStage />);
  const c = card("Trader");
  expect(c).toHaveAccessibleName(
    "Trader example. Problem: Orders on WhatsApp, typed into Excel later. Solved: Every order tracked.",
  );
  expect(c).toHaveAttribute("data-face", "solved");
  const faces = c.querySelectorAll("[data-side]");
  const hidden = [...faces].filter((f) => f.getAttribute("aria-hidden") === "true").map((f) => f.getAttribute("data-side"));
  expect(hidden).toEqual(["problem", "diag"]);
});

test("card flips on click and is keyboard reachable", () => {
  render(<HeroStage />);
  const c = card("Trader");
  c.focus();
  expect(c).toHaveFocus();
  click(c);
  expect(c).toHaveAttribute("data-peek", "true");
  expect(stage()).toHaveAttribute("data-peeking");
  click(c);
  expect(c).not.toHaveAttribute("data-peek");
  expect(stage()).not.toHaveAttribute("data-peeking");
});

test("tapping another card moves the peek", () => {
  render(<HeroStage />);
  click(card("Trader"));
  click(card("Clinic"));
  expect(card("Trader")).not.toHaveAttribute("data-peek");
  expect(card("Clinic")).toHaveAttribute("data-peek", "true");
});

test("hover peeks on hover-capable devices", () => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes("hover: hover"),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
  })) as unknown as typeof window.matchMedia;
  render(<HeroStage />);
  act(() => {
    fireEvent.mouseEnter(card("Clinic"));
  });
  expect(card("Clinic")).toHaveAttribute("data-peek", "true");
  act(() => {
    fireEvent.mouseLeave(card("Clinic"));
  });
  expect(card("Clinic")).not.toHaveAttribute("data-peek");
});

test("before clears peek", () => {
  render(<HeroStage />);
  click(card("Trader"));
  click("Before");
  expect(card("Trader")).not.toHaveAttribute("data-peek");
});

test("unmount clears timers", () => {
  const { unmount } = render(<HeroStage />);
  fireIntersect(0.6);
  advance(2500);
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});

test("works without ResizeObserver", () => {
  // @ts-expect-error removing for the test
  delete window.ResizeObserver;
  expect(() => render(<HeroStage />)).not.toThrow();
  expect(document.querySelectorAll("svg[data-wires] path")).toHaveLength(6);
});

test("count-ups show final values when solved without motion", () => {
  mockMatchMedia(true);
  render(<HeroStage />);
  expect(screen.getByText("128")).toBeInTheDocument();
});

test("top row labels and groups", () => {
  render(<HeroStage />);
  expect(screen.getByText("Illustrative examples")).toBeInTheDocument();
  expect(screen.getByText("Examples")).toBeInTheDocument();
  expect(screen.getByText("Hover a card to compare")).toBeInTheDocument();
  expect(screen.getByText("Tap a card")).toBeInTheDocument();
  expect(screen.getByRole("group", { name: "Before or after" })).toBeInTheDocument();
  expect(stepButton(1)).toHaveTextContent("You tell us the problem");
  expect(stepButton(2)).toHaveTextContent("We work out what it needs");
  expect(stepButton(3)).toHaveTextContent("We build it");
});

test("count-up runs from 0 to the final value when a card is solved", () => {
  render(<HeroStage />);
  click("Before");
  click("After");
  advance(4 * 420 + 850 + 1);
  const value = screen.getByText((_, el) => el?.tagName === "B" && el.closest("[data-face]") === card("Startup founder"));
  expect(Number(value.textContent)).toBeLessThan(128);
  advance(TIMING_COUNT + 100);
  expect(value).toHaveTextContent("128");
});

test("reduced motion: After switches to solved instantly", () => {
  mockMatchMedia(true);
  render(<HeroStage />);
  click("Before");
  click("After");
  expect(phase()).toBe("solved");
  expect(vi.getTimerCount()).toBe(0);
});

test("hover devices: mouse click keeps the peek, keyboard activation toggles it", () => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes("hover: hover"),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as unknown as typeof window.matchMedia;
  render(<HeroStage />);
  act(() => {
    fireEvent.mouseEnter(card("Clinic"));
  });
  expect(card("Clinic")).toHaveAttribute("data-peek", "true");
  act(() => {
    fireEvent.click(card("Clinic"), { detail: 1 });
  });
  expect(card("Clinic")).toHaveAttribute("data-peek", "true");
  act(() => {
    fireEvent.click(card("Clinic"), { detail: 0 });
  });
  expect(card("Clinic")).not.toHaveAttribute("data-peek");
});

test("a flipped card after Before shows the final count and the keys the complete-state CSS uses", () => {
  render(<HeroStage />);
  click("Before");
  const c = card("Startup founder");
  click(c);
  expect(c).toHaveAttribute("data-face", "problem");
  expect(c).toHaveAttribute("data-peek", "true");
  const value = [...c.querySelectorAll("b")].find((b) => b.closest("[data-side='solved']") && /\d/.test(b.textContent ?? ""));
  expect(value).toHaveTextContent("128");
});

test("pressing Before mid-count never leaves a partial number", () => {
  render(<HeroStage />);
  click("Before");
  click("After");
  advance(4 * 420 + 850 + 1);
  click("Before");
  click(card("Startup founder"));
  expect(card("Startup founder").querySelector("[data-side='solved']")).toHaveTextContent("128");
});

test("keyboard flip is undone on blur", () => {
  render(<HeroStage />);
  const c = card("Trader");
  act(() => {
    fireEvent.click(c, { detail: 0 });
  });
  expect(c).toHaveAttribute("data-peek", "true");
  expect(c).toHaveAttribute("aria-pressed", "true");
  act(() => {
    fireEvent.blur(c);
  });
  expect(c).not.toHaveAttribute("data-peek");
  expect(c).toHaveAttribute("aria-pressed", "false");
});

test("hub waits for the wires to be measured", () => {
  const html = renderToString(<HeroStage />);
  expect(html).not.toContain("data-wired");
  render(<HeroStage />);
  expect(stage()).toHaveAttribute("data-wired");
});
