@AGENTS.md

# Akrevia website: project rules

This is the website for **Akrevia** (Akrevia Labs LLP, Delhi, akrevia.in), an AI-native software agency. The site has one job: **turn the people who visit into paid work.** Every decision about copy, layout, motion or code answers to that.

Read this whole file before changing anything a visitor will see.

---

## 1. Current status (Dec 2026)

- The live site was built quickly and **reads as AI-generated**: generic slogans ("Software built with precision"), an "offline-first specialty" the agency no longer leads with, decorative visuals (animated grid, fake console, orbiting tech logos) and no clear direction.
- **A full rebuild is planned.** It keeps the infrastructure (Section 9) and rewrites every visible section from the foundation below.
- The rebuild's design is **approved** (Section 8, full spec in `docs/superpowers/specs/2026-12-25-site-rebuild-design.md`). Work happens on the `rishabraj` branch (the founders commit and push themselves; never to `main` directly). `TODO: confirm` placeholders must never reach production.
- Until the rebuild, do not polish the old sections. They are being replaced.

---

## 2. Who we are

| Person | Role |
|---|---|
| Prateek Kumar | Systems, Backend and Applied AI Engineer |
| Kumar Gautam | Full-stack Developer |
| Rishab Raj | Full-stack AI Engineer |
| Kshitiz Singh | DevOps |

Clients talk directly to the engineers who build their software: no account managers, no outsourcing, no hand-offs.

