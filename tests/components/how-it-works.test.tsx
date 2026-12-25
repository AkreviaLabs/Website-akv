import { act, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { HowItWorks } from "@/components/home/how-it-works";
import { HOW_IT_WORKS } from "@/data/how-it-works";

let ioCallback: IntersectionObserverCallback | null = null;
const originalIO = window.IntersectionObserver;
const originalMM = window.matchMedia;
const originalRAF = window.requestAnimationFrame;
const originalCAF = window.cancelAnimationFrame;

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

function mockMatchMedia(matching: string[] = []) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: matching.some((m) => query.includes(m)),
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia;
}

function fireIntersect() {
  act(() => {
    ioCallback?.(
      [{ isIntersecting: true, intersectionRatio: 0.6 } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );
  });
}

function fireLeave() {
  act(() => {
    ioCallback?.(
      [{ isIntersecting: false, intersectionRatio: 0 } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );
  });
}

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

const stepButton = (i: number) =>
  screen.getAllByRole("list")[0].querySelectorAll("button")[i] as HTMLElement;
const click = (el: HTMLElement) =>
  act(() => {
    fireEvent.click(el);
  });

beforeEach(() => {
  vi.useFakeTimers();
  ioCallback = null;
  window.IntersectionObserver = IOMock as unknown as typeof IntersectionObserver;
  window.requestAnimationFrame = ((cb: FrameRequestCallback) =>
    setTimeout(() => cb(performance.now()), 16) as unknown as number) as typeof window.requestAnimationFrame;
  window.cancelAnimationFrame = ((id: number) => clearTimeout(id)) as typeof window.cancelAnimationFrame;
  mockMatchMedia();
});

afterEach(() => {
  vi.useRealTimers();
  window.IntersectionObserver = originalIO;
  window.matchMedia = originalMM;
  window.requestAnimationFrame = originalRAF;
  window.cancelAnimationFrame = originalCAF;
});

test("server render", () => {
  const html = renderToString(<HowItWorks />);
  expect(html).toContain('id="how-it-works"');
  HOW_IT_WORKS.steps.forEach((s) => {
    expect(html).toContain(s.title);
    expect(html).toContain(s.body.replace(/'/g, "&#x27;"));
  });
});

test("heading, lead and CTA", () => {
  render(<HowItWorks />);
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("What happens after you book a call.");
  expect(screen.getByText(HOW_IT_WORKS.lead)).toBeInTheDocument();
  expect(screen.getByText(HOW_IT_WORKS.ctaNote)).toBeInTheDocument();
  expect(screen.getByText("You see it before we build")).toBeInTheDocument();
});

test("all bodies render", () => {
  render(<HowItWorks />);
  HOW_IT_WORKS.steps.forEach((s) => expect(screen.getByText(s.body)).toBeVisible());
});

test("step 1 active before playing", () => {
  render(<HowItWorks />);
  expect(stepButton(0)).toHaveAttribute("aria-current", "step");
});

test("loops back to step 1 after step 4 and keeps going", () => {
  render(<HowItWorks />);
  fireIntersect();
  advance(6000 + 50);
  expect(stepButton(1)).toHaveAttribute("aria-current", "step");
  advance(3 * 6000);
  expect(stepButton(0)).toHaveAttribute("aria-current", "step");
  advance(6000);
  expect(stepButton(1)).toHaveAttribute("aria-current", "step");
});

test("coming back into view does not restart from step 1", () => {
  render(<HowItWorks />);
  fireIntersect();
  advance(6000 + 50);
  fireIntersect();
  advance(100);
  expect(stepButton(1)).toHaveAttribute("aria-current", "step");
});

test("pauses while off screen and resumes where it left off", () => {
  render(<HowItWorks />);
  fireIntersect();
  advance(1000);
  fireLeave();
  advance(30000);
  expect(stepButton(0)).toHaveAttribute("aria-current", "step");
  fireIntersect();
  advance(5100);
  expect(stepButton(1)).toHaveAttribute("aria-current", "step");
});

test("clicking a step jumps to it and the loop carries on from there", () => {
  render(<HowItWorks />);
  fireIntersect();
  advance(1000);
  click(stepButton(2));
  expect(stepButton(2)).toHaveAttribute("aria-current", "step");
  advance(6000 + 50);
  expect(stepButton(3)).toHaveAttribute("aria-current", "step");
  advance(6000);
  expect(stepButton(0)).toHaveAttribute("aria-current", "step");
});

test("reduced motion: no autoplay", () => {
  mockMatchMedia(["prefers-reduced-motion"]);
  render(<HowItWorks />);
  fireIntersect();
  advance(30000);
  expect(stepButton(0)).toHaveAttribute("aria-current", "step");
});

test("mouseenter alone does not pause (page scrolled under a still cursor)", () => {
  mockMatchMedia(["hover: hover"]);
  const { container } = render(<HowItWorks />);
  fireIntersect();
  act(() => {
    fireEvent.mouseEnter(container.querySelector("[data-panel]") as HTMLElement);
    fireEvent.mouseEnter(screen.getAllByRole("list")[0]);
  });
  advance(6000 + 50);
  expect(stepButton(1)).toHaveAttribute("aria-current", "step");
});

test("a real mouse move on the list pauses; leaving resumes", () => {
  mockMatchMedia(["hover: hover"]);
  render(<HowItWorks />);
  fireIntersect();
  const list = screen.getAllByRole("list")[0];
  act(() => {
    fireEvent.pointerMove(list, { pointerType: "mouse" });
  });
  advance(20000);
  expect(stepButton(0)).toHaveAttribute("aria-current", "step");
  act(() => {
    fireEvent.pointerLeave(list, { pointerType: "mouse" });
  });
  advance(6000 + 50);
  expect(stepButton(1)).toHaveAttribute("aria-current", "step");
});

test("touch pointer moves never pause", () => {
  mockMatchMedia(["hover: hover"]);
  render(<HowItWorks />);
  fireIntersect();
  act(() => {
    fireEvent.pointerMove(screen.getAllByRole("list")[0], { pointerType: "touch" });
  });
  advance(6000 + 50);
  expect(stepButton(1)).toHaveAttribute("aria-current", "step");
});

test("no pause on devices without hover", () => {
  render(<HowItWorks />);
  fireIntersect();
  act(() => {
    fireEvent.pointerMove(screen.getAllByRole("list")[0], { pointerType: "mouse" });
  });
  advance(6000 + 50);
  expect(stepButton(1)).toHaveAttribute("aria-current", "step");
});

test("step buttons announce their chips", () => {
  render(<HowItWorks />);
  expect(screen.getByRole("button", { name: /You see it before we build/ })).toBe(stepButton(1));
  expect(stepButton(0)).toHaveAccessibleName(expect.stringContaining("You get Free · 30 min"));
  expect(stepButton(0)).toHaveAccessibleName(expect.stringContaining("A free 30-minute call"));
});

test("the active step's line fills while it plays", () => {
  const { container } = render(<HowItWorks />);
  fireIntersect();
  advance(3000);
  const lines = container.querySelectorAll("li > span[aria-hidden='true']");
  const w = parseFloat((lines[0] as HTMLElement).style.width);
  expect(w).toBeGreaterThan(40);
  expect(w).toBeLessThan(60);
});

test("reduced motion: clicking switches steps without playing", () => {
  mockMatchMedia(["prefers-reduced-motion"]);
  const { container } = render(<HowItWorks />);
  click(stepButton(2));
  expect(container.querySelector("[data-panel]")).toHaveAttribute("data-mode", "manual");
  advance(30000);
  expect(stepButton(2)).toHaveAttribute("aria-current", "step");
});

test("unmount cleans up", () => {
  const { unmount } = render(<HowItWorks />);
  fireIntersect();
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});

test("stack is decorative and tracks the active step", () => {
  const { container } = render(<HowItWorks />);
  click(stepButton(1));
  expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
  expect([...container.querySelectorAll("[data-state]")].map((l) => l.getAttribute("data-state"))).toEqual([
    "below",
    "on",
    "above",
    "above",
  ]);
});

test("booking link", () => {
  render(<HowItWorks />);
  expect(screen.getByRole("link", { name: /Book a free 30-min call/ })).toBeInTheDocument();
});
