import { fireEvent, render, screen } from "@testing-library/react";
import { Section } from "@/components/layout/section";
import { SectionLabel } from "@/components/ui/section-label";
import userEvent from "@testing-library/user-event";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CtaBand } from "@/components/sections/cta-band";
import { ProjectCard } from "@/components/project-card";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { site } from "@/data/site";
import { TODO_MARKER } from "@/lib/content-guard";

const mockPath = vi.hoisted(() => ({ current: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => mockPath.current }));
afterEach(() => {
  mockPath.current = "/";
  vi.unstubAllEnvs();
});

test("navbar links", () => {
  render(<Navbar />);
  for (const [name, href] of [["Work", "/work"], ["How it works", "/#how-it-works"], ["Blog", "/blog"]])
    expect(screen.getAllByRole("link", { name })[0]).toHaveAttribute("href", href);
  expect(screen.queryByRole("link", { name: "Contact" })).toBeNull();
  expect(screen.getByRole("link", { name: "Book a call" })).toHaveAttribute("href", "/contact?source=nav#book");
});

test("navbar marks the current route", () => {
  mockPath.current = "/work";
  render(<Navbar />);
  expect(screen.getAllByRole("link", { name: "Work" })[0]).toHaveAttribute("aria-current", "page");
  expect(screen.getAllByRole("link", { name: "Blog" })[0]).not.toHaveAttribute("aria-current");
});

test("what we build panel opens with six services and a call link", async () => {
  render(<Navbar />);
  const btn = screen.getByRole("button", { name: "What we build" });
  expect(btn).toHaveAttribute("aria-expanded", "false");
  await userEvent.click(btn);
  expect(btn).toHaveAttribute("aria-expanded", "true");
  for (const s of SERVICES)
    expect(screen.getAllByRole("link", { name: new RegExp(s.menuLabel) })[0]).toHaveAttribute("href", `/services/${s.slug}`);
  expect(screen.getByRole("link", { name: /Tell us on a free call/ })).toHaveAttribute("href", "/contact?source=nav-menu#book");
});

test("escape closes and restores focus", async () => {
  render(<Navbar />);
  const btn = screen.getByRole("button", { name: "What we build" });
  await userEvent.click(btn);
  await userEvent.keyboard("{Escape}");
  expect(btn).toHaveAttribute("aria-expanded", "false");
  expect(btn).toHaveFocus();
});

test("outside click closes panel", async () => {
  render(
    <>
      <Navbar />
      <p>outside</p>
    </>,
  );
  const btn = screen.getByRole("button", { name: "What we build" });
  await userEvent.click(btn);
  await userEvent.click(screen.getByText("outside"));
  expect(btn).toHaveAttribute("aria-expanded", "false");
});

test("click on the empty panel layer beside the card closes the panel", async () => {
  const { container } = render(<Navbar />);
  const btn = screen.getByRole("button", { name: "What we build" });
  await userEvent.click(btn);
  const layer = container.querySelector("[data-panel-layer]")!;
  expect(layer).not.toBeNull();
  expect(layer.className).toContain("pointer-events-none");
  fireEvent.pointerDown(layer);
  expect(btn).toHaveAttribute("aria-expanded", "false");
});

test("phone book-a-call is the small size below md", () => {
  render(<Navbar />);
  const cls = screen.getByRole("link", { name: "Book a call" }).className;
  for (const c of ["h-[38px]", "px-[12px]", "text-[13.5px]", "md:h-[42px]", "md:px-[16px]", "md:text-[14.5px]"]) expect(cls).toContain(c);
});

test("closes on link click", async () => {
  render(<Navbar />);
  const btn = screen.getByRole("button", { name: "What we build" });
  await userEvent.click(btn);
  await userEvent.click(screen.getAllByRole("link", { name: /Automation/ })[0]);
  expect(btn).toHaveAttribute("aria-expanded", "false");
});

test("phone menu has services and both actions; escape closes", async () => {
  render(<Navbar />);
  const menu = screen.getByRole("button", { name: "Open menu" });
  expect(menu).toHaveAttribute("aria-expanded", "false");
  await userEvent.click(menu);
  expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  for (const s of SERVICES)
    expect(screen.getAllByRole("link", { name: new RegExp(s.menuLabel) })[0]).toHaveAttribute("href", `/services/${s.slug}`);
  expect(screen.getByRole("link", { name: "Book a free 30-min call" })).toHaveAttribute("href", "/contact?source=nav-mobile#book");
  expect(screen.getByText("Free, no obligation")).toBeInTheDocument();
  await userEvent.keyboard("{Escape}");
  expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus();
  expect(screen.queryByText("Free, no obligation")).toBeNull();
});

test("phone menu closes on link click", async () => {
  render(<Navbar />);
  await userEvent.click(screen.getByRole("button", { name: "Open menu" }));
  await userEvent.click(screen.getAllByRole("link", { name: "Blog" }).at(-1)!);
  expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
});

test("navbar whatsapp uses the Sales number by default", () => {
  render(<Navbar />);
  expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/917042954831\?/));
});

