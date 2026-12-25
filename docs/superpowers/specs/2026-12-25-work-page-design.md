# Work page: design (short)

Date: 2026-12-25 · Branch `rishabraj` (uncommitted; the founders commit and push) · Approved by Rishab Raj ("write the design and build it"). Mockup (source of truth for look and behaviour): `.superpowers/brainstorm/227620-1798150122/content/work-page.html`.

## Intent

On the live site the work page showed little. Every problem, outcome and timeline is still `TODO: confirm` and hidden in production, so each card had a title, a type and one sentence, in a grid of identical boxes. A visitor checking whether we're real needs to see the work. Without screenshots, an honest diagram of each system does that, and before → after is the language the rest of the site now uses.

## Approaches

| | Approach | Outcome |
|---|---|---|
| A | **Before → after rows, each with a diagram of the system** | **Chosen** |
| B | Keep the cards, restyled | Dropped: still empty in production |
| C | Wait for real screenshots | Dropped: nothing to show now; diagrams can sit beside screenshots later |

## Page

- **Hero:** label "Work", H1 **"Problems we've solved with software."**, lead **"Each project started with a business problem. Client names stay private; the problems and what we built don't."** Then a wrapping row of chips, one per project in `PROJECTS` order. Each chip is a link to `#<slug>` showing a two-digit number (accent) and `shortTitle`. New `shortTitle` values: internal-ops-dashboard "One dispatch screen", interior-design-website "Interior studio website".
- **One `<article id={slug}>` row per project,** in `PROJECTS` order, with a scroll margin that clears the fixed navbar, because "Recently built" on the homepage links to `/work#<slug>`. Rows alternate sides on desktop (even rows put the diagram first) and stack text-then-diagram on phones.
  - **Text side:**
    - The number ("01").
    - Tags: a type pill (`kind`, with the service icon of `services[0]`) and, when `visible(businessType)`, a muted outline pill.
    - H2 title.
    - A definition list:
      - **Before:** `problem`, shown only when `visible()`. In non-production it renders through `<Placeholder>`, as elsewhere.
      - **We built:** `built`.
      - **What changed:** `outcome`, shown only when `visible()`.
    - A link "More on {label} →" to `/services/{services[0]}`. The label is that service's `menuLabel` with its first letter lowercased, unless the label's first two letters are capitals (so "custom software", "mobile apps", "websites", but "MVPs for founders").
  - **Diagram side:** a white card (radius 20px, hairline, soft shadow). The top row holds a caption on the left, **"Diagram, not a screenshot"**, and a **Before / After** segmented control on the right, styled like the hero's (red and green dots, `aria-pressed`). Below it is the diagram for the project's new `diagram` field.
- The existing navy `CtaBand` stays at the end.

## Diagrams

New field `Project.diagram`: group-company-crm `crm`, field-ops-crm `offline`, inventory-sync `stock`, internal-ops-dashboard `dispatch`, interior-design-website `showcase`. Diagram copy lives in `src/data/work-diagrams.ts`. They are illustrations: generic labels, no client data.

| kind | Before | After |
|---|---|---|
| crm | Ten dashed boxes "Company 1"…"Company 10", each subtitled "own records", in two rows; centre line "Ten separate customer lists. Nobody sees the whole group." | The ten as small solid nodes "Co. 1"…"Co. 10", curved sky lines to a navy hub **"One CRM"** / "Shared customers, pipelines, reports" |
| offline | Phone frame (status "Site visit" / red "No signal"): rows "Visit log · not saved", "Job #318 · lost", "Photos (3) · failed"; a dashed line with a red "✕ not sent"; an office card "Office": "Waiting for updates…", "Typed up later from memory" | Phone (status "Offline"): the same rows with green "saved"; a flowing dashed sky line; office card with green rows "✓ Visit log synced", "✓ Job #318 updated", "✓ 3 photos received" |
| stock | Three cards "Warehouse", "Shop counter", "Online store", each "Blue chair" with counts 42, 37, 45; a red note "✕ Counts don't match" | The same three cards all showing 40, joined by sky lines to a small navy "Stock service" node; green note "✓ Same count everywhere, updated on every sale" |
| dispatch | Three offset spreadsheet cards "dispatch_v3.xlsx", "drivers_week.xlsx", "jobs_today.xlsx" with grey grid lines; caption "Plans spread across spreadsheets" | One screen card "Today" with rows "Van 1 · 6 jobs", "Van 2 · 4 jobs", "Van 3 · 5 jobs" and a green status "✓ Every job scheduled" |
| showcase | A plain browser frame with a few small grey lines and small thumbnails; caption "Text and a few small photos" | A browser frame with large sky image blocks, a project title line and a scroll cue "↓ scroll"; caption "Large project showcases with scroll-driven motion" |

**Behaviour:**
- Server render and no-JS show the After state.
- After hydration, unless motion is reduced, each diagram switches to Before. The first time it's at least 50% in view, it waits about 0.9s, then crossfades to After (about 0.5s with a 6px rise). It plays once; the observer disconnects.
- The offline diagram's dashed line flows only in its After state.
- Before / After buttons switch instantly. Any click stops the pending autoplay for that diagram.
- With reduced motion: no autoplay, no transitions, no flow animation.
- On phones the diagram is drawn on a fixed 460×250 canvas, scaled down to fit its card, with the card clipping overflow, so the page never scrolls sideways.

## Constraints

CLAUDE.md applies: English only, no team size, no prices, no invented facts (diagram numbers are illustrations, inside a card labelled "Diagram, not a screenshot"), palette C (green only for done/synced, orange-red only for Before markers), no new dependencies, quiet motion that plays once, never commit. `TODO: confirm` text never renders in production.

## Left to the builder

Component split, how the diagram drawings are built (absolute-positioned HTML plus inline SVG, as in the mockup, is fine), and the exact positions.
