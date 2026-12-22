# Jonah’s Bakes — site and content guide

## Purpose and voice

Introduce Jonah and her home bakery, help visitors explore cakes and Filipino breads and pastries, and explain how to enquire about an order. Copy is warm, clear, and written in Jonah’s first-person voice where she speaks directly. The site does not describe fundraising.

Email and SMS contact values are visibly marked placeholders until Jonah’s real details are available. Sample prices remain in the product data for review but are not displayed. Confirm product sizes, quantities, and allergen details before publishing them as facts.

## Brand and visual style

- Brand name: Jonah’s Bakes
- Background: warm cream (`--ground`, `#FDF6E9`)
- Primary text: cocoa (`--cocoa`, `#49342F`)
- Supporting text: muted brown (`--muted`, `#806D63`)
- Primary action: coral (`--coral`, `#C44740`)
- Soft section background: `#F4EBDD`
- Display and body fonts: Merriweather and Lato, loaded in the root layout
- Layout: mobile-first, max-width 72rem, sticky header, responsive product grids

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Introduce home-baked cakes and Filipino favourites; link to catalogues and ordering guidance |
| `/cakes` | Browse celebration cakes |
| `/cakes/[slug]` | Read a cake description and send an enquiry |
| `/bread-pastries` | Browse breads, pastries, and Filipino treats |
| `/bread-pastries/[slug]` | Read a product description and send an enquiry |
| `/about` | Share Jonah’s baking story and Filipino roots |
| `/order` | Explain what to include in an enquiry and show placeholder contact methods |

## Media and motion

- The homepage hero uses `public/videos/hero-banner.mp4`, muted, looping, and inline, with `public/images/hero-poster.jpg` as its poster and static fallback.
- The video is hidden when reduced motion is requested.
- Real product photos are stored under `public/images/products/`. Products without photos use `public/images/product-placeholder.svg`.
- Decorative product placeholder images use empty alt text; real product images have descriptive alt text.

## Accessibility and SEO

- Use one page-level H1 and descriptive section headings.
- Maintain visible keyboard focus styles and labelled links and controls.
- Keep metadata descriptions specific to each route and use natural product names and ingredients.
- Once the production domain is selected, configure the metadata base URL, canonical URLs, sitemap, robots rules, and absolute Open Graph image URLs.
