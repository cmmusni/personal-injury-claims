# CLAUDE.md — Agent Instructions for Personal Injury Claims (Scotland)

## Project Summary
Lead-generation website for a personal injury claims introducer service covering **Scotland only**.
Stack: Astro (SSG) + Cloudflare Pages + Cloudflare Functions + Airtable + GitHub.

## Critical Constraints — Read Before Any Code
1. **Scotland only** — All content, terminology, legal references must be Scots law. NEVER use England & Wales law.
2. **Crawlable HTML** — Every page must serve fully rendered static HTML (SSG). No client-only SPA rendering.
3. **Introducer, not a law firm** — Never imply the site is a legal practice. Use conditional language ("could", "may").
4. **Native lead capture** — All leads go to Airtable via Cloudflare Functions. No redirects to partner sites.
5. **No fabricated trust signals** — No invented reviews, stats, case results, or team members.
6. **Do NOT connect to live Airtable until 17 July 2026** — Use a test/stub base until then.

## Stack Decisions
- **Framework:** Astro 4.x (static site generation, islands architecture for interactive components)
- **Hosting:** Cloudflare Pages (with Pages Functions for API routes)
- **Styling:** Tailwind CSS 3.x with design tokens in tailwind.config
- **Interactive islands:** Preact (lightweight, for form + cookie consent)
- **Forms:** Cloudflare Turnstile + honeypot + server-side validation
- **Email:** Brevo transactional API
- **Analytics:** GTM + GA4, consent-gated (UK PECR)
- **Structured Data:** JSON-LD (Organization, Service, LocalBusiness, BreadcrumbList, FAQPage, Article, HowTo)
- **Content:** Astro Content Collections (Markdown with frontmatter schemas)

## Key Commands
```bash
npm run dev          # Local dev server (port 4321)
npm run build        # Production build to ./dist
npm run preview      # Preview production build locally
npx wrangler pages dev ./dist  # Test with Cloudflare Functions locally
npm run lint         # ESLint + Prettier check
npm run check        # Astro check (type errors)
```

## File Conventions
- Pages: `src/pages/` (Astro file-based routing)
- Layouts: `src/layouts/`
- Components: `src/components/`
- Interactive islands: `src/components/islands/` (Preact, client:load or client:idle)
- Content collections: `src/content/` (claim-types, locations, guides, faqs)
- API routes: `functions/api/` (Cloudflare Pages Functions)
- Design tokens: `tailwind.config.mjs` + `src/styles/tokens.css`
- Structured data helpers: `src/utils/schema.ts`
- SEO helpers: `src/utils/seo.ts`
- Constants: `src/utils/constants.ts`

## Content Architecture (Data-Driven)
Claim types, locations, and guides use Astro Content Collections with shared templates:
- `src/content/claim-types/*.md` → rendered by `src/pages/claims/[...slug].astro`
- `src/content/locations/*.md` → rendered by `src/pages/locations/[...slug].astro`
- `src/content/guides/*.md` → rendered by `src/pages/guides/[...slug].astro`
- `src/content/faqs/*.yaml` → rendered by FAQ components + page

## Form Fields (All Submissions)
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| fullName | text | Yes | |
| email | email | Yes | |
| phone | tel | Yes | |
| postcode | text | Yes | Scottish postcode validation |
| injuryType | select | Yes | road-traffic, work, public-place, clinical-negligence, industrial-disease, other |
| whenHappened | text | Yes | Free text — when and how |
| description | textarea | Yes | Brief description |
| scotlandConfirm | checkbox | Yes | Must be checked — "I confirm this claim relates to Scotland" |
| howHeard | select | No | Google, social, friend, other |
| gdprConsent | checkbox | Yes | Unticked by default |
| honeypot | text | No | Hidden field — reject if filled |
| turnstileToken | hidden | Yes | Cloudflare Turnstile response |

## Scotland Legal Accuracy — NEVER Get Wrong
- **Time limit:** 3 years (Prescription and Limitation (Scotland) Act 1973)
- **NO whiplash tariff / OIC portal** (England & Wales only — never mention)
- **"No win no fee"** = speculative/success fee agreements + QOCS
- **QOCS legislation:** Civil Litigation (Expenses and Group Proceedings) (Scotland) Act 2018
- **Courts:** All-Scotland Personal Injury Court / Court of Session (higher-value/complex)
- **Terms:** pursuer (NOT claimant), defender (NOT defendant)
- **Regulator:** Law Society of Scotland
- **Never reference:** County Courts, High Court, Claims Management Regulator, MoJ portal

## Compliance Language Rules
- Describe what the CUSTOMER gets, never what "we" do
- Conditional language only: "could", "may", "can often" — NEVER guarantee outcomes
- No specific timeframes for settlement or payment
- "Free" = claim check / downloadable guide only, never whole service
- Partner referred to as "our partner" / "regulated specialists" / "specialist Scottish solicitors"
- Schema types: Service / Organization only — NEVER LegalService / Attorney
- No scales of justice, gavels, wigs, or court imagery

## Git Workflow
- Branch from `main`, PR with meaningful commits
- Deploy previews via Cloudflare Pages (automatic on PR push)
- Commit messages: conventional commits (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`)
- README must include setup + deploy steps

## Environment Variables (to configure)
```
AIRTABLE_API_KEY=         # Test key now; live credentials after 17 July
AIRTABLE_BASE_ID=         # Test base now; live base after 17 July
AIRTABLE_TABLE_NAME=leads
TURNSTILE_SITE_KEY=       # Cloudflare dashboard
TURNSTILE_SECRET_KEY=     # Cloudflare dashboard
BREVO_API_KEY=            # Transactional email
GTM_ID=                   # Google Tag Manager container ID
SITE_URL=                 # Production URL (for canonical tags, sitemap)
```

## Testing Checklist Before Handover
- [ ] All pages render full HTML (curl / view-source confirms content without JS)
- [ ] Form submits to test Airtable with all fields populated correctly
- [ ] Turnstile blocks bot submissions
- [ ] Honeypot rejects filled-hidden-field submissions
- [ ] Scotland confirmation required — form won't submit without it
- [ ] Confirmation email sends on successful submit (Brevo)
- [ ] GA4 conversion event fires on form SUCCESS state, not on button click
- [ ] Cookie consent blocks analytics tags until user accepts
- [ ] Lighthouse: Performance >90, Accessibility >95, SEO >95, Best Practices >90
- [ ] All JSON-LD schema validates at validator.schema.org
- [ ] XML sitemap excludes /start-your-claim and /thank-you
- [ ] robots.txt: noindex on form + thank-you pages
- [ ] Zero references to England & Wales law anywhere on site
- [ ] Mobile tap targets ≥44px, contrast ratios pass WCAG AA
- [ ] Reduced-motion support (@media prefers-reduced-motion)
- [ ] All images have alt text; hero eager-loaded; below-fold lazy-loaded
