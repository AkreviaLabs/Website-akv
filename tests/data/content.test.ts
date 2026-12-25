import { SERVICES, getService } from "@/data/services";
import { PROJECTS, projectsFor, featuredProjects } from "@/data/projects";
import { TEAM, CLOSING_FACE } from "@/data/team";
import { HOME_FAQS } from "@/data/faqs";
import { allStrings } from "../helpers";
import { findBannedPhrases, TODO_MARKER } from "@/lib/content-guard";

test("six services in chip order", () =>
  expect(SERVICES.map((s) => s.slug)).toEqual(["automation", "custom-software", "websites", "mobile-apps", "mvp", "ai"]));

test("chip labels verbatim", () =>
  expect(SERVICES.map((s) => s.chipLabel)).toEqual([
    "Too much manual work",
    "Running on spreadsheets / need custom software",
    "Need a website",
    "Need an app",
    "Have an idea, need an MVP",
    "Want to use AI",
  ]));

test("menu labels", () =>
  expect(SERVICES.map((s) => s.menuLabel)).toEqual([
    "Automation",
    "Custom software",
    "Websites",
    "Mobile apps",
    "MVPs for founders",
    "AI assistants",
  ]));

test("list lengths", () =>
  SERVICES.forEach((s) => {
    expect(s.signs.length).toBeGreaterThanOrEqual(3);
    expect(s.signs.length).toBeLessThanOrEqual(4);
    expect(s.weBuild.length).toBeGreaterThanOrEqual(3);
    expect(s.weBuild.length).toBeLessThanOrEqual(5);
    expect(s.faqs.length).toBeGreaterThanOrEqual(3);
    expect(s.faqs.length).toBeLessThanOrEqual(5);
  }));

test("timelines are unconfirmed placeholders", () =>
  SERVICES.forEach((s) => expect(s.timeline.startsWith(TODO_MARKER)).toBe(true)));

test("getService", () => {
  expect(getService("mvp")?.title).toBe("MVP");
  expect(getService("foo")).toBeUndefined();
});

test("projects reference real services", () =>
  PROJECTS.forEach((p) => p.services.forEach((s) => expect(getService(s)).toBeDefined())));

test("no category-as-project", () =>
  expect(PROJECTS.map((p) => p.title).join()).not.toMatch(/E-commerce Platforms|AI Systems/));

test("no images until real screenshots exist", () =>
  PROJECTS.forEach((p) => expect(p.image).toBeUndefined()));

test("projectsFor(ai) is empty: no real AI project yet", () => expect(projectsFor("ai")).toEqual([]));

test("projectsFor puts featured first", () => {
  const list = projectsFor("custom-software");
  expect(list.length).toBeGreaterThan(1);
  expect(list[0].featured).toBe(true);
  expect(list.every((p) => p.services.includes("custom-software"))).toBe(true);
});

test("featuredProjects defaults to 3, featured first", () => {
  expect(featuredProjects()).toHaveLength(3);
  expect(featuredProjects()[0].featured).toBe(true);
  expect(featuredProjects(1)).toHaveLength(1);
});

test("team and closing face", () => {
  expect(TEAM.map((p) => p.name)).toEqual(["Prateek Kumar", "Kumar Gautam", "Rishab Raj", "Kshitiz Singh"]);
  expect(CLOSING_FACE).toBe(TODO_MARKER);
});

test("home faq has no offline-first question", () =>
  expect(HOME_FAQS.map((f) => f.question).join()).not.toMatch(/offline/i));

test("all copy passes guard", () => {
  for (const s of allStrings([SERVICES, PROJECTS, TEAM, HOME_FAQS])) expect(findBannedPhrases(s), s).toEqual([]);
});

test("no prices", () => {
  for (const s of allStrings([SERVICES, PROJECTS, HOME_FAQS]))
    expect(s, s).not.toMatch(/₹|\brs\.?\s?\d|\$\d|\blakh\b|\bINR\b/i);
});

test("featured projects have short titles", () =>
  expect(featuredProjects(3).map((p) => [p.slug, p.shortTitle])).toEqual([
    ["group-company-crm", "CRM for a group of 10+ companies"],
    ["field-ops-crm", "Field app that works offline"],
    ["inventory-sync", "Stock sync across warehouses"],
  ]));

test("was lines are unconfirmed placeholders", () =>
  featuredProjects(3).forEach((p) => expect(p.was!.startsWith(TODO_MARKER)).toBe(true)));

test("copy is English only, with no India-only terms (we also target foreign clients)", async () => {
  const { HERO_EXAMPLES } = await import("@/data/hero-examples");
  const { HOW_IT_WORKS } = await import("@/data/how-it-works");
  const { site } = await import("@/data/site");
  const copy = allStrings([SERVICES, PROJECTS, TEAM, HOME_FAQS, HERO_EXAMPLES, HOW_IT_WORKS, site]);
  const banned = /\b(kal|tak|bhej|kitni|hai|bhaiya|ji|karo|kya|nahi|accha|achha|theek|jaldi|lakh|crore|GST|sir)\b|₹/i;
  expect(copy.filter((s) => banned.test(s))).toEqual([]);
});

test("build table copy", () =>
  expect(SERVICES.map((s) => [s.slug, s.say, s.answer])).toEqual([
    ["automation", "Orders are all over WhatsApp and Excel.", "An automation"],
    ["custom-software", "We've outgrown our spreadsheets.", "Custom software"],
    ["websites", "Customers can't find us online.", "A website"],
    ["mobile-apps", "Our staff need it on their phones.", "A mobile app"],
    ["mvp", "I have an idea, but nothing built yet.", "A first version (MVP)"],
    ["ai", "We answer the same questions all day.", "An AI assistant"],
  ]));

test("home FAQ copy", () =>
  expect(HOME_FAQS.map((f) => [f.question, f.short, f.answer])).toEqual([
    ["Who will I be talking to?", "The engineers building it.", "There are no account managers or salespeople in between, and we don't outsource the work."],
    ["I don't know what I need. Is that a problem?", "No, that's where most people start.", "Tell us what's slowing your business down, and we'll suggest what to build: a website, an app, an automation or custom software. Sometimes it's smaller than you expected."],
    ["How much will it cost?", "Agreed with you before any work starts.", "It depends on what we build, so we don't publish prices. After the first call you get a clear scope and timeline, so you know exactly what you're paying for."],
    ["How does a project start?", "With a free 30-minute call.", "After the call we send you a written plan with the scope and timeline. While we build, you see working demos regularly, so nothing is a surprise at the end."],
    ["Do you work with founders who are just starting?", "Yes.", "If you have an idea and no technical people yet, we help you decide what the first version needs and build it."],
    ["Where are you based?", "Delhi, working with clients anywhere.", "Our team is in Delhi, India. We work with businesses in India and abroad, over video calls, email and WhatsApp."],
    ["What happens after launch?", "We stay on.", "We fix issues, keep things up to date and add features as your business changes. You keep talking to the people who built it."],
  ]));
