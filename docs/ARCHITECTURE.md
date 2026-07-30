# Technical Architecture

## Framework Choice: Astro

**Why Astro over alternatives:**
- **SSG by default** — every page is pre-rendered HTML at build time (hard SEO requirement)
- **Islands architecture** — interactive components (form, consent) hydrate independently; rest is zero-JS
- **Content Collections** — type-safe, schema-validated Markdown content for claim types, locations, guides
- **Cloudflare Pages adapter** — official, first-class support with Functions
- **Performance** — zero JS shipped by default, opt-in hydration per component
- **Tailwind integration** — first-class, built-in

**Alternatives considered and rejected:**
- Next.js on Cloudflare: SSR adds complexity without benefit (all content is static)
- SvelteKit: Good option but smaller ecosystem for content-heavy sites
- 11ty: No built-in component model for interactive islands

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     Cloudflare Pages                          │
│                                                              │
│  ┌───────────────────┐    ┌───────────────────────────────┐ │
│  │   Static Assets    │    │  Pages Functions (/api/*)      │ │
│  │   (Astro SSG)      │    │                               │ │
│  │                    │    │  POST /api/submit-claim        │ │
│  │  - HTML pages      │    │    1. Validate fields          │ │
│  │  - CSS (Tailwind)  │    │    2. Check honeypot           │ │
│  │  - JS (islands)    │    │    3. Verify Turnstile token   │ │
│  │  - Images/fonts    │    │    4. Write to Airtable        │ │
│  │  - sitemap.xml     │    │    5. Send Brevo email         │ │
│  │  - robots.txt      │    │    6. Return JSON response     │ │
│  └───────────────────┘    └───────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
         │                              │
         │                              ├──→ Airtable API (lead store)
         │                              ├──→ Brevo API (transactional email)
         │                              └──→ Turnstile API (token verification)
         │
         └──→ Browser
              ├── GTM container (loads after consent)
              │    └── GA4 (pageviews + lead_submitted event)
              ├── Cookie consent banner (Preact island, client:idle)
              └── Claim form (Preact island, client:load)
```

## Directory Structure

```
personal-injury-claims/
├── CLAUDE.md                              # Agent instructions
├── README.md                              # Setup & deploy guide
├── package.json
├── astro.config.mjs                       # Astro config + Cloudflare adapter
├── tailwind.config.mjs                    # Design tokens (colours, fonts, spacing)
├── tsconfig.json
├── .env.example                           # Environment variable template
├── .gitignore
├── .prettierrc
├── .eslintrc.cjs
│
├── public/                                # Static assets (copied as-is)
│   ├── robots.txt
│   ├── favicon.svg
│   ├── og-image.jpg                       # Default Open Graph image
│   └── images/
│       ├── hero/                          # Hero images (eager-loaded)
│       └── content/                       # Content images (lazy-loaded)
│
├── src/
│   ├── pages/                             # File-based routing
│   │   ├── index.astro                    # Home
│   │   ├── how-it-works.astro
│   │   ├── start-your-claim.astro         # Form page [noindex]
│   │   ├── thank-you.astro                # Success [noindex, excluded from sitemap]
│   │   ├── about.astro
│   │   ├── our-partner.astro
│   │   ├── contact.astro
│   │   ├── faqs.astro
│   │   ├── privacy-policy.astro
│   │   ├── terms-of-use.astro
│   │   ├── complaints.astro
│   │   ├── cookie-policy.astro
│   │   ├── sitemap.xml.ts                 # Dynamic XML sitemap generation
│   │   ├── claims/
│   │   │   ├── index.astro                # Claims overview
│   │   │   └── [...slug].astro            # Dynamic claim-type pages
│   │   ├── locations/
│   │   │   ├── index.astro                # Locations overview
│   │   │   └── [...slug].astro            # Dynamic location pages
│   │   └── guides/
│   │       ├── index.astro                # Guides overview
│   │       └── [...slug].astro            # Dynamic guide pages
│   │
│   ├── layouts/
│   │   ├── BaseLayout.astro               # HTML shell: <head>, GTM noscript, skip-link
│   │   ├── PageLayout.astro               # BaseLayout + Header + Footer
│   │   └── ContentLayout.astro            # PageLayout + sidebar/TOC for guides
│   │
│   ├── components/
│   │   ├── Header.astro                   # Site header + navigation
│   │   ├── Footer.astro                   # Footer with legal disclosures
│   │   ├── Navigation.astro               # Desktop nav
│   │   ├── MobileMenu.astro              # Mobile nav (details/summary, no JS)
│   │   ├── Hero.astro                     # Page hero section
│   │   ├── CTABanner.astro                # Call-to-action strip
│   │   ├── ClaimTypeCard.astro            # Card for claim type listings
│   │   ├── LocationCard.astro             # Card for location listings
│   │   ├── GuideCard.astro                # Card for guide listings
│   │   ├── FAQAccordion.astro             # FAQ accordion (details/summary)
│   │   ├── Breadcrumbs.astro              # Breadcrumb navigation
│   │   ├── ProcessSteps.astro             # How it works steps
│   │   ├── SEOHead.astro                  # Meta, canonical, OG tags
│   │   ├── SchemaMarkup.astro             # JSON-LD structured data
│   │   ├── SkipLink.astro                 # Accessibility skip-to-content
│   │   └── islands/                       # Interactive (hydrated) components
│   │       ├── ClaimForm.tsx              # Lead form [client:load]
│   │       ├── CookieConsent.tsx          # Cookie banner [client:idle]
│   │       └── MobileMenuToggle.tsx       # Mobile nav toggle [client:load]
│   │
│   ├── content/                           # Astro Content Collections
│   │   ├── config.ts                      # Collection schemas (Zod)
│   │   ├── claim-types/
│   │   │   ├── road-traffic-accidents.md
│   │   │   ├── accidents-at-work.md
│   │   │   ├── slips-trips-falls.md
│   │   │   ├── clinical-negligence.md
│   │   │   ├── industrial-disease.md
│   │   │   ├── serious-catastrophic-injury.md
│   │   │   ├── fatal-accident-claims.md
│   │   │   └── no-win-no-fee.md
│   │   ├── locations/
│   │   │   ├── glasgow.md
│   │   │   ├── edinburgh.md
│   │   │   ├── aberdeen.md
│   │   │   ├── dundee.md
│   │   │   ├── stirling.md
│   │   │   ├── inverness.md
│   │   │   ├── perth.md
│   │   │   └── paisley.md
│   │   ├── guides/
│   │   │   ├── what-claims-are-worth-scotland.md
│   │   │   ├── what-to-do-after-accident.md
│   │   │   ├── claim-time-limits-scotland.md
│   │   │   ├── how-claims-process-works-scotland.md
│   │   │   ├── no-win-no-fee-explained.md
│   │   │   └── will-claim-affect-employment.md
│   │   └── faqs/
│   │       └── general.yaml               # FAQ entries as structured data
│   │
│   ├── utils/
│   │   ├── schema.ts                      # JSON-LD generator functions
│   │   ├── seo.ts                         # Meta tag / canonical helpers
│   │   ├── constants.ts                   # Site-wide constants
│   │   └── validation.ts                  # Shared form validation rules
│   │
│   └── styles/
│       └── global.css                     # Tailwind directives + custom utilities
│
├── functions/                             # Cloudflare Pages Functions
│   └── api/
│       └── submit-claim.ts                # POST handler: validate → Turnstile → Airtable → email
│
└── docs/                                  # Project documentation
    └── *.md
```

## Key Architectural Decisions

| # | Decision | Choice | Rationale |
|---|----------|--------|-----------|
| 1 | SSG vs SSR | SSG | All pages are static content; no per-request data. Fastest, most crawlable, cheapest to host. |
| 2 | Form framework | Preact island | Needs client interactivity (multi-step, validation, Turnstile). Preact is 3KB vs React's 40KB. |
| 3 | Content format | Markdown + YAML frontmatter | Easy for client/copywriter to edit; schema-validated by Astro. |
| 4 | API layer | Cloudflare Pages Functions | Co-located with hosting; no separate worker deployment needed. |
| 5 | Styling | Tailwind CSS | Utility-first; design tokens in config; small production CSS via purging. |
| 6 | Cookie consent | Custom Preact island | Lightweight; full control over UK PECR compliance; no third-party dependency. |
| 7 | Mobile nav | Progressive enhancement | Works with `<details>`/`<summary>` without JS; enhanced with island. |
| 8 | Sitemap | Programmatic | Generated from content collections at build time; auto-excludes noindex pages. |

## Performance Strategy

| Technique | Implementation |
|-----------|---------------|
| Zero JS by default | Astro ships no JS unless an island is used |
| Preact over React | 3KB runtime for interactive islands |
| Image optimisation | Astro `<Image>` component with WebP/AVIF, srcset |
| Font loading | `font-display: swap`, preload critical font files |
| Hero eager-load | `loading="eager"` + `fetchpriority="high"` on hero image |
| Below-fold lazy | `loading="lazy"` on all non-hero images |
| CSS purging | Tailwind purges unused classes at build |
| Minimal third-party | GTM loads only after consent; no other third-party scripts |
| Reduced motion | `@media (prefers-reduced-motion: reduce)` disables animations |

## Security Considerations

| Concern | Mitigation |
|---------|-----------|
| Form spam | Cloudflare Turnstile + honeypot field |
| XSS | Astro auto-escapes output; CSP headers via Cloudflare |
| API abuse | Rate limiting via Cloudflare (free tier rules) |
| Data exposure | API keys in environment variables only; never client-side |
| CSRF | Turnstile token acts as CSRF protection |
| Input validation | Server-side validation in Functions (never trust client) |
