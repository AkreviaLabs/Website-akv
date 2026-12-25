import { findLaunchBlockers } from "../../scripts/check-launch.mjs";
const env = { NEXT_PUBLIC_CAL_LINK: "akrevia/intro", NEXT_PUBLIC_WHATSAPP_NUMBER: "919999999999", CONTACT_TO_EMAIL: "a@akrevia.in", CONTACT_FROM_EMAIL: "site@akrevia.in", RESEND_API_KEY: "re_x" };
test("clean", () => expect(findLaunchBlockers({ files: [{ path: "src/data/x.ts", content: "ok" }], env })).toEqual([]));
test("todo blocks", () => expect(findLaunchBlockers({ files: [{ path: "src/data/x.ts", content: '"TODO: confirm"' }], env })[0]).toContain("src/data/x.ts"));
test("missing env blocks", () => expect(findLaunchBlockers({ files: [], env: { ...env, NEXT_PUBLIC_CAL_LINK: undefined } }).join()).toContain("NEXT_PUBLIC_CAL_LINK"));

import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

function collect(dir: string, root: string): { path: string; content: string }[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = join(dir, e.name);
    if (e.isDirectory()) return collect(full, root);
    return /\.(ts|tsx|mdx)$/.test(e.name)
      ? [{ path: relative(root, full).split("\\").join("/"), content: readFileSync(full, "utf8") }]
      : [];
  });
}

test("real src: only data files can block a launch", () => {
  const root = process.cwd();
  const blockers = findLaunchBlockers({ files: collect(join(root, "src"), root), env });
  expect(blockers.filter((b) => !b.startsWith("src/data/"))).toEqual([]);
});

test("no source comment carries the marker literal", () => {
  const root = process.cwd();
  for (const f of collect(join(root, "src"), root))
    for (const line of f.content.split("\n"))
      if (line.includes("TODO: confirm")) expect(line.trim().startsWith("//") || line.trim().startsWith("*")).toBe(false);
});