**Never show or state team size on the site.** No "four engineers", "a team of 4", headcounts or "small team" lines, anywhere: copy, metadata, alt text, blog. (Founders' decision, Dec 2026.) Equally, never imply we are bigger than we are (no fake departments, offices or headcount claims).

---

## 3. Who the site is for and how they arrive

**Audience:** any business owner, in any industry, with a problem software could fix. That includes shop owners, service businesses, groups of companies, and founders who need an MVP. We do not narrow by industry or by service. The goal is paid work, whatever the category.

**How they arrive (in priority order):**
1. **Referrals and our own outreach**: LinkedIn, email, cold calls. These visitors already know our name. They are checking us out, often **on a phone, in under a minute**, asking "is this real, and is it worth a call?"
2. **Google search.** People with a specific need ("custom CRM for my business", "MVP development", "automate WhatsApp orders").

**What this means for the site:**
- The homepage **confirms trust fast**. It is not an essay that educates.
- **Design mobile-first.** Most outreach links are opened on phones.
- Pages for specific needs (one per common problem) serve Google **and** act as links to send in outreach. A cold message about automation should link to a page about automation.

---

## 4. Positioning: the foundation

**What we sell is working out what to build, then building it.**

Most agencies make the client decide first ("we build apps", "we build websites"). Most business owners don't know what they need. They only know the work is heavy. Akrevia takes that decision off them: they bring the problem, we decide whether the answer is a website, a mobile app, an AI tool, custom software or a simple automation, then we build it.

In the founders' own words:
> "We help your business improve efficiency and ease your workload. We solve your business problem, whatever you need in the end: a website, a mobile app, AI, custom software or anything else. We make everything easy with software."

**Why pick us (the moat):**
- **Judgment about *what* to build.** Engineers across backend, applied AI, full-stack and DevOps recommend the right solution, including "you don't need an app, a small automation does it." That honesty is what earns referrals.
- **Direct access.** You talk to the person writing the code.
- **Speed from AI.** AI is how we ship fast. It is a *reason to believe us*, not the headline. Business owners buy outcomes, not tools.

### What we build
- Websites and web apps
- Mobile apps (Android / iOS / cross-platform)
- MVPs for founders
- Custom business software: CRMs, internal tools, dashboards, inventory, ops systems
- Business automation (cutting manual work, connecting existing tools)
- AI features and products built on third-party AI models: chat and support bots, document handling, agents, workflow automation

### What we do NOT build (never claim it)
- Custom-trained or fine-tuned-from-scratch AI models / our own foundation models
- Anything we can't deliver ourselves. Don't overclaim scale, certifications, or 24/7 support teams.

---

## 5. Voice and copy rules

The founders' test: **if it sounds generic or AI-generated, it's wrong**, even when it's grammatical and "on message". Reference for tone: timebasehq.com (plain, specific, honest).

### Do
- **Write plain facts, not slogans.** Say what we do and who does it, the way you'd say it out loud.
- **Be specific.** Numbers, timelines, real (anonymised) project details. Specific copy feels human; abstract copy feels AI-made.
- **Use the visitor's problems, in their words** ("orders are all over WhatsApp and Excel"), not our service categories.
- Address the visitor as "you" and ourselves as "we". Short sentences. **English only, written for an international reader:** we also target foreign clients, so no Hindi or Hinglish, and no India-only terms (GST, lakh, ₹, "sir"). Widely known product names like WhatsApp are fine.

### Don't
- **The swap test:** if a line would still be true with a competitor's name in place of "Akrevia", rewrite it.
- No AI-copy formulas: "X, not Y" contrasts ("in weeks, not months"), a rhetorical question followed by a punchy answer, triplets of abstract nouns, "Empowering…", "Unlock…", "Seamless…", "cutting-edge", "next-gen", "precision", "world-class", "solutions".
- No tech-stack showing off up front. Visitors don't care about Go or Postgres until they trust us.
- No pain-heavy fear copy. Confident and calm, not salesy.
- No em-dash-heavy writing.

**Homepage headline is fixed:** "We make running your business easier with software." (chosen by a founder because it doesn't narrow the market; don't reword it). Other headlines: several drafts were rejected for sounding generic, so don't ship one without the founders reading it.

---

## 6. Proof and trust rules

- **The projects are real, but clients cannot be named.** Use anonymised case studies with specifics: the type of business (e.g. "a group of 10+ companies"), the problem, what we built, how long it took, what changed, and blurred or redacted screenshots where possible.
- **Never make up numbers, clients, testimonials, logos or results.** If a figure isn't confirmed by the team, leave a clearly marked placeholder (`TODO: confirm with team`), never a plausible-looking guess.
- **Show the people:** names, roles, LinkedIn links, and photos, framed as "who you'll work with" and never as a headcount. Decided: one face in the homepage closing band, and full names, roles and LinkedIn profiles on a separate `/team` page with no count.
- No fake logo walls, award badges or "trusted by 100+ companies" lines.

---

## 7. Conversion rules

- **Primary action:** book a **free 30-minute call** through an embedded calendar (Cal.com), where we look at how their business runs and tell them honestly what software would help, even if it's not us. Keep the friction low ("Free · 30 min · No pitch" style microcopy is in line with the voice).
- **Secondary action:** **WhatsApp.** Many Indian business owners prefer it to forms. Email stays available.
- The main action is visible without scrolling on mobile and repeats at the end of every page.
- **Timelines: yes.** Show typical timelines (e.g. "usually X–Y weeks") once confirmed by the team.
- **Prices: no.** Do not show prices or price ranges for now.
- Forms ask for the minimum: name, contact, what's slowing them down. Nothing else is required.

---

## 8. Design direction (decided Dec 2026)

Full design: `docs/superpowers/specs/2026-12-25-site-rebuild-design.md`, updated by `docs/superpowers/specs/2026-12-25-homepage-redesign-design.md` (approved Dec 2026; it wins for the homepage, spacing and type). Together they are the source of truth for pages and behaviour. The essentials:

- **Look: crisp minimal, never empty.** Minimal means one strong picture carries the message (milodrive.com/orbit), not blank space. The first rebuild was rejected for too much empty space, small faded text and no message. Section padding is about 56px on phones / 72px on desktop; every section makes one point.
- **Palette C, navy + sky. Light theme only.**
  | Role | Hex |
  |---|---|
  | Background | `#F6F8FD` |
  | Cards / panels | `#FFFFFF` |
  | Ink: text, primary buttons, dark sections | `#00246B` |
  | Body text | `#1B2847` |
  | Muted text | `#45547A` |
  | Soft fills (sky-50) | `#EEF3FD` |
  | Highlight behind key words, soft bands | `#CADCFC` |
  | Buttons on navy, small accents (never text on light backgrounds) | `#8AB6F9` |
  | Labels, links, timelines on light backgrounds | `#2F63C9` |
  | Borders | `#00246B` at 12–15% opacity |
  One accent family only. No gradients, glows or extra colours, except: green `#15803D` only for "solved / done" checks, and orange-red `#C2410C` only for the hero's "Problem" flag and Before dot. Cream + orange was rejected as generic and AI-looking, so don't drift back to it.
- **Type: Geist.** Headlines weight 600, tight tracking (about −0.035em), large (hero 56px / 36px phone, H2 about 40px / 28px). Lead text 18px in body colour. At most one highlighted word per headline, shown as a sky marker band behind the lower part of the word (not a box). No decorative mono labels.
- **Motion: quiet.** Gentle fade-ups on entering view (6–10px, 0.5–0.6s, ease-out, play once). About 0.2s crossfades for interactive swaps. No springs, blur, text reveals or underline sweeps. Respect `prefers-reduced-motion`. **One approved exception:** the homepage hero picture (see the homepage redesign spec) may use its card crossfades, slight blur, one sweep, flowing connector lines and hub pulse while diagnosing, and count-ups; it plays once and rests on the solved state, and renders solved instantly with reduced motion. The homepage "How it works" stack (spec `docs/superpowers/specs/2026-12-25-how-it-works-stack-design.md`) may lift its layers (~0.6s) and fill a progress line under the active step; it loops through the steps while in view (founder request, Dec 2026), pauses on hover over the list and while off screen, and does not autoplay with reduced motion.
- **Real visuals only:** redacted screenshots of real work and one real founder photo in the closing band. No stock, abstract graphics, tech-logo clouds or fake consoles.
- **Homepage order:** hero (headline + Book a call + WhatsApp, and the interactive before → after picture: six example businesses, each problem → "Needs …" → solved, with a 3-step rail) → "Recently built" strip → our work (anonymised real projects) → what we build (six link tiles to the situation pages) → how it works (interactive layered stack: "What happens after you book a call.") → FAQ → navy closing band ("You'll speak with an engineer, not a salesperson."). The old situation chip picker is removed.
- **Six situation pages** at `/services/<slug>`: automation, custom-software, websites, mobile-apps, mvp, ai.
- **Team:** one face in the closing band. Names, roles and LinkedIn profiles go on `/team` (footer link). No row of photos that reveals headcount.
- **Fast on a mid-range Android phone on 4G.**
- **To be removed:** `ShapeGrid`, `HeroConsole`, `TechStackOrbit` / orbiting circles, `OfflineSequence`, `ProcessTimeline` visuals, rough-notation highlighters, theme toggle, offline-first as a headline specialty.

---

## 9. Technical notes

- **Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, `motion` for animation, lucide icons.** This Next.js version has breaking changes. Read `node_modules/next/dist/docs/` before writing Next-specific code (see AGENTS.md).
- **Structure:** all copy lives in typed files under `src/data/` (`services.ts`, `projects.ts`, `team.ts`, `faqs.ts`, `site.ts`, `hero-examples.ts` for the six homepage hero examples). Homepage sections live in `src/components/home/`; the hero picture is `hero-stage.tsx`, with its behaviour in the pure reducer `hero-stage-state.ts` and styles in `hero-stage.module.css`. Routes: `/`, `/services/[slug]` (six situations, `dynamicParams = false`), `/work`, `/team`, `/contact`, `/blog`. Contact form server action: `src/app/actions/contact.ts` (Resend; mocks when `RESEND_API_KEY` is unset). MDX blog: `src/content/blog`, `src/lib/mdx.ts`.
- **Environment variables** (see `.env.example`): `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_CAL_LINK` (Cal.com link, e.g. `akrevia/intro`), `NEXT_PUBLIC_WHATSAPP_NUMBER` (optional override; by default WhatsApp uses the Sales number in `site.phones` in `src/data/site.ts`, and an empty value hides WhatsApp), `NEXT_PUBLIC_ANALYTICS_EVENTS` (set to `1` to send CTA events). When the Cal link is unset, the site hides that CTA and falls back to the form and email.
- **Content guard:** `src/lib/content-guard.ts` blocks banned phrases (tested). Unconfirmed facts are the literal `TODO: confirm`; `visible()` hides them in production.
- **Launch check:** `scripts/check-launch.mjs` runs as `prebuild` and, when `VERCEL_ENV=production`, fails the build while any `TODO: confirm` remains anywhere in `src/` (the check scans every .ts, .tsx and .mdx file there, so keep the literal out of comments; only data files should hold it) or required env vars are missing. Run it by hand with `VERCEL_ENV=production node scripts/check-launch.mjs`.
- **Scripts:** `npm run dev`, `npm run build`, `npm run lint`, `npm test` (Vitest + React Testing Library, tests in `tests/` mirroring `src/`).
- Keep the `@AGENTS.md` line at the top of this file. `next dev` regenerates AGENTS.md.
