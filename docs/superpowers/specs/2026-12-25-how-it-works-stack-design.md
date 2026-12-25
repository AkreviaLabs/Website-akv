# How it works as an interactive stack: design (short)

Date: 2026-12-25 · Branch `rishabraj` (uncommitted; the founders commit and push) · Approved by Rishab Raj ("soften it, then write the design and build it"). Builds on `2026-12-25-homepage-redesign-design.md` §5.5, which this replaces.

Reference mockup (source of truth for look and behaviour): `.superpowers/brainstorm/227620-1798150122/content/how-it-works-stack-2.html`.

## Intent

After the hero, a business owner's next question is "what happens if I book a call, and what am I signing up for?" The old section (four equal cards) listed our process but didn't answer that. The new section shows the four steps as layers that stack up from the first call to launch. Each step says what the visitor gets, and the plan is shown as the point where they see everything before building starts.

## Approaches

| | Approach | Trade-off | Outcome |
|---|---|---|---|
| A | **Auto-advance once**, click to revisit | Simple, the same on every device, respects "plays once" | **Chosen** |
| B | Scroll-driven (section pinned while steps change) | More deliberate, but long scroll and fiddly on phones | Dropped |
| C | Keep the four static cards, restyled | No interaction, which is what the founder asked to change | Dropped |

The first mockup looped forever, had sentences on tilted layers (unreadable) and a phone layout that jumped. All three were fixed in the audited version.

## The section

- `id="how-it-works"` stays, because the navbar links to it.
- Label "How it works", H2 **"What happens after you book a call."**, lead **"Four steps. You see the plan before we start building."** (softened at the founder's request: no promise about payment or commitment).
- One white panel (same card style as the hero stage). Desktop: two columns. Left, the stack (decorative, `aria-hidden`). Right, the step list and the CTA. Phone (<640px): stack above the list.

**Steps (copy is decided):**

| # | Layer tag | Title | Body | You get | Extra |
|---|---|---|---|---|---|
| 1 | 01 · Call | A free 30-minute call | You tell us how the business runs and what's slowing it down. We ask questions and listen. | Free · 30 min | |
| 2 | 02 · Plan | A written plan and timeline | What we'd build, in what order, and roughly when. | Scope and timeline | dashed chip: "You see it before we build" |
| 3 | 03 · Build | Demos while we build | You try working software as it comes together and tell us what to change. | Software you can try | |
| 4 | 04 · Live | Launch and support | We go live with you, then stay on to fix and improve things. | Live, with support | |

Under the list: **Book a free 30-min call** (existing `BookCallLink`, primary, `source="home-how-it-works"`) and the line "Step one is free, with no obligation."

**Layer pictures** (one to three large words per item, so they read at an angle):
1. Time slots 10:30 · **11:00 ✓** · 11:30, plus notes "WhatsApp orders", "Excel at night".
2. Plan bars Design / Build / Launch, plus a green "Approve ✓" pill.
3. Ticks "Order form", "Dispatch screen", pending "WhatsApp updates", plus a bubble "Add the address?".
4. Green "● Live", a rising line, plus a bubble "Fixed today ✓".

**Stack:** four rounded layers in an isometric view (CSS 3D: about `rotateX(50deg) rotateZ(-34deg)`), step 1 at the bottom. The active layer lifts slightly and shows its picture with a navy border and soft shadow. Layers below stay as outlines, layers above fade to about 28%.

**List:** each step is a `<button>` (number, title, body, "You get" chip, and the extra chip for step 2). The active step has a blue number and navy title, `aria-current="step"`, and a 2px blue line under it that fills while it is playing. Inactive steps stay fully readable (muted), and on phones every description stays visible, so nothing jumps.

## Behaviour

- Server render and no-JS: step 1 active, every step readable.
- When the panel is first at least 50% in view, it starts looping through the steps, 6s each, with the line filling under the active step. After step 4 it returns to step 1. It pauses while the panel is off screen and resumes where it left off. (Changed from "play once" at the founder's request.)
- Clicking a step jumps to it, and the loop carries on from that step.
- Hovering the panel pauses autoplay on hover-capable devices.
- `prefers-reduced-motion`: no autoplay, no lift or fade animation. Clicking still switches steps.

## Constraints

CLAUDE.md applies: palette C plus the tokens already added (green only for done or live), Geist, no team size, no prices, no invented facts, no new dependencies, never commit. Motion stays quiet: about 0.6s layer moves, plays once.

## Left to the builder

Exact transforms and shadow, component split, how timing is held (rAF or interval), and the icon choice (none needed).
