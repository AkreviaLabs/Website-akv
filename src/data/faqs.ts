// Homepage FAQ. No prices, no team size (CLAUDE.md §2, §7).
// `short` is the one-line answer shown without clicking; `answer` is the detail.

import type { Faq } from "@/data/services";

export const HOME_FAQS: readonly Faq[] = [
  {
    question: "Who will I be talking to?",
    short: "The engineers building it.",
    answer: "There are no account managers or salespeople in between, and we don't outsource the work.",
  },
  {
    question: "I don't know what I need. Is that a problem?",
    short: "No, that's where most people start.",
    answer:
      "Tell us what's slowing your business down, and we'll suggest what to build: a website, an app, an automation or custom software. Sometimes it's smaller than you expected.",
  },
  {
    question: "How much will it cost?",
    short: "Agreed with you before any work starts.",
    answer:
      "It depends on what we build, so we don't publish prices. After the first call you get a clear scope and timeline, so you know exactly what you're paying for.",
  },
  {
    question: "How does a project start?",
    short: "With a free 30-minute call.",
    answer:
      "After the call we send you a written plan with the scope and timeline. While we build, you see working demos regularly, so nothing is a surprise at the end.",
  },
  {
    question: "Do you work with founders who are just starting?",
    short: "Yes.",
    answer:
      "If you have an idea and no technical people yet, we help you decide what the first version needs and build it.",
  },
  {
    question: "Where are you based?",
    short: "Delhi, working with clients anywhere.",
    answer:
      "Our team is in Delhi, India. We work with businesses in India and abroad, over video calls, email and WhatsApp.",
  },
  {
    question: "What happens after launch?",
    short: "We stay on.",
    answer:
      "We fix issues, keep things up to date and add features as your business changes. You keep talking to the people who built it.",
  },
];
