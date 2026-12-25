# Akrevia website rebuild: design

Date: 2026-12-25
Status: draft for founders' approval
Read with: `CLAUDE.md` (positioning, voice, proof, conversion rules). This document does not repeat those rules. It decides the pages, look, motion and behaviour of the rebuilt site.

---

## 1. Intent and why

Akrevia is a new AI-native software agency with no client base beyond a few referral projects. The site's single job is **turning visitors into booked calls, and then paid work.**

Visitors arrive mostly from **referrals and the founders' own outreach** (LinkedIn, email, cold calls), and secondly from **Google search**. Referral and outreach visitors already know the name and are checking us out on a phone, in under a minute. Search visitors arrive with a specific problem and need to see themselves on the page.

The current site reads as AI-generated: generic slogans, decorative visuals, a niche ("offline-first") the agency doesn't lead with, and nothing a visitor can act on quickly. The rebuild fixes that from the foundation in `CLAUDE.md`: **we take the decision of *what* to build off the business owner. They bring the problem; we work out whether the answer is a website, app, automation, AI tool or custom software, and build it.**

## 2. Goals, non-goals, anti-goals

**Goals**
- A visitor on a phone understands what Akrevia does and can book a call within one screen.
- Every common business situation has a page that ranks on Google and can be linked from a cold message.
- Proof (real, anonymised work with timelines) appears early and feels specific.
- The site feels human and specific, not AI-generated (see the voice rules in `CLAUDE.md` §5).

