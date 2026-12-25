# "What we build" table and "Common questions": design (short)

Date: 2026-12-25 · Branch `rishabraj` (uncommitted; the founders commit and push) · Approved by Rishab Raj ("write the design and build it"). Replaces homepage-redesign spec §5.4 and the homepage FAQ layout. Mockup (source of truth for look and behaviour): `.superpowers/brainstorm/227620-1798150122/content/build-and-faq.html`.

## Intent

Both sections should give the answer at a glance. The old "What we build" was six identical cards: the visitor had to read six paragraphs to find their case, and it looked like a template. The old FAQ hid every answer behind a click, and one answer ("across India") contradicted that we also target foreign clients.

## Approaches

| | Approach | Outcome |
|---|---|---|
| A | **Translation table** ("If you're saying…" → "We'd usually build") and **FAQ with short answers visible** | **Chosen**: the visitor finds their own sentence or question and reads the answer without clicking |
| B | Keep the cards and accordion, restyled | Dropped: same reading effort |
| C | Tabbed situation picker | Dropped: the founders found tabs overwhelming |

## What we build

- Label "What we build". H2 **"Start with the problem. We'll work out what to build."**
- One white card holding a table. The header row (desktop only) reads "If you're saying…" and "We'd usually build". Then one row per service in `SERVICES` order. Each row is a single link to `/services/<slug>`:
  - Left: the visitor's sentence, in curly quotes.
  - Middle (desktop): a thin connector line with an arrowhead.
  - Right: a pill with the service icon (`ICONS[SERVICE_ICON[slug]]`) and the answer, then a muted "Usually <timeline>" (through `visible()` / `<Placeholder>`, so it's hidden in production while unconfirmed) and an arrow.
- Last row, "Something else?" → a dashed pill "Tell us on a free call", linking to the booking href (`bookingHref("home-build-table")` from `src/data/site.ts`, or `/contact` if that's what `BookCallLink` falls back to).
- Row copy (decided; new `Service` fields `say` and `answer`):

| slug | say | answer |
|---|---|---|
| automation | "Orders are all over WhatsApp and Excel." | An automation |
| custom-software | "We've outgrown our spreadsheets." | Custom software |
| websites | "Customers can't find us online." | A website |
| mobile-apps | "Our staff need it on their phones." | A mobile app |
| mvp | "I have an idea, but nothing built yet." | A first version (MVP) |
| ai | "We answer the same questions all day." | An AI assistant |

  `say` is stored without the quote marks; the component adds curly quotes.
- **Behaviour:**
  - Hover or keyboard focus on a row: the connector fills blue, the arrowhead turns blue, the pill fills navy with white text, and the arrow nudges 3px.
  - When the table is first 40% in view (and motion isn't reduced), each row lights the same way once, top to bottom (about 260ms apart, each lit for about 700ms), then all return to rest. It never repeats.
- **Phone (<640px):** no header row and no connector. Each row stacks the sentence, a short vertical tick, then the pill and arrow. Timelines are hidden.

## Common questions

- Two columns on desktop (left about 400px, sticky; right the list). One column on phones.
- Left: label "Common questions", H2 **"Before you book a call"** (balanced wrap), lead "The short answers are right here. Open any question for the detail.", then a small card: "Still have a question?" / "Ask the engineers directly." with `BookCallLink` (`source="home-faq"`, compact) and `WhatsAppLink` (`source="home-faq"`). On phones this card moves below the list.
- Right: each question is a button with `aria-expanded` and `aria-controls`. It shows the question, then a **short answer always visible** (green check plus navy text), then a +/× circle. Clicking expands the full answer (height crossfade about 0.25s; instant with reduced motion). The first question starts open.
- FAQ copy (decided; `Faq` gains an optional `short` field used on the homepage):

| # | Question | Short | Full answer |
|---|---|---|---|
| 1 | Who will I be talking to? | The engineers building it. | There are no account managers or salespeople in between, and we don't outsource the work. |
| 2 | I don't know what I need. Is that a problem? | No, that's where most people start. | Tell us what's slowing your business down, and we'll suggest what to build: a website, an app, an automation or custom software. Sometimes it's smaller than you expected. |
| 3 | How much will it cost? | Agreed with you before any work starts. | It depends on what we build, so we don't publish prices. After the first call you get a clear scope and timeline, so you know exactly what you're paying for. |
| 4 | How does a project start? | With a free 30-minute call. | After the call we send you a written plan with the scope and timeline. While we build, you see working demos regularly, so nothing is a surprise at the end. |
| 5 | Do you work with founders who are just starting? | Yes. | If you have an idea and no technical people yet, we help you decide what the first version needs and build it. |
| 6 | Where are you based? | Delhi, working with clients anywhere. | Our team is in Delhi, India. We work with businesses in India and abroad, over video calls, email and WhatsApp. |
| 7 | What happens after launch? | We stay on. | We fix issues, keep things up to date and add features as your business changes. You keep talking to the people who built it. |

- Situation pages keep their FAQs and the existing `FaqItem`. Only the homepage uses the new layout.

## Constraints

CLAUDE.md applies: English only, no team size, no prices, no invented facts, palette C (green only for checks), no new dependencies, quiet motion, never commit. The content guard and the English-only test must pass on all new copy.

## Left to the builder

Component split, whether the row light-up uses timers or CSS animation delays, and exact connector and arrowhead drawing.
