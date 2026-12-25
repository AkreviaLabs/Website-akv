# Akrevia homepage redesign: design

Date: 2026-12-25 · Branch: `rishabraj` (uncommitted; the founders commit and push themselves) · Builds on: `docs/superpowers/specs/2026-12-25-site-rebuild-design.md` (the "rebuild spec"). Where the two disagree, this document wins for the homepage and the site-wide spacing and type rules listed in §6.

Reference mockup (approved by Rishab Raj, founder): `.superpowers/brainstorm/227620-1798150122/content/hero-a-interactive.html` (source copy: open it in a browser; desktop is shown at 80% zoom, phone at real size). The builder should open it before starting. It is the source of truth for the hero's look, copy and behaviour. It is a throwaway HTML file and is not production code.

---

## 1. Intent and why

The rebuilt site (rebuild spec) shipped to a preview and the founders rejected the homepage: "so much blank space", "feels empty", "no message to the user", "UI/UX not considered". Screenshots confirmed it: the hero was a headline in the left 40% of the screen with nothing on the right, every section was mostly padding (≈150px above and below), text was small and faded, and the situation picker hid the message behind a click.

The reference the founders like (milodrive.com/orbit) is minimal because **one strong picture carries the message**, not because it is empty. So the redesign gives the homepage a picture that says what Akrevia does before the visitor reads anything:

> A business owner sees a problem like theirs, sees us work out what it needs, and sees it solved, in the same spot.

That is the positioning (CLAUDE.md §4: "we work out what to build, then build it") made visible, for any kind of business.

## 2. Goals, non-goals, anti-goals

**Goals**
- In about 5 seconds on a phone, a visitor understands: they bring a problem, Akrevia works out whether it needs a website, app, automation, custom software or AI, and builds it.
- Every visitor, whatever their business, sees a problem close to theirs (six kinds of business shown).
- Proof (real, anonymised work) appears right after the hero, without hunting.
- The page feels full and deliberate, not empty: tighter spacing, bigger and darker text, every section makes one point.
- The hero looks like part of the same site as every section below it (same cards, borders, radii, type, colours).

**Non-goals**
- Redesigning the situation pages, Work, Team, Contact or Blog layouts. They only inherit the site-wide spacing and type changes in §6.
- New brand colours, fonts or logo.
- Real screenshots and timelines. Those are founder inputs (§9); the design must work before they arrive.

**Anti-goals (failure even if it "works")**
- Anything that reads as AI-generated: slogans, abstract graphics, fake consoles, gradients, glows.
- Fake proof: illustrative examples presented as real clients, invented numbers outside clearly labelled examples, fake screenshots of client work.
- Tabs or extra sections that make the visitor choose before they understand (the founders rejected a tabbed version as "overwhelming").
- Showing or implying team size, or showing prices.
- Motion that is flashy, loops forever, or blocks reading.

## 3. Constraints

- Everything in CLAUDE.md applies (voice rules, proof rules, no team size, no prices, palette C, Geist, light theme only, mobile-first, fast on a mid-range Android on 4G).
- **Headline is fixed, verbatim:** "We make running your business easier with software." with "easier" highlighted. A founder chose it because it does not narrow the market. Do not reword it.
- Next.js 16 App Router (read `node_modules/next/dist/docs/` before Next-specific code), React 19, Tailwind v4, existing `motion` dependency, lucide icons. **No new runtime dependencies.**
- All copy lives in typed files under `src/data/`. The content guard (`src/lib/content-guard.ts`) must pass on every new string.
- Never `git commit` or `git push`. No Claude attribution anywhere.

## 4. Approaches considered

For the hero picture, three were mocked up and compared on desktop and phone:

| | Approach | Trade-off | Outcome |
|---|---|---|---|
| A | **Before → after**: everyday business problems turn into their software fixes | Strongest recognition ("that's my day"), says our exact promise, distinctly ours. Needs careful copy to stay broad. | **Chosen** |
| B | **Real work, shown big**: framed screenshots of shipped projects | Most believable for referral visitors, but needs real screenshots, anonymised screens look alike, and it says "we build things" rather than "bring us the problem". | Used further down as the proof section |
| C | **Isometric "business district"** connected to a central system | Pretty and clear, but closest to milodrive's signature look, abstract, and the most work. | Dropped |

Option A then went through rounds with the founder:
- A tabbed "pick your business" section was rejected as overwhelming. Instead, six example cards each turn into their own fix in the same spot.
- A middle step was added ("Needs a website", "Needs an automation", …) with a 3-step rail, to show that working out *what* to build is our job.
- A tidy-up pass made it calm and consistent with the rest of the site, and Before / After tabs replaced a Replay button.
- A final pass added interaction: flip any single card, a connector diagram into an "A" hub during the middle step, small previews of the fix in each solved card, and count-up numbers.

