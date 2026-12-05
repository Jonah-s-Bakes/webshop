---
name: Jonahs Bakes site
overview: Build a Jonah's Bakes brochure site modeled on Enze's catalog layout, with a sample menu and email/SMS ordering only. Planning, design, and the React build follow Cursor's original plugin workflows; testing uses the Playwright plugin and security review uses Thermos.
todos:
  - id: install-plugins
    content: Install Playwright and Thermos at project scope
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
    content: Add Playwright coverage, verify the order flow in the browser, then run Thermos
    status: in_progress
isProject: false
---

# Jonah's Bakes brochure site

The [webshop](/Users/bryanvillafuerte/Personal/jonahsbakes/webshop) folder is empty. The first version will be a complete preview: Enze-style pages, a small sample menu, placeholder contact details, and original stand-in images. A persistent banner will say the menu, prices, email, and SMS number are samples.

Enze's structure to follow, with original Jonah's Bakes copy and visuals: full-bleed hero, best-seller grid, promise section, cake detail with a from-price, and a clear way to order. There is no cart, checkout, payment, or account.

## Plugins

Cursor's original Planning, Design, Frontend, Web Browser, and Code Review plugins were removed from the marketplace in February 2026 (`cursor.com/marketplace/cursor/planning` returns not found). The same jobs map to what is available now:

- **Planning.** This plan is the scoping pass: sequenced milestones, dependencies, and risks below.
- **Design.** A short in-repo design spec (`design/spec.md`) covers type, color, spacing, and page handoff, which is what the Design plugin used to produce. No Figma file exists, so the build will not depend on the Figma plugin.
- **Building.** Next.js App Router, React, and TypeScript, matching the old Frontend plugin (accessibility and performance included).
- **Testing.** Install the official [Playwright](https://cursor.com/marketplace/cursor/playwright) plugin, then add Playwright tests and verify the order flow in the browser.
- **Security.** Install the official [Thermos](https://cursor.com/marketplace/cursor/thermos) plugin and run it on the finished diff. The site will not accept orders on a server.

Install both plugins at project scope with Cursor's plugin install flow before writing app code. If an install is declined, continue with the local Playwright package and a manual security pass, and say so.

## Site

- `/` hero, best sellers, how ordering works, sample hours
- `/menu` full sample catalog
- `/menu/[slug]` cake story, sizes, from-price, allergen note, email and SMS actions
- `/about` bakery story marked as sample
- `/order` explains email and SMS ordering and repeats the placeholder contacts

Sample catalog of six cakes in [`src/content/site.ts`](/Users/bryanvillafuerte/Personal/jonahsbakes/webshop/src/content/site.ts): celebration vanilla, dark chocolate, strawberry, lemon, cookie cake, and a dozen cupcakes. Prices are display-only "from" amounts. Contact placeholders: `orders@jonahsbakes.example` and a reserved fictional SMS number, both called out in the banner and in the content file.

Each order button builds a prefilled message (cake, size, requested date, pickup note):

- `mailto:orders@jonahsbakes.example?subject=...&body=...`
- `sms:` link with the same body

Size and date stay in the browser. Nothing is posted to an API.

## Design

Warm editorial bakery look inspired by the reference layout: off-white ground, cocoa text, one butter accent, a serif for headings, and a plain sans for UI. Large photography areas, a sticky header with Menu and Order, and a mobile-first grid. Original stand-in images generated for the hero and each cake, stored in `public/images/`, with descriptive alt text. No copied Enze photos, reviews, customer counts, or product names.

## Build shape

```mermaid
flowchart LR
  content[site.ts] --> pages[Next.js pages]
  pages --> orderLinks[mailto and sms links]
  pages --> tests[Playwright]
  tests --> thermos[Thermos review]
```

- Next.js, TypeScript, Tailwind, static content, `output` suitable for a simple host later
- Shared header, footer, cake card, and order actions
- Metadata titles and descriptions, semantic headings, visible focus, contrast that meets WCAG AA
- Security headers in Next config: `nosniff`, referrer policy, frame denial, and a tight permissions policy
- No order API, no secrets, no third-party trackers, no payment SDK

## Testing and security

Playwright covers: home and menu render the sample cakes, a cake page exposes email and SMS links that include the cake name, the order page shows the placeholder contacts, and there is no checkout route. Then walk the same path in the browser on a desktop width and a phone width.

After the diff is complete, run Thermos for correctness/security and code quality, and fix confirmed issues before calling the preview done.

## Risks

- Placeholder contact details must stay visibly fake so the preview cannot be mistaken for a live shop.
- `sms:` body support differs slightly by phone; the link will still open the cake name and size in the message.
- Generated images are stand-ins until real photos replace files in `public/images/` and entries in `site.ts`.