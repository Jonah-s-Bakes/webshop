---
name: Jonahs Bakes site
overview: Build a Jonah's Bakes brochure site modeled on Enze's catalog layout, with a sample menu and email/SMS ordering only. Testing uses local Playwright coverage; security review uses Thermos when available, with a manual fallback.
todos:
  - id: install-plugins
    content: Set up local Playwright and check Thermos availability
    status: completed
  - id: design-spec
    content: "Write design/spec.md: type, color, layout, and page handoff"
    status: completed
  - id: scaffold
    content: Scaffold Next.js, TypeScript, Tailwind, and sample site content
    status: completed
  - id: pages
    content: Build home, menu, cake detail, about, and order pages with mailto and SMS actions
    status: completed
  - id: images
    content: Add original stand-in images and the sample-content banner
    status: completed
  - id: verify
    content: Add Playwright coverage, verify desktop and mobile order flow, and complete a security review
    status: completed
isProject: false
---

# Jonah's Bakes brochure site

The webshop is a complete preview: Enze-style pages, a ten-cake sample menu, placeholder contact details, and stand-in images. A persistent banner says the menu, prices, email, and SMS number are samples.

Enze's structure to follow, with original Jonah's Bakes copy and visuals: full-bleed hero, best-seller grid, promise section, cake detail with a from-price, and a clear way to order. There is no cart, checkout, payment, or account.

## Plugins

Cursor's original Planning, Design, Frontend, Web Browser, and Code Review plugins were removed from the marketplace in February 2026 (`cursor.com/marketplace/cursor/planning` returns not found). The same jobs map to what is available now:

- **Planning.** This plan is the scoping pass: sequenced milestones, dependencies, and risks below.
- **Design.** A short in-repo design spec (`design/spec.md`) covers type, color, spacing, and page handoff, which is what the Design plugin used to produce. No Figma file exists, so the build will not depend on the Figma plugin.
- **Building.** Next.js App Router, React, and TypeScript, matching the old Frontend plugin (accessibility and performance included).
- **Testing.** Use the local Playwright package for desktop and mobile browser checks of the order flow.
- **Security.** Thermos was unavailable in the connected plugin directory and as a local CLI during this run, so a manual review was used. The site does not accept orders on a server.

Playwright is installed locally. Thermos was not available in the connected plugin directory or as a local CLI during verification, so a manual security pass was used and the limitation is recorded below.

## Site

- `/` hero, best sellers, how ordering works, sample hours
- `/menu` ten-cake sample catalog
- `/menu/[slug]` cake story, sizes, from-price, allergen note, email and SMS actions
- `/about` bakery story marked as sample
- `/order` explains email and SMS ordering and repeats the placeholder contacts

Sample catalog in `src/content/site.ts`: Ultimate Ube, Yema Cake, Pistachio Sansrival, Mocha Cake, Red Velvet Cake, Creme Brulee Cake, Chocolate Bavarian, Mango Torte, Triple Chocolate Mousse, and Chocolate Tub Cake. Prices are display-only amounts. Contact placeholders: `orders@jonahsbakes.example` and a fictional SMS number, both called out in the banner and content file.

Each order button builds a prefilled message with the cake, size, and requested date:

- `mailto:orders@jonahsbakes.example?subject=...&body=...`
- `sms:` link with the same body

Size and date stay in the browser. Nothing is posted to an API.

## Design

Warm editorial bakery look inspired by the reference layout: off-white ground, cocoa text, one butter accent, Merriweather for the home hero headline, and Lato for other headings, body text, and UI. Large photography areas, a sticky header with Menu and Order, and a mobile-first grid. Stand-in images are stored in `public/images/`, with descriptive alt text. No copied Enze photos, reviews, customer counts, or product names.

## Build shape

```mermaid
flowchart LR
  content[site.ts] --> pages[Next.js pages]
  pages --> orderLinks[mailto and sms links]
  pages --> tests[Playwright]
  tests --> security[Security review]
```

- Next.js, TypeScript, Tailwind, static content, `output` suitable for a simple host later
- Shared header, footer, cake card, and order actions
- Metadata titles and descriptions, semantic headings, visible focus, contrast that meets WCAG AA
- Security headers in Next config: `nosniff`, referrer policy, frame denial, and a tight permissions policy
- No order API, no secrets, no third-party trackers, no payment SDK

## Testing and security

Playwright covers: home and menu render the sample cakes, a cake page exposes email and SMS links that include the cake name, size, and requested date, the order page shows placeholder contacts, and there is no checkout route. The suite passed all eight checks in desktop Chrome and mobile Chrome against the production build.

Thermos was not available in the connected plugin directory or as a local CLI. The manual security pass found no API routes, server actions, secrets, raw HTML injection, or third-party data submissions. Order messages are URL-encoded; SVGs are static local assets served with restrictive image CSP and attachment disposition; response security headers cover MIME sniffing, referrer policy, framing, and browser permissions. This manual review substituted for Thermos and did not include automated dependency vulnerability scanning.

## Risks

- Placeholder contact details must stay visibly fake so the preview cannot be mistaken for a live shop.
- `sms:` body support differs slightly by phone; the link will still open the cake name and size in the message.
- Generated images are stand-ins until real photos replace files in `public/images/` and entries in `site.ts`.