## 5. The homepage, top to bottom

Order (decided): **hero → recently built strip → our work → what we build → how it works → FAQ → closing band**.

### 5.1 Hero

**Layout.** Desktop (≥1024px): two equal columns, 56px gap, vertically centred; text left, stage (the picture) right. Padding about 64px top, 48px bottom below the navbar. Below 1024px: one column, stage under the reassurance line, 28px above it.

**Left column (copy in `src/data/site.ts`):**
- No eyebrow label above the headline (removed at the founder's request; the headline and subhead already say what we do).
- H1: "We make running your business easier with software." 56px desktop / 36px phone, weight 600, line-height ~1.04, tracking −0.035em, `#00246B`, balanced wrapping. "easier" gets a **marker highlight**: a sky (`#CADCFC`) band behind the lower part of the word (roughly 60%–90% of the line height), not a box.
- Subhead: "Tell us how your business runs today. We work out what it needs, whether that's a website, an app, an automation or AI, and build it." 18px desktop / 16.5px phone, line-height 1.6, dark text (`#1B2847`), max ~30em.
- Buttons: **Book a free 30-min call** (primary, navy) and **WhatsApp us** (secondary, white with border and a small WhatsApp-green dot). 48px tall; full width and 52px tall on phones, stacked. Existing `BookCallLink` / `WhatsAppLink` components and their fallbacks are reused unchanged.
- Reassurance line under the buttons, two items each with a small green check: "Free, no obligation" and "You talk to an engineer, not a salesperson". Stacked on phones.

**The stage (right column).** A white card: 1px border (navy at ~9%), radius 20px, padding 16px (12px on phones), soft shadow. Inside, top to bottom:

1. **Top row.** Left: "Illustrative examples" (phone: "Examples") followed by a hint in `#2F63C9`: "· Hover a card to compare" on devices that hover, "· Tap a card" on touch devices. Right: a segmented **Before / After** control (pill group on the page background; selected button white with a hairline; a small red dot before "Before", green dot before "After").
2. **Six example cards** in a 2×3 grid: 48px column gap (24px on phones) so the connector diagram fits between columns, 10px row gap. Card height ~120px desktop / ~118px phone. Each card has three faces stacked in the same spot:
   - **Problem face:** page-background fill, dashed border, radius 12px. Top row: customer type (small, muted) and an orange-red "Problem" flag with a dot. Then a one-line title (14.5px, weight 600, navy) and a one-line detail (12.5px, muted). On phones the flag and detail are hidden.
   - **Diagnosis face:** the problem face dims and blurs slightly, a short light sweep passes across the card, and a white pill appears in the centre: navy circle icon + "Needs" (muted) + what it needs ("Needs a website").
   - **Solved face:** white, border, a 3px `#2F63C9` accent on the left edge. Top row: a type tag pill (icon + type, sky-50 background) and a green "✓ Solved". Then the one-line title and a **mini preview** of the fix (one row, ~26px tall) instead of a detail line. On phones the "Solved" mark is hidden and previews use shorter text.
3. **Connector diagram.** Between the two columns: an "A" hub (36px navy circle, white "A", white ring; 24px on phones) at the centre of the grid, with six curved lines from the inner edge of each card to the hub. Lines are computed from the real card positions and redrawn on resize.
4. **The rail.** Under a hairline: three numbered steps joined by a track: **1 You tell us the problem · 2 We work out what it needs · 3 We build it**. The active step is filled navy with a soft sky ring; past steps are filled; the track fills to 50% at step 2 and 100% at step 3.

**The six examples (copy is decided; put it in `src/data/` as typed data, one entry each).**

| Customer | Icon | Needs | Problem title | Problem detail | Type tag | Solved title | Mini preview (desktop) | Mini preview (phone) |
|---|---|---|---|---|---|---|---|---|
| Trader | automation | an automation | "Send 20 boxes by tomorrow" (with quotes) | Orders on WhatsApp, typed into Excel later | Automation | Every order tracked | Chat bubble: "Your order is dispatched ✓✓" | Bubble: "Dispatched ✓✓" |
| Clinic | calendar | online booking | 8 missed calls before 11 am | Appointments live in a paper register | Booking app | Patients book themselves | Time slots: 10:30 · **11:00 ✓** (selected, navy) · 11:30 | Only "11:00 ✓" |
| Design studio | globe | a website | "Do you have a website?" | Only an Instagram page to share | Website | Portfolio website, live | Browser bar "yourstudio.in" + pill "3 new" | Pill "3 new enquiries" |
| Field service | phone | a staff app | "Job done" + a blurry photo | Office can't see what's pending | Staff app | Jobs updated from the field | "Job #318" + progress bar + green "Synced" | Bar + "Synced" |
| Startup founder | pen/rocket | a first version | An idea and 43 features | Nothing to show users yet | MVP | First version, live | Rising sparkline + "128 sign-ups" | Shorter sparkline + "128 users" |
| Coaching institute | sparkle | an AI assistant | 63 unread: "What's the fee?" | Same questions, all day | AI assistant | Replies in seconds | Bubble "Class timings?" + green "Replied ✓" | "Replied ✓ in 2 s" |

These are **illustrative, not clients**, which is why the stage is labelled "Illustrative examples". The numbers in them (8, 43, 63, 3, 128, #318) are part of the illustration and must never be reused as claims elsewhere on the site.

**Behaviour.**
- **States:** each card is `problem`, `diag` or `solved`. The stage's overall phase is `diag` if any card is diagnosing, `solved` if all are solved, otherwise `problem`.
- **First play:** when the stage is at least half in view (immediately on desktop; on phones, when the visitor scrolls to it), show Before for ~2s, then switch the control to After and the rail to step 2, then each card in turn (≈420ms apart) goes to `diag`, and ≈850ms later to `solved`. When the last card is solved, the rail moves to step 3. It plays **once** and rests on the solved state. It never loops.
- **Before / After control:** Before stops any running sequence and shows all problems (rail step 1). After plays the sequence above from the problems (ignored if already fully solved).
- **Rail steps** are buttons: step 1 shows all problems, step 2 all diagnoses, step 3 all solved; the control follows (Before for step 1, After otherwise).
- **Flip one card:** on hover-capable devices, hovering a card shows its other side (solved → problem, problem → solved) and dims the other five to ~45%; leaving restores it. On touch devices, tapping toggles the same thing; tapping another card moves it; pressing Before clears it. A card that is mid-diagnosis does not flip. Keyboard users get the same via focus and Enter/Space (see Accessibility).
- **Connector diagram:** hidden in the problem phase. In `diag` the hub fades and scales in with a soft pulsing ring, and the lines appear as sky-blue (`#8AB6F9`) dashes flowing towards the hub. In `solved` the lines become solid, light sky (`#CADCFC`) and stay; the pulse stops.
- **Solved details:** when a card becomes solved, its numbers count up from 0 (~700ms, ease-out), its progress bar fills, and its sparkline draws in.

**Motion limits (an approved exception to the site's "quiet" rule, for this stage only):** crossfades with a 4px rise (~350ms), a slight blur on a diagnosing card, one light sweep per card, flowing dashes and a pulse only while diagnosing, count-ups, bar fill and line draw once per solve. Nothing else on the page gets these effects. **`prefers-reduced-motion`:** the stage renders straight in the solved state with the rail on step 3; no sweep, blur, flow, pulse, count-up or draw; Before / After and the rail still switch states instantly; flipping a card still works, without animation.

**Accessibility.**
- The Before / After control is a pair of toggle buttons with `aria-pressed` (or a labelled tablist); the rail is a labelled group of buttons.
- Each card is keyboard-focusable and flips on focus or Enter/Space, with an accessible name such as "Trader example. Problem: orders on WhatsApp, typed into Excel later. Solved: every order tracked." The faces that are not visible are hidden from assistive tech. Focus rings follow the site's focus style.
- Text contrast meets WCAG AA (body ≈14:1 already; muted text on white must stay ≥4.5:1).
- The stage works without JavaScript by rendering in the solved state (server-render solved; the client sequence takes over after hydration).

**Performance.** CSS transitions plus a small client component; no new libraries and no canvas. Only the stage is a client component; the text column stays server-rendered. Re-measure the connector lines with a `ResizeObserver`, not on every frame. Clear every timer on unmount.

### 5.2 Recently built strip

Directly under the hero, a single white card: the label "Recently built" (muted) followed by three links, each with a small arrow that nudges right on hover: **CRM for a group of 10+ companies → · Field app that works offline → · Stock sync across warehouses →**. These are the three featured real projects (`group-company-crm`, `field-ops-crm`, `inventory-sync`) and link to their entries on `/work`. Short labels live in `src/data/projects.ts` (a new optional `shortTitle` field). One line on desktop; stacked on phones.

### 5.3 Our work (proof)

Label "Our work", H2 "Things we've built for businesses like yours.", lead "Client names stay private. The problems and results don't." Then three cards (the featured projects), each:
- a framed, blurred **real** screenshot (laptop frame for web projects, phone frame for the field app) **if one exists**; if not, the card has no image block at all (never a fake UI or stock image);
- a small "Was:" line saying what it replaced (from project data, e.g. "Was: ten sets of spreadsheets");
- the plain title, one line on what changed, and the type of work plus timeline (timeline hidden in production while it is `TODO: confirm`);
- then "See all work →" under the grid.

Three columns on desktop, one on phones.

### 5.4 What we build (my call)

The old "What's going on in your business?" chip picker is **removed**: the hero now shows the six situations, and a second tabbed control repeats it and adds a click before the message (the founders called tabs overwhelming). But visitors still need a direct way into each of the six situation pages (and Google needs the internal links), and this is where typical timelines live. So:

Label "What we build", H2 "Whatever it turns out to need, we build it." *(placeholder; founder sign-off, see §9)*. Six plain link tiles in a 3×2 grid (2 columns on tablet, 1 on phones), each: the same icon used in the hero, the situation name from `services.ts` (`chipLabel`), its one-line `summary`, "Usually X–Y weeks" (from `timeline`, hidden in production while unconfirmed), and an arrow; the whole tile links to `/services/<slug>`. No tabs, no selected state.

### 5.5 How it works

Keep the four steps from the rebuild spec (free call → plan and timeline → regular demos while we build → launch and ongoing support), restyled with the new spacing and type: four numbered cards in a row on desktop, stacked on phones. The step-1 card carries a small **Book a free 30-min call** link.

### 5.6 FAQ and closing band

Unchanged in content from the rebuild spec. They inherit the new spacing and type.

## 6. Site-wide changes this brings (apply everywhere, not just the homepage)

These fix the "empty" feel across the site and keep every page consistent with the new hero:
- **Section spacing:** the shared `Section` padding drops from `py-20 md:py-28` (80/112px) to about **56px on phones and 72px on desktop**.
- **Headlines:** weight **600** (was 500), tracking −0.035em. H2 about 40px desktop / 28px phone.
- **Body text:** 18px lead paragraphs in dark text `#1B2847` (new token, "text"); muted text stays `#45547A`. Nothing important in light grey.
- **Highlight style:** the marker band described in §5.1 replaces the rounded box highlight wherever a headline highlights a word.
- **Buttons:** 48px tall (52px full-width on phones), primary darkens slightly on hover, secondary border turns sky on hover.
- **Colours:** palette C is unchanged. Add `#1B2847` (text) and `#EEF3FD` (sky-50, soft fills) as tokens. Green `#15803D` is allowed only for "solved / done" checks; the orange-red `#C2410C` only for the hero's "Problem" flag and the Before dot.

CLAUDE.md §8 is updated to match once this document is approved.

## 7. Data and components (the parts of the how that are decided)

- `src/data/site.ts`: headline (unchanged; the eyebrow label was removed at the founder's request), highlight word, new subhead, reassurance lines.
- New typed data for the six hero examples (in `src/data/`), with fields for customer, icon key, need, problem title/detail, type, solved title, and the preview (a small discriminated union per preview kind: chat bubble, time slots, browser + count, progress, sparkline + count, question + replied), with desktop and phone text where they differ.
- `src/data/projects.ts`: optional `shortTitle` and `was` fields for the three featured projects.
- Replace `src/components/home/hero.tsx` with the new hero (server text column + client stage component). Remove `situation-picker.tsx` and its homepage section and tests; add the "What we build" tiles.
- Update `src/components/layout/section.tsx`, global type and colour tokens in `src/app/globals.css`.
- Tests: the existing suite stays green; add tests for the stage (renders solved without JS / reduced motion, Before shows problems, After ends solved, rail steps set states, card flip toggles and is keyboard reachable, content guard passes on all hero copy, no team size, no prices).

## 8. Left to the builder

- Exact icon choices from lucide that match the six icon keys.
- Exact easing curves, shadow values and breakpoint details within the values above.
- How the stage is split into components and how state is held (reducer, state machine or plain state).
- How the hint text detects hover capability (a `(hover: hover)` media query is fine).
- Whether "Recently built" links go to anchors on `/work` or to project pages, if those exist.

## 9. Inputs needed from the founders

- **Real, blurred screenshots** of the three featured projects (and a phone screenshot for the field app). Until then, the work cards show no image.
- **Confirmed "Was:" lines and timelines** for those projects and for the six situations.
- **"What we build" heading** (placeholder above) needs a founder read, like every headline.
- **Headline and subhead sign-off:** Rishab approved the headline and the hero mockup. Whether that counts as the founders' sign-off (`site.heroApproved`, which blocks production while it says `TODO: confirm`) is the founders' call; this design does not change the flag.
