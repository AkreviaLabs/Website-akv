import { act, render, screen } from "@testing-library/react";
import { WhatWeBuild } from "@/components/home/what-we-build";

let ioCallback: IntersectionObserverCallback | null = null;
const originalIO = window.IntersectionObserver;
const originalMM = window.matchMedia;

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
    matches: reduce && query.includes("reduce"),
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
    ioCallback?.([{ isIntersecting: true, intersectionRatio: 0.6 } as IntersectionObserverEntry], {} as IntersectionObserver);
  });
}
function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}
const rows = () => screen.getAllByRole("link");

beforeEach(() => {
  vi.useFakeTimers();
  ioCallback = null;
  window.IntersectionObserver = IOMock as unknown as typeof IntersectionObserver;
  mockMatchMedia(false);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  window.IntersectionObserver = originalIO;
  window.matchMedia = originalMM;
});

test("heading", () => {
  render(<WhatWeBuild />);
  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Start with the problem. We'll work out what to build.");
});

test("rows are links to the situation pages, plus the call row", () => {
  render(<WhatWeBuild />);
  const links = screen.getAllByRole("link");
  expect(links.slice(0, 6).map((a) => a.getAttribute("href"))).toEqual([
    "/services/automation",
    "/services/custom-software",
    "/services/websites",
    "/services/mobile-apps",
    "/services/mvp",
    "/services/ai",
  ]);
  expect(links).toHaveLength(7);
  expect(links[6]).toHaveTextContent("Tell us on a free call");
  expect(links[6].getAttribute("href")).toBe("/contact?source=home-build-table#book");
});

test("each row shows the visitor's sentence in quotes and the answer", () => {
  render(<WhatWeBuild />);
  expect(screen.getByText("\u201COrders are all over WhatsApp and Excel.\u201D")).toBeInTheDocument();
  expect(screen.getByText("A first version (MVP)")).toBeInTheDocument();
});

test("timeline hidden in production", () => {
  vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "production");
  render(<WhatWeBuild />);
  expect(document.body.textContent).not.toContain("TODO");
  expect(document.body.textContent).not.toContain("Usually");
});

test("lights up once", () => {
  render(<WhatWeBuild />);
  fireIntersect();
  advance(260);
  expect(rows()[1]).toHaveAttribute("data-lit", "true");
  advance(5000);
  expect(rows().some((r) => r.hasAttribute("data-lit"))).toBe(false);
  fireIntersect();
  advance(300);
  expect(rows().some((r) => r.hasAttribute("data-lit"))).toBe(false);
});

test("reduced motion: no light-up", () => {
  mockMatchMedia(true);
  render(<WhatWeBuild />);
  fireIntersect();
  advance(300);
  expect(rows().some((r) => r.hasAttribute("data-lit"))).toBe(false);
});

test("unmount cleans up", () => {
  const { unmount } = render(<WhatWeBuild />);
  fireIntersect();
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});
