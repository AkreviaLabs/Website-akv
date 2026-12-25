import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

function filesContaining(dir: string, needle: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...filesContaining(p, needle));
    else if (p.endsWith(".tsx") && readFileSync(p, "utf8").includes(needle)) out.push(p);
  }
  return out;
}

test("no headline still uses weight 500", () => {
  expect(filesContaining("src", "font-medium tracking-[-0.035em]")).toEqual([]);
});

test("new tokens exist", () => {
  const css = readFileSync("src/app/globals.css", "utf8");
  for (const v of ["#1b2847", "#eef3fd", "#15803d", "#c2410c"]) expect(css.toLowerCase()).toContain(v);
  expect(css).toContain(".hl-marker");
});
