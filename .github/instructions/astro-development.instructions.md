---
description: "Use when creating or editing Astro components, pages, or layouts. Covers Astro component patterns, island hydration, Content Collections, and Cloudflare Pages integration."
applyTo: ["src/**/*.astro", "src/**/*.tsx", "src/content/**"]
---
# Astro Development Guidelines

## Component Patterns

### Static Components (.astro)
- Default choice for everything that doesn't need client interactivity
- Renders to zero JavaScript in the output
- Use for: layouts, headers, footers, cards, heroes, banners, breadcrumbs, FAQ accordions

### Interactive Islands (.tsx in islands/)
- Only use when client-side state/interactivity is genuinely required
- Current islands: ClaimForm.tsx (client:load), CookieConsent.tsx (client:idle), MobileMenuToggle.tsx (client:load)
- Use Preact (not React) — import from 'preact/hooks'

### Hydration Directives
- `client:load` — hydrate immediately (form, mobile menu)
- `client:idle` — hydrate when browser is idle (cookie consent)
- `client:visible` — hydrate when scrolled into view (rarely needed here)
- NO directive = no JS shipped (default, preferred)

## Content Collections

Query pattern:
```astro
---
import { getCollection, getEntry } from 'astro:content';
const allClaims = await getCollection('claim-types');
const entry = await getEntry('claim-types', 'road-traffic-accidents');
const { Content } = await entry.render();
---
<Content />
```

## Tailwind Usage
- Use design tokens from tailwind.config.mjs (primary-*, secondary-*, accent-*)
- Mobile-first: base styles are mobile, add md: and lg: for larger
- Container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Section spacing: `py-16 lg:py-20`

## Accessibility Checklist (Every Component)
- Semantic HTML elements (nav, main, article, section, aside)
- All images: alt text + explicit width/height
- Interactive elements: ≥44px tap target
- Focus states: `focus:ring-2 focus:ring-primary-500 focus:ring-offset-2`
- Colour contrast: WCAG AA minimum
- Skip navigation link in BaseLayout
