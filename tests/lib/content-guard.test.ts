import { findBannedPhrases, hasTodo, TODO_MARKER, visible } from "@/lib/content-guard";
test("flags team size", () => {
  for (const s of ["We are four engineers", "a team of 4", "a 4-person studio", "our small team", "team of four"])
    expect(findBannedPhrases(s).length).toBeGreaterThan(0);
});
test("flags AI-copy words", () => {
  for (const s of ["Built with precision", "seamless", "cutting-edge", "next-gen", "world-class", "Empowering teams", "Unlock growth", "end-to-end solutions", "in weeks, not months", "fast — and reliable"])
    expect(findBannedPhrases(s).length).toBeGreaterThan(0);
});
test("passes plain copy", () => {
  expect(findBannedPhrases("We automate data entry, follow-ups and reports.")).toEqual([]);
  expect(findBannedPhrases("You'll speak with an engineer, not a salesperson.")).toEqual([]);
});
test("todo marker", () => {
  expect(TODO_MARKER).toBe("TODO: confirm");
  expect(hasTodo("TODO: confirm (8 weeks)")).toBe(true);
  expect(hasTodo("8 weeks")).toBe(false);
});
test("flags wider team-size phrasings", () => {
  for (const s of ["five engineers", "3 developers", "two founders", "a team of just 4", "a three-person crew"])
    expect(findBannedPhrases(s).length).toBeGreaterThan(0);
});
test("allows client-problem counts", () => {
  expect(findBannedPhrases("two people spend all day on data entry")).toEqual([]);
  expect(findBannedPhrases("a group of 10+ companies")).toEqual([]);
});

describe("visible", () => {
  afterEach(() => vi.unstubAllEnvs());
  test("production hides marked text, keeps plain text", () => {
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "production");
    expect(visible(`${TODO_MARKER} (8 weeks)`)).toBeNull();
    expect(visible("8 weeks")).toBe("8 weeks");
  });
  test("preview keeps marked text", () => {
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "preview");
    expect(visible(`${TODO_MARKER} (8 weeks)`)).toBe(`${TODO_MARKER} (8 weeks)`);
  });
  test("undefined env keeps marked text even when NODE_ENV is production", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "");
    expect(visible(TODO_MARKER)).toBe(TODO_MARKER);
  });
});
