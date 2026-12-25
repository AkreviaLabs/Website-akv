// Pure helpers that keep banned copy and unconfirmed facts out of the site.

// Built at runtime so the literal never appears in source outside data files.
export const TODO_MARKER = ["TODO", "confirm"].join(": ");

const BANNED: RegExp[] = [
  // Team size
  /\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten)[\s-]+(?:engineers?|developers?|founders?|members?)\b/i,
  /\b(?:four|4)[\s-]+people\b/i,
  /\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten)[\s-]*person\b/i,
  /\bteam of (?:(?:just|only) )?(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten)\b/i,
  /\bsmall team\b/i,
  // AI-copy words
  /\bprecision\b/i,
  /\bseamless(?:ly)?\b/i,
  /\bcutting[- ]edge\b/i,
  /\bnext[- ]gen\b/i,
  /\bworld[- ]class\b/i,
  /\bempower\w*/i,
  /\bunlock\w*/i,
  /\bsolutions?\b/i,
  /\bnot months\b/i,
  // Em dash
  /—/,
];

export function findBannedPhrases(text: string): string[] {
  const found: string[] = [];
  for (const re of BANNED) {
    const match = text.match(re);
    if (match) found.push(match[0]);
  }
  return found;
}

export function hasTodo(text: string): boolean {
  return text.includes(TODO_MARKER);
}

// Only the live production deploy hides unconfirmed copy. Preview deploys
// show it so founders can see what still needs confirming. Must be the
// literal process.env.NEXT_PUBLIC_VERCEL_ENV so Next inlines it.
export function visible(text: string): string | null {
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === "production" && hasTodo(text)) return null;
  return text;
}
