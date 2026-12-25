import type { ServiceSlug } from "@/data/services";

export type IconKey = "automation" | "calendar" | "globe" | "phone" | "mvp" | "sparkle" | "software";

export type HeroPreview =
  | { kind: "chat"; text: string; textPhone: string }
  | { kind: "slots"; slots: string[]; selected: number }
  | { kind: "browser"; url: string; count: number; label: string; labelPhone: string }
  | { kind: "progress"; label: string; done: string }
  | { kind: "spark"; count: number; label: string; labelPhone: string }
  | { kind: "reply"; question: string; done: string; donePhone: string };

export interface HeroExample {
  id: string;
  customer: string;
  icon: IconKey;
  need: string;
  problem: { title: string; detail: string };
  type: string;
  solvedTitle: string;
  preview: HeroPreview;
}

export const HERO_EXAMPLES: readonly HeroExample[] = [
  {
    id: "trader",
    customer: "Trader",
    icon: "automation",
    need: "an automation",
    problem: { title: '"Send 20 boxes by tomorrow"', detail: "Orders on WhatsApp, typed into Excel later" },
    type: "Automation",
    solvedTitle: "Every order tracked",
    preview: { kind: "chat", text: "Your order is dispatched", textPhone: "Dispatched" },
  },
  {
    id: "clinic",
    customer: "Clinic",
    icon: "calendar",
    need: "online booking",
    problem: { title: "8 missed calls before 11 am", detail: "Appointments live in a paper register" },
    type: "Booking app",
    solvedTitle: "Patients book themselves",
    preview: { kind: "slots", slots: ["10:30", "11:00", "11:30"], selected: 1 },
  },
  {
    id: "design-studio",
    customer: "Design studio",
    icon: "globe",
    need: "a website",
    problem: { title: '"Do you have a website?"', detail: "Only an Instagram page to share" },
    type: "Website",
    solvedTitle: "Portfolio website, live",
    preview: { kind: "browser", url: "yourstudio.in", count: 3, label: "new", labelPhone: "new enquiries" },
  },
  {
    id: "field-service",
    customer: "Field service",
    icon: "phone",
    need: "a staff app",
    problem: { title: '"Job done" + a blurry photo', detail: "Office can't see what's pending" },
    type: "Staff app",
    solvedTitle: "Jobs updated from the field",
    preview: { kind: "progress", label: "Job #318", done: "Synced" },
  },
  {
    id: "founder",
    customer: "Startup founder",
    icon: "mvp",
    need: "a first version",
    problem: { title: "An idea and 43 features", detail: "Nothing to show users yet" },
    type: "MVP",
    solvedTitle: "First version, live",
    preview: { kind: "spark", count: 128, label: "sign-ups", labelPhone: "users" },
  },
  {
    id: "coaching",
    customer: "Coaching institute",
    icon: "sparkle",
    need: "an AI assistant",
    problem: { title: "63 unread: \"What's the fee?\"", detail: "Same questions, all day" },
    type: "AI assistant",
    solvedTitle: "Replies in seconds",
    preview: { kind: "reply", question: '"Class timings?"', done: "Replied ✓", donePhone: "Replied ✓ in 2 s" },
  },
];

export const SERVICE_ICON: Record<ServiceSlug, IconKey> = {
  automation: "automation",
  "custom-software": "software",
  websites: "globe",
  "mobile-apps": "phone",
  mvp: "mvp",
  ai: "sparkle",
};
