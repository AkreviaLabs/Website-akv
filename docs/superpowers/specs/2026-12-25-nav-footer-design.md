# Navbar and footer: design (short)

Date: 2026-12-25 · Branch `rishabraj` (uncommitted; the founders commit and push) · Approved by Rishab Raj ("go ahead with the navbar and footer"). Mockup (source of truth for look and behaviour; its logo is a stand-in and the real logo files stay): `.superpowers/brainstorm/227620-1798150122/content/nav-footer.html`.

## Intent

Visitors come to find their need, but the navbar never pointed at what we build, and it duplicated "Book a call" with "Contact". The phone menu was a bare list with no call button. The footer's columns had no headings ("AI" and "MVP" sat there unlabelled), its tagline was generic, and nothing told foreign clients we work with them.

## Approaches

| | Approach | Outcome |
|---|---|---|
| A | **"What we build" panel in the navbar, labelled footer columns, a richer phone menu** | **Chosen** |
| B | Add the six services as top-level nav links | Dropped: too many links, crowded on laptops |
| C | Restyle only | Dropped: doesn't fix the missing route to services |

## Navbar

- Left: the real logo (`/assets/logo-light.svg`, as today). Centre (md and up): **What we build** (button) · **Work** (`/work`) · **How it works** (`/#how-it-works`) · **Blog** (`/blog`). The link for the current route gets `aria-current="page"`, navy text and a small blue dot. Right (md and up): `WhatsAppLink` (source "nav", compact 42px ghost with the green dot and "WhatsApp" label; renders nothing when the number is unset) and `BookCallLink` (source "nav", compact, "Book a call").
- **"What we build" panel:** clicking the button toggles a panel under the bar (`aria-expanded`, `aria-controls`). It is a two-column grid of six items in `SERVICES` order. Each item links to `/services/<slug>` and shows the service icon in a sky-50 tile, `menuLabel` (bold navy) and the visitor's sentence in curly quotes (muted, `say` from the services data). A footer strip reads "Not sure which? That's normal." with a link "Tell us on a free call →" to `bookingHref("nav-menu")`. It closes on Escape (focus returns to the button), on a click outside, and when a link inside is followed. The chevron rotates when open.
- **Top of page:** transparent, 72px tall. **After scrolling more than 16px:** white at about 90% with a backdrop blur (`backdrop-blur`), a hairline border, and 60px tall. The height change transitions over about 0.2s.
- **Phone (<768px):** the bar shows the logo, a compact "Book a call", and the menu button (`Open menu` / `Close menu`). The open menu sits under the bar (white) and holds:
  - "What we build" label plus a 2-column grid of service tiles (icon + `menuLabel`).
  - Large links Work / How it works / Blog with arrows.
  - Full-width `BookCallLink` ("Book a free 30-min call", 52px) and `WhatsAppLink` ("WhatsApp us" if the component allows a label; otherwise its default), then "Free, no obligation".
  - It closes on Escape (focus back to the menu button), on following any link, and on route change. Focus moves to the first item when it opens. Body scroll stays locked while open, as today.
- **New data:** `Service.menuLabel`: automation "Automation", custom-software "Custom software", websites "Websites", mobile-apps "Mobile apps", mvp "MVPs for founders", ai "AI assistants".

## Footer

- Navy background as today. A four-column grid on desktop (`1.4fr 1fr 1fr 1.1fr`). On phones the brand spans the full width, then What we build and Company side by side, then Talk to us full width.
  1. **Brand:** `/assets/logo-dark.png` (as today), tagline **"We work out what your business needs, then build it."**, then a pin icon and **"Delhi, India · Working with clients worldwide"**. These go in new `site.tagline` and `site.location`.
  2. **What we build** (heading in sky, uppercase label style): six links using `menuLabel`, to `/services/<slug>`.
  3. **Company:** Work (`/work`), How it works (`/#how-it-works`), Who you'll work with (`/team`), Blog (`/blog`), Contact (`/contact`).
  4. **Talk to us:** `BookCallLink` (source "footer", the on-navy variant, "Book a free 30-min call"), `WhatsAppLink` (source "footer", restyled for navy as today), the email as a mailto link, and LinkedIn only when `visible(site.linkedin)` (unchanged logic).
- Bottom row above a hairline: "© {year} Akrevia Labs LLP" on the left and "Back to top ↑" (`href="#top"`, with an `id="top"` target at the start of the page; smooth scroll unless reduced motion) on the right.

## Constraints

CLAUDE.md applies: English only, no team size, palette C, no new dependencies, never commit. The backdrop blur on the scrolled navbar is a surface effect approved in the mockup, not motion. Keyboard access and visible focus rings are required on every control.

## Left to the builder

Component split (for example `nav-services-panel.tsx`), outside-click handling, the exact blur strength, and where the `#top` anchor lives (the root layout is fine).
