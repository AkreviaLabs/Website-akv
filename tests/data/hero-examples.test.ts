import { HERO_EXAMPLES, SERVICE_ICON } from "@/data/hero-examples";
import { findBannedPhrases } from "@/lib/content-guard";
import { allStrings } from "../helpers";

test("six examples in order", () =>
  expect(HERO_EXAMPLES.map((e) => e.customer)).toEqual(
    ["Trader", "Clinic", "Design studio", "Field service", "Startup founder", "Coaching institute"]));
test("copy is verbatim", () => {
  expect(HERO_EXAMPLES.map((e) => [e.need, e.problem.title, e.problem.detail, e.type, e.solvedTitle])).toEqual([
    ["an automation", '"Send 20 boxes by tomorrow"', "Orders on WhatsApp, typed into Excel later", "Automation", "Every order tracked"],
    ["online booking", "8 missed calls before 11 am", "Appointments live in a paper register", "Booking app", "Patients book themselves"],
    ["a website", '"Do you have a website?"', "Only an Instagram page to share", "Website", "Portfolio website, live"],
    ["a staff app", '"Job done" + a blurry photo', "Office can't see what's pending", "Staff app", "Jobs updated from the field"],
    ["a first version", "An idea and 43 features", "Nothing to show users yet", "MVP", "First version, live"],
    ["an AI assistant", "63 unread: \"What's the fee?\"", "Same questions, all day", "AI assistant", "Replies in seconds"],
  ]);
});
test("previews are verbatim", () =>
  expect(HERO_EXAMPLES.map((e) => e.preview)).toEqual([
    { kind: "chat", text: "Your order is dispatched", textPhone: "Dispatched" },
    { kind: "slots", slots: ["10:30", "11:00", "11:30"], selected: 1 },
    { kind: "browser", url: "yourstudio.in", count: 3, label: "new", labelPhone: "new enquiries" },
    { kind: "progress", label: "Job #318", done: "Synced" },
    { kind: "spark", count: 128, label: "sign-ups", labelPhone: "users" },
    { kind: "reply", question: '"Class timings?"', done: "Replied ✓", donePhone: "Replied ✓ in 2 s" },
  ]));
test("icons", () => {
  expect(HERO_EXAMPLES.map((e) => e.icon)).toEqual(["automation", "calendar", "globe", "phone", "mvp", "sparkle"]);
  expect(SERVICE_ICON).toEqual({ automation: "automation", "custom-software": "software", websites: "globe", "mobile-apps": "phone", mvp: "mvp", ai: "sparkle" });
});
test("hero examples pass the content guard", () =>
  expect(allStrings(HERO_EXAMPLES).flatMap(findBannedPhrases)).toEqual([]));