**Non-goals (for this rebuild)**
- Prices or price ranges (founders' decision: timelines only).
- A client portal, blog redesign, multi-language support, or a CMS.
- Industry-specific landing pages (the audience is any business).

**Anti-goals: these would be failures even if the site "works"**
- Showing or implying team size anywhere ("four engineers", a row of four photos, "small team").
- Made-up numbers, clients, testimonials or logos.
- Copy that passes the "swap test" (still true with a competitor's name in it).
- Flashy or decorative motion; anything that slows a mid-range Android phone on 4G.
- A "Book a call" path with more steps than necessary.

## 3. Constraints

- Stack stays: Next.js 16 App Router (breaking changes, so read `node_modules/next/dist/docs/` first), React 19, TypeScript, Tailwind v4, `motion`, shadcn / Base UI, lucide icons. Deployed on Vercel with Vercel Analytics.
- Client names cannot be published. Projects are real but must be anonymised.
- No prices. Timelines are shown only once confirmed by the team; until then, use visible `TODO: confirm` placeholders.
- Must meet WCAG AA contrast and respect `prefers-reduced-motion`.

## 4. Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **Rebuild the visible site on the current setup.** Keep the contact action, blog, SEO files, analytics and theme plumbing; rewrite every page section, visual and style token. | A clean slate where visitors look, with no redo of working plumbing. | **Chosen** (founders agreed). |
| Restyle existing sections in place | Faster, but the page structure was built around the old message, and the AI-made feel would linger. | Rejected |
| Start a new project | Throws away working infrastructure for no gain. | Rejected |

Within the design, the founders picked from mockups:
- **Look:** "crisp minimal" (over warm editorial and soft dark).
- **Palette:** C, navy + sky blue (over indigo/marigold, forest/lime, ink/highlighter, mono/cobalt, petrol/coral, aubergine/peach, charcoal/red, sand/espresso, two dark palettes, sage/teal, orange/red, stone/navy/brass, teal/sand, and a stone + navy + sky mix). Cream + orange was explicitly rejected as generic and AI-looking.
- **Homepage order:** "situation first" (over "proof first").
- **Motion:** "quiet" (over "fluid").
- **Main button:** calendar booking (over a call-back form or opening WhatsApp).

## 5. Visual system (decided)

### Colour: palette C
| Token | Hex | Use |
|---|---|---|
| `background` | `#F6F8FD` | Page background (very light blue-white) |
| `card` | `#FFFFFF` | Cards, panels, chips |
| `foreground` / ink | `#00246B` | Headings, body text, primary buttons, dark sections |
| `muted-foreground` | `#45547A` | Secondary text |
| `sky-100` | `#CADCFC` | Highlight behind key words, soft bands, screenshot frames |
| `sky-300` | `#8AB6F9` | Buttons on navy sections; small accents. **Never as text on light backgrounds** (fails contrast). |
| `accent-text` | `#2F63C9` | Labels, timelines, links on light backgrounds |
| `border` | `#00246B` at ~12–15% opacity | Dividers, card borders |
| Dark section | `#00246B` bg, `#F6F8FD` text, `#8AB6F9` button with `#00163F` text | Closing call-to-action band, footer |

- One accent family (sky). No gradients, glows or extra colours.
- **Light theme only at launch** *(my call: the palette was chosen and checked as a light design; the existing theme toggle and next-themes provider are removed or left unused).*

### Type
- **Geist** (already loaded via `next/font`). Headlines are weight 500 with tight letter-spacing (about −0.035em), set large. Body is 400 with comfortable line height.
- Key words in a headline may get a `sky-100` highlight block behind them. At most one per headline.
- Geist Mono is no longer used for decorative labels. Section labels are small uppercase Geist in `accent-text`.

### Imagery
- Real screenshots of past work, blurred or redacted wherever client data or identity shows, in rounded frames.
- One real photo of a founder in the closing section (see §6.1). No stock photos, abstract illustrations, tech-logo clouds or fake consoles.

### Motion: quiet
- Sections fade up gently as they enter the viewport (about 6–10px of movement, about 0.5–0.6s, ease-out, small staggers within a section). Each element plays once.
- Interactive swaps (the situation picker) are near-instant crossfades of about 0.2s. No springs, blur, line-by-line text reveals or underline sweeps.
- Under `prefers-reduced-motion`, everything appears without animation.
- **Remove:** `ShapeGrid`, `HeroConsole`, `TechStackOrbit` / `orbiting-circles`, `OfflineSequence`, `ProcessTimeline` visuals, `highlighter` / `delayed-highlighter` (rough-notation), the scroll-bounce indicator.

## 6. Pages and behaviour

**Navigation:** Akrevia wordmark, then Work · How it works · Contact, plus a persistent **Book a call** button (on mobile, the button stays visible beside the menu icon).
**Footer (navy):** short line of what we do, the main links, the situation pages, email, WhatsApp, LinkedIn, Akrevia Labs LLP and Delhi.

### 6.1 Homepage (situation first)
1. **Opening.** Headline + one-line subhead + **Book a free 30-min call** (primary) + **WhatsApp** (secondary). A short facts row may sit underneath (e.g. typical first launch in weeks · "you talk to the people building it" · free first call). It must contain no team size, and numbers need team confirmation.
   - The headline is **not written yet**. The working line in the mockups was "We make running your business easier with software." The founders found earlier drafts generic. The builder implements with this placeholder, and final copy needs founder sign-off.
2. **"What's going on in your business?"** A row of six situation chips: *Too much manual work · Running on spreadsheets / need custom software · Need a website · Need an app · Have an idea, need an MVP · Want to use AI*. *(My call: the mockups showed five, which left out custom business software. That's a core offer and where our strongest proof sits, so it gets its own chip.)* The first is selected by default. Tapping a chip swaps the panel below to show what we'd typically build (1–2 sentences), the typical timeline, one related piece of past work (thumbnail and title) **if one exists** (the slot is optional and the panel must look complete without it; never fill it with a loosely related or invented project), and "More on this →" linking to that situation's page. Chips are real buttons (keyboard and screen-reader accessible, `aria-pressed` / tab semantics). On mobile they wrap; no horizontal scroller is required.
3. **Recent work.** 2–3 anonymised case cards: blurred screenshot, plain title ("One CRM for a group of 10+ companies"), type of work and timeline, then "See all work →".
4. **How it works.** Four steps: free call → we send a plan and timeline → regular demos while we build → launch and ongoing support.
5. **FAQ.** Rewritten in the new voice. Must drop the offline-first and pricing-method questions as they stand, and must not state team size.
6. **Closing band (navy).** A line inviting them to tell us what's slowing them down, one founder photo with "You'll speak with an engineer, not a salesperson.", and **Book a free 30-min call**.

### 6.2 Situation pages (6)
URL pattern `/services/<slug>` *(my call)*: `automation`, `custom-software`, `websites`, `mobile-apps`, `mvp`, `ai`. `custom-software` covers CRMs, internal tools, dashboards and inventory or ops systems, and targets searches like "custom CRM for my business".
Each page follows the same template:
- Headline in the visitor's words, plus a subhead.
- Signs you're in this situation (3–4 specific bullets).
- What we'd build (examples, including "sometimes the answer is smaller than you think").
- How it works and the typical timeline.
- Related past work (1–2 cards), **optional**: the section is hidden when no real project fits that situation yet.
- 3–5 FAQs specific to the situation.
- Closing call-to-action band.
- Its own metadata (title, description, OG image) targeting the search phrase. Added to `sitemap.ts`.

Content lives in a typed data file *(my call: `src/data/services.ts`, mirroring `projects.ts`)*. Copy is drafted in the voice rules and marked for founder review.

### 6.3 Work (`/work`)
A list of anonymised case studies. Each has the type of business, the problem, what we built, timeline, outcome, a redacted screenshot, and the type of work. Each case study can expand or link to a detail section. Data comes from `src/data/projects.ts`, rewritten with problem / built / timeline / outcome fields. Details the team hasn't confirmed get `TODO: confirm` markers. The current project entries are real but need these fields filled in by the team. Entries that are service categories rather than projects ("E-commerce Platforms", "AI Systems") get turned into specific projects or dropped.

### 6.4 Who you'll work with (`/team`, linked from the footer, not the main nav)
Names, roles, photos and LinkedIn links for each founder, framed as "the people you'll work with". **No count anywhere** in the copy, headings or metadata. *(My call: founders accepted the "one face in the closing band, people on a separate page" handling without objection.)*

### 6.5 Contact (`/contact`) and booking
- **Primary:** an embedded calendar booking widget (**Cal.com** *(my call, because it's free and embeddable; Calendly is an acceptable swap)*) for a 30-minute "Free intro call" event. The same booking opens from every **Book a call** button: an in-page popup on wide screens, the contact page or a full-screen view on phones, at the builder's discretion as long as it takes at most one tap to reach times.
- **Secondary:** WhatsApp click-to-chat link (`https://wa.me/<number>?text=<prefilled message>`) and email.
- **Fallback form**, kept from the current server action: name, email or phone, and "what's slowing you down?". Only those three are required.
- **Fix:** the form currently sends from Resend's test sender to a personal Gmail address (`src/app/actions/contact.ts`). It must send to the agency inbox from a verified akrevia.in sender.

### 6.6 Blog
Kept as is, restyled with the new tokens.

### 6.7 Measurement *(my call)*
The founders should be able to see which pages lead to bookings. Baseline that works on any plan: Cal.com's own booking records, plus a `source` value passed into the booking and the WhatsApp prefilled text identifying the page the visitor came from, plus UTM-tagged links in outreach. If the Vercel project is on a paid plan (custom events are a paid feature; confirm before relying on them), also send Book a call, WhatsApp and form-submit clicks as Vercel Analytics custom events. Don't build anything that silently fails on the free plan.

### 6.8 Metadata
Rewrite the site title, description, keywords and OG image in `layout.tsx` / `opengraph-image.tsx` for the new positioning. Remove "precision" and "offline-first studio".

## 7. How it ships *(my call)*
- Build on a dedicated branch with Vercel preview deployments. Production (akrevia.in) stays on the current site until cut-over.
- **`TODO: confirm` markers never reach production.** Launch, meaning merging to `main`, happens once every marker on the shipped pages is replaced with founder-confirmed content. Founders review copy and data on the preview link.
- Pages or sections whose content isn't ready (e.g. a case study without confirmed details) can be left out of the launch rather than block it, as long as what ships is complete.

## 8. Inputs needed from the founders (content, not design)
The build can proceed with marked placeholders, but launch needs these:
1. The final homepage headline and subhead (founder sign-off).
2. Typical timelines for each situation.
3. For each real project: business type, problem, what was built, timeline, outcome, a redacted screenshot, and which situation(s) it belongs to. Especially any real AI or MVP work, since none of the current entries clearly fits those two.
4. Founder photos, roles and LinkedIn URLs; which founder's photo goes in the closing band.
5. The WhatsApp number, the Cal.com account and which calendars it covers, and the agency inbox address for the form.
6. Whether the Vercel project is on a paid plan (decides whether custom analytics events are used, see §6.7).

## 9. Left to the builder
- Component structure, file layout, and how the situation picker is implemented, within the rules above.
- Exact spacing scale, type sizes and breakpoints (crisp, spacious, mobile-first).
- Whether the booking opens as a popup or a page on each screen size, within the one-tap rule.
- Deleting dead components and unused dependencies (e.g. `rough-notation`, `react-icons` if unused).
- Keeping `CLAUDE.md` §8 up to date with the final visual system once built.
