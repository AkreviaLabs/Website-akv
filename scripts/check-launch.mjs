import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const TODO_MARKER = ["TODO", "confirm"].join(": ");

const REQUIRED_ENV = [
  "NEXT_PUBLIC_CAL_LINK",
  "CONTACT_TO_EMAIL",
  "CONTACT_FROM_EMAIL",
  "RESEND_API_KEY",
];

export function findLaunchBlockers({ files, env }) {
  const blockers = [];
  for (const file of files) {
    if (file.content.includes(TODO_MARKER)) {
      blockers.push(`${file.path}: contains "${TODO_MARKER}"`);
    }
  }
  for (const name of REQUIRED_ENV) {
    if (!env[name]) blockers.push(`Missing env var ${name}`);
  }
  return blockers;
}

function collectFiles(dir, root) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectFiles(full, root));
    else if (/\.(ts|tsx|mdx)$/.test(entry.name)) {
      out.push({
        path: relative(root, full).split("\\").join("/"),
        content: readFileSync(full, "utf8"),
      });
    }
  }
  return out;
}

const isMain = process.argv[1] === fileURLToPath(import.meta.url);

if (isMain && process.env.VERCEL_ENV === "production") {
  const root = process.cwd();
  const blockers = findLaunchBlockers({
    files: collectFiles(join(root, "src"), root),
    env: process.env,
  });
  if (blockers.length > 0) {
    console.error("Launch check failed:\n" + blockers.map((b) => `  - ${b}`).join("\n"));
    process.exit(1);
  }
}
