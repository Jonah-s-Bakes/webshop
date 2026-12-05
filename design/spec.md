# Jonah's Bakes — design handoff

Brochure site inspired by Enze's catalog structure. Original brand treatment for Jonah's Bakes. No cart or checkout.

## Brand

- **Name:** Jonah's Bakes (hero-level signal on every first viewport)
- **Voice:** Warm, clear, unhurried. Short sentences. Sample content is labeled as sample.
- **Order CTA:** Email or SMS only

## Color

| Token | Hex | Use |
| --- | --- | --- |
| `--ground` | `#F9F6F0` | Page background |
| `--cocoa` | `#2C1E16` | Primary text, logo |
| `--muted` | `#6B5344` | Supporting copy |
| `--butter` | `#D4A017` | Primary CTA, accents |
| `--butter-ink` | `#2C1E16` | Text on butter buttons |
| `--soft` | `#EFE8DC` | Soft section fills, footer |
| `--line` | `#D9CFC0` | Hairline borders |
| `--banner` | `#2C1E16` | Sample-content banner |
| `--banner-text` | `#F9F6F0` | Banner copy |

Avoid purple gradients, terracotta accents, and flat single-color sections without atmosphere. Soft ground plus photographic planes carry the look.

## Typography

- **Display:** Fraunces (serif) — brand wordmark, page titles, cake names
- **UI / body:** Source Sans 3 — nav, buttons, body, prices
- Scale: brand 2.5–4rem, H1 2–2.75rem, H2 1.5–1.85rem, body 1–1.125rem, small 0.875rem
- Line height: display ~1.1, body ~1.55

## Layout

- Max content width: 72rem; horizontal padding 1.25rem → 2rem
- Sticky header under the sample banner: logo left, Menu / About / Order right
- Mobile-first; cake grids 1 → 2 → 3 columns
- Full-bleed hero only: edge-to-edge image plane, brand + one headline + one sentence + CTA group
- No cards in the hero; cake cards elsewhere are interaction containers (link to detail / order)

## Motion

1. Hero image subtle scale-in on load (transform only, `prefers-reduced-motion` safe)
2. Cake grid items fade/rise as they enter view
3. CTA hover: butter fill darkens slightly; focus ring always visible

## Pages

| Route | Job | First-viewport contents |
| --- | --- | --- |
| `/` | Convert curiosity to menu browse | Brand, headline, one sentence, Menu + Order CTAs, hero photo |
| `/menu` | Browse sample catalog | Title, short line, cake grid |
| `/menu/[slug]` | Decide on one cake | Photo, name, from-price, sizes, allergen note, email/SMS actions |
| `/about` | Trust / story | Brand story (sample), promise |
| `/order` | Explain how to order | Email + SMS placeholders, what to include |

## Components

- `SampleBanner` — persistent sample-content notice
- `SiteHeader` / `SiteFooter`
- `CakeCard` — image, name, from-price, link
- `OrderActions` — size + date fields (client), mailto + sms links
- `Section` — one purpose, one headline, one short support line

## Accessibility

- Semantic landmarks and heading order
- Visible focus (2px cocoa ring, offset)
- Text contrast ≥ WCAG AA on ground and butter
- Descriptive image alt text
- Order controls labeled; links announce destination (Email / Text)

## Handoff checklist

- [ ] Tokens in `globals.css`
- [ ] Fonts wired in root layout
- [ ] Sample banner on all pages
- [ ] Security headers in `next.config.ts`
- [ ] No order API, trackers, or payment SDK