test("footer columns", () => {
  render(<Footer />);
  for (const h of ["What we build", "Company", "Talk to us"]) expect(screen.getByRole("heading", { level: 2, name: h })).toBeInTheDocument();
  expect(screen.getByRole("region", { name: "Talk to us" })).toBeInTheDocument();
  for (const s of SERVICES) expect(screen.getByRole("link", { name: s.menuLabel })).toHaveAttribute("href", `/services/${s.slug}`);
  for (const [name, href] of [["Work", "/work"], ["How it works", "/#how-it-works"], ["Who you'll work with", "/team"], ["Blog", "/blog"], ["Contact", "/contact"]])
    expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
  expect(screen.getByText(site.tagline)).toBeInTheDocument();
  expect(screen.getByText(site.location)).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Book a free 30-min call" })).toHaveAttribute("href", "/contact?source=footer#book");
  expect(screen.getByRole("link", { name: "admin@akrevia.in" })).toHaveAttribute("href", "mailto:admin@akrevia.in");
  expect(screen.getByRole("link", { name: /Back to top/ })).toHaveAttribute("href", "#top");
  expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()} Akrevia Labs LLP`))).toBeInTheDocument();
});

test("linkedin hidden in production", () => {
  vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "production");
  render(<Footer />);
  expect(screen.queryByText(/LinkedIn/)).toBeNull();
});

test("footer links are at least 44px tall on phones, compact from md", () => {
  render(<Footer />);
  const cls = screen.getByRole("link", { name: "Automation" }).className;
  expect(cls).toContain("py-[12px]");
  expect(cls).toContain("md:py-[5px]");
});

test("footer whatsapp uses the Sales number by default", () => {
  render(<Footer />);
  expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", expect.stringMatching(/^https:\/\/wa\.me\/917042954831\?/));
});

test("cta band line", () => {
  render(<CtaBand source="home" />);
  expect(screen.getByText("You'll speak with an engineer, not a salesperson.")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Book a free 30-min call" })).toHaveAttribute("href", "/contact?source=home#book");
});

test("cta band custom heading", () => {
  render(<CtaBand source="x" heading="Custom heading" />);
  expect(screen.getByRole("heading", { name: "Custom heading" })).toBeInTheDocument();
});

test("project card without image", () => {
  render(<ProjectCard project={{ ...PROJECTS[0], image: undefined }} compact />);
  expect(screen.queryByRole("img")).toBeNull();
});

test("project card shows image when present", () => {
  render(<ProjectCard project={{ ...PROJECTS[0], image: { src: "/x.png", alt: "Shot" } }} compact />);
  expect(screen.getByRole("img", { name: "Shot" })).toBeInTheDocument();
});

test("project card full shows problem/built/outcome in dev, hides TODO in production", () => {
  const p = { ...PROJECTS[0], problem: `${TODO_MARKER} p`, built: "Built text", outcome: "Outcome text" };
  const { unmount } = render(<ProjectCard project={p} />);
  expect(screen.getByText(/Built text/)).toBeInTheDocument();
  expect(screen.getAllByText(new RegExp(TODO_MARKER)).length).toBeGreaterThan(0);
  unmount();
  vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "production");
  render(<ProjectCard project={p} />);
  expect(screen.queryByText(new RegExp(TODO_MARKER))).toBeNull();
  expect(screen.getByText(/Built text/)).toBeInTheDocument();
  vi.unstubAllEnvs();
});

test("visible placeholder in project card is highlighted with mark", () => {
  const p = { ...PROJECTS[0], problem: `${TODO_MARKER} p` };
  const { container } = render(<ProjectCard project={p} />);
  const mark = container.querySelector("mark");
  expect(mark).not.toBeNull();
  expect(mark!.className).toContain("bg-sky-100");
});

test("footer never links a placeholder LinkedIn", () => {
  const { container } = render(<Footer />);
  for (const a of container.querySelectorAll("a")) expect(a.getAttribute("href") ?? "").not.toMatch(/TODO/);
  expect(container.textContent).toContain(`LinkedIn: ${TODO_MARKER}`);
});

test("navbar and footer show the brand logo image linking home", () => {
  const { container, unmount } = render(<Navbar />);
  expect(container.querySelector('a[href="/"] img[alt="Akrevia"]')).not.toBeNull();
  unmount();
  const f = render(<Footer />);
  expect(f.container.querySelector('a[href="/"] img[alt="Akrevia"]')).not.toBeNull();
});

test("section uses the tighter spacing", () => {
  const { container } = render(<Section>x</Section>);
  const cls = container.querySelector("section")!.className;
  expect(cls).toContain("py-[56px]");
  expect(cls).toContain("md:py-[72px]");
  expect(cls).not.toMatch(/\bpy-20\b|md:py-28/);
});

test("section label renders uppercase label text", () => {
  render(<SectionLabel>Our work</SectionLabel>);
  expect(screen.getByText("Our work").className).toContain("uppercase");
});
