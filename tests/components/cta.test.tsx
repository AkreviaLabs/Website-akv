import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const trackMock = vi.fn();
vi.mock("@vercel/analytics", () => ({ track: (...a: unknown[]) => trackMock(...a) }));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
  trackMock.mockClear();
});

test("book call link", async () => {
  const { BookCallLink } = await import("@/components/cta/book-call-link");
  render(<BookCallLink source="home" />);
  expect(screen.getByRole("link", { name: "Book a free 30-min call" })).toHaveAttribute(
    "href",
    "/contact?source=home#book"
  );
});

test("book call link tracks click when analytics enabled", async () => {
  vi.stubEnv("NEXT_PUBLIC_ANALYTICS_EVENTS", "1");
  const { BookCallLink } = await import("@/components/cta/book-call-link");
  render(<BookCallLink source="home" />);
  const stop = (e: Event) => e.preventDefault();
  document.addEventListener("click", stop);
  await userEvent.click(screen.getByRole("link"));
  document.removeEventListener("click", stop);
  expect(trackMock).toHaveBeenCalledWith("book_call_click", { source: "home" });
});

test("track is a no-op when analytics disabled", async () => {
  vi.stubEnv("NEXT_PUBLIC_ANALYTICS_EVENTS", "");
  const { track } = await import("@/lib/track");
  track("book_call_click", { source: "x" });
  expect(trackMock).not.toHaveBeenCalled();
});

test("whatsapp link renders with number", async () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "919999999999");
  const { WhatsAppLink } = await import("@/components/cta/whatsapp-link");
  render(<WhatsAppLink source="home" />);
  const a = screen.getByRole("link", { name: "WhatsApp" });
  expect(a.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/919999999999\?text=/);
  expect(a).toHaveAttribute("target", "_blank");
  expect(a).toHaveAttribute("rel", "noopener");
});

test("whatsapp hidden when unset", async () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "");
  const { WhatsAppLink } = await import("@/components/cta/whatsapp-link");
  render(<WhatsAppLink source="home" />);
  expect(screen.queryByRole("link", { name: "WhatsApp" })).toBeNull();
});

test("primary buttons are 48px tall", async () => {
  const { BookCallLink } = await import("@/components/cta/book-call-link");
  render(<BookCallLink source="t" />);
  expect(screen.getByRole("link").className).toContain("h-[48px]");
});

test("whatsapp link accepts a custom label", async () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "919999999999");
  const { WhatsAppLink } = await import("@/components/cta/whatsapp-link");
  render(<WhatsAppLink source="nav-mobile" label="WhatsApp us" />);
  expect(screen.getByRole("link", { name: "WhatsApp us" })).toHaveAttribute("href", expect.stringContaining("nav-mobile"));
});

test("book call link merges a className", async () => {
  const { BookCallLink } = await import("@/components/cta/book-call-link");
  render(<BookCallLink source="t" className="h-[52px] w-full" />);
  const cls = screen.getByRole("link").className;
  expect(cls).toContain("h-[52px]");
  expect(cls).not.toContain("h-[48px]");
});

test("whatsapp button shows the WhatsApp logo, hidden from screen readers", async () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "919999999999");
  vi.resetModules();
  const { WhatsAppLink: Link } = await import("@/components/cta/whatsapp-link");
  render(<Link source="home" />);
  const a = screen.getByRole("link", { name: "WhatsApp" });
  const svg = a.querySelector("svg");
  expect(svg).not.toBeNull();
  expect(svg).toHaveAttribute("aria-hidden", "true");
  vi.unstubAllEnvs();
});
