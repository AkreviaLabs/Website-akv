afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

async function load() {
  vi.resetModules();
  return import("@/data/site");
}

test("whatsapp null without number", async () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "");
  const m = await load();
  expect(m.site.whatsappNumber).toBeNull();
  expect(m.whatsappHref("home")).toBeNull();
});

test("whatsapp encodes", async () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "919999999999");
  const m = await load();
  const h = m.whatsappHref("services/ai")!;
  expect(h.startsWith("https://wa.me/919999999999?text=")).toBe(true);
  expect(decodeURIComponent(h)).toContain("(from: services/ai)");
  expect(decodeURIComponent(h)).toContain(
    "Hi Akrevia, I'd like to talk about a project."
  );
});

test("whatsapp strips non-digits from the number", async () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "+91 99999-99999");
  const m = await load();
  expect(m.whatsappHref("home")!.startsWith("https://wa.me/919999999999?")).toBe(true);
});

test("whatsapp accepts a custom message", async () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "919999999999");
  const m = await load();
  expect(decodeURIComponent(m.whatsappHref("home", "Hello")!)).toContain("text=Hello");
});

test("booking href", async () => {
  const m = await load();
  expect(m.bookingHref("home hero")).toBe("/contact?source=home%20hero#book");
});

test("calLink empty maps to null", async () => {
  vi.stubEnv("NEXT_PUBLIC_CAL_LINK", "");
  const m = await load();
  expect(m.site.calLink).toBeNull();
});

test("hero copy", async () => {
  const m = await load();
  expect(m.site.hero).not.toHaveProperty("eyebrow");
  expect(m.site.hero.headline).toBe("We make running your business easier with software.");
  expect(m.site.hero.highlight).toBe("easier");
  expect(m.site.hero.subhead).toBe("Tell us how your business runs today. We work out what it needs, whether that's a website, an app, an automation or AI, and build it.");
  expect(m.site.hero.reassurance).toEqual(["Free, no obligation", "You talk to an engineer, not a salesperson"]);
  expect(m.site.heroApproved).toBe("TODO: confirm");
});

test("footer copy", async () => {
  const m = await load();
  expect(m.site.tagline).toBe("We work out what your business needs, then build it.");
  expect(m.site.location).toBe("Delhi, India · Working with clients worldwide");
});

test("whatsapp defaults to the Sales number when the env var is not set", async () => {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", undefined as unknown as string);
  vi.resetModules();
  const m = await import("@/data/site");
  expect(m.site.phones.map((p) => p.number)).toEqual(["+91 70429 54831", "+91 93184 21533"]);
  expect(m.whatsappHref("home")!.startsWith("https://wa.me/917042954831?")).toBe(true);
  vi.unstubAllEnvs();
});
