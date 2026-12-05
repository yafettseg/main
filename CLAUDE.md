# Spectre Automated — project context

Spectre Automated builds websites, booking, AI receptionists and POS systems for independent businesses
(salons/barbershops, cafés/restaurants, phone retail/repair, lounges, studios, homebuilders, care homes, hotels).
SPECTRE is the brand; SPECTRE POS is the point-of-sale product. Earlier quotes and invoices use the name
"YTW Software Development and Automated Solutions"; treat Spectre as the current public brand.

Do not invent a public domain, email, phone, social handles, team size, customer count, revenue,
testimonials or results. None of these are established.

## Positioning and voice

- Positioning: **Websites, booking, AI receptionists, and POS systems built around your business.**
- Signature: **Websites that bring customers in. Systems that keep business moving.**
- Campaign question: **How much business are you missing?**
- Invitation (CTA): **Book a demo.**

| Service | Message |
|---|---|
| Web Design | Let customers see your work and request a visit. |
| AI Automated Receptionist | Who answers when you're with a customer? |
| POS System | Track the repair, the deposit and the balance. |
| Full Package | Bring your website, booking and checkout together. |

Lead with the owner's situation (a call during a haircut, a repair deposit, a tour request), name the action
Spectre makes possible, show one complete customer path. Short, confident, human, specific. No generic hype.
Use figures only when they come from a documented result. Keep campaign concepts separate from case studies.

## Brand rules

| Name | Hex | Use |
|---|---|---|
| Spectre blue | `#00008B` | Brand fields and primary actions (white text on it) |
| Obsidian | `#101116` | Dark canvases and text |
| Acid citron | `#DFFF4F` | One action or highlight per screen (obsidian text on it) |
| Silver | `#C2C5CD` | Rules, hardware, quiet detail |
| Soft white | `#F6F6F3` | Reading surfaces and reverse type |

- **Type:** Open Sans: Light for headlines, Regular for body, Semibold for buttons, service names and status labels.
  DejaVu Sans Mono for technical detail (SKU, QTY) and small uppercase section labels.
- **Logo:** keep the original metallic silver S, blue edge and dotted SPECTRE wordmark together and unchanged.
  Never redraw, flatten or recolour it; use the original artwork file. Clear space = one wordmark letter-height.
  Full signature min 160 px / 32 mm; standalone S min 24 px / 8 mm. Reflective silver finish is for the logo only.
- **Layout:** alternate obsidian and soft-white sections, thin rules, mono uppercase eyebrow labels, generous
  whitespace, square-cornered blue buttons. One clear next step per screen.
- **UI copy:** precise actions ("Request appointment", "View call details", "Record deposit"). Distinguish a
  request from a confirmed booking. Don't number service lists (01/02/03); numbered operational steps are fine.
- **Icons:** single stroke weight, rounded corners, short label on first use; no decorative colour on status icons.
- **Photography:** real people doing real work plus the product helping them; vary the businesses (don't
  repeat one scene). Illustrative scenes are not client claims. Skyline Cellular is the real selected-work example.
- **Art direction:** minimalist, premium, modern, fluid. Apple-like whitespace; metallic relief, deep blue,
  S-shaped ribbon curves, white-to-blue gradients, clean device mockups.
- **Motion:** cinematic 3D heroes, smooth scroll, purposeful scroll-linked video, fluid buttons/transitions
  (Next.js / GSAP / Three.js discussed). Never block access to menus, prices, booking or contact during animation.

## Spectre website requirements

- Four services: Web Design, AI Automated Receptionist, POS System, Full Package. POS leads to monthly
  plan/quote info; the others lead to a project inquiry. Full Package = website + logo/brand + SEO + AI workflows + POS.
- Suggested page order: concrete opening promise, selected work (hospitality, booking, retail), concise
  services, delivery process, client evidence, simple consultation action.
- Full inquiry form: first/last name, phone, email; business name, location, phone, email; business type
  (Café / restaurant & bar, Social club, Spa / wellness, Retail, Hotel, Apartment complex, Other → show
  "Describe your business"); goals, budget, timeline; file uploads (images, logos, files).
  Optional short route: name, preferred contact method, business, main problem.

## SPECTRE POS essentials

- Multi-merchant, server-scoped per merchant; owner/staff permissions; plan limits enforced on the server.
- Product ≠ variant ≠ physical unit. SKU (merchant), UPC/EAN (never invented), IMEI (text, 15-digit check),
  serial. Accessories are quantity-tracked and never need an IMEI. Customer-owned repair devices are not stock.
- Checkout: scan/search by name, SKU, barcode, IMEI or serial; walk-in sales don't need a customer profile.
  Server-calculated totals/taxes, decimal-safe money, idempotent payments, verified webhooks, inventory
  finalized exactly once, immutable receipt snapshots, reprints never charge again.
- Repairs: Received → Diagnosing → Awaiting approval → Awaiting parts → In progress → Ready for pickup →
  Delivered/Canceled. Deposits and balance tracked separately from work status. Don't store device passcodes.
- Payments: Spectre bills merchants for software; merchants take customer payments through their own provider
  (Stripe Connect + Terminal is the discussed path). No raw card data stored. Test mode first.

## How to work in this repo

- Inspect the actual project before changing it; preserve existing architecture, auth, data and plan structure.
- Build complete, persistent workflows with honest states (requested / confirmed / paid). A missing API key or
  provider account is unfinished setup, not a finished feature.
- Never invent prices, integrations, customer results or features. Proposals are not live features.
- Keep client brands recognisable; Spectre's blue/metallic identity is for Spectre only.
- **Skyline / SPECTRE inventory work: open pull requests only; the user merges.**
- Payments stay in test mode; never touch live billing, merchant data or send customer messages unprompted.
- The user prefers concrete step-by-step deployment directions (GitHub + Render): exact commands, root dir,
  env var names, branch and next action.
- At delivery: say what changed, how it was checked, what still needs configuration and what needs a decision.
- When the user makes a new decision, update this file so later work doesn't revert to an older choice.

## Tools

- `/reanimate` (in `.claude/skills/reanimate`) clones and verifies animations from a URL, video, gif or Lottie.
  In a fresh cloud container, first run:
  `cd /opt/pw-browsers && ln -sfn chromium-1243 chromium-1248 && ln -sfn chromium_headless_shell-1243 chromium_headless_shell-1248`
  then `bash .claude/skills/reanimate/scripts/setup.sh`. Live sites may be blocked by the environment's network policy.
