vi.mock("next/font/google", () => ({
  Geist: () => ({ variable: "x" }),
  Geist_Mono: () => ({ variable: "y" }),
}));
vi.mock("@vercel/analytics/react", () => ({ Analytics: () => null }));
vi.mock("@/app/globals.css", () => ({}));

import { metadata } from "@/app/layout";
import { findBannedPhrases } from "@/lib/content-guard";

test("metadata passes guard and drops old positioning", () => {
  const text = JSON.stringify(metadata);
  expect(findBannedPhrases(text)).toEqual([]);
  expect(text).not.toMatch(/offline-first/i);
  expect(text).not.toMatch(/precision/i);
});

test("title template appends the brand once", () => {
  const title = metadata.title as { default: string; template: string };
  expect(title.default).toBe("Akrevia | Software that makes running your business easier");
  expect(title.template).toBe("%s | Akrevia");
});
