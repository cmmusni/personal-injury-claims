---
description: "Orchestrator prompt that executes the full development plan for Personal Injury Claims Scotland. Runs through all 5 phases sequentially, using subagents for content and QA."
---
# Build PIC Scotland — Full Execution

Execute the 5-phase development plan for Personal Injury Claims Scotland.

## Pre-Flight
1. Read `CLAUDE.md` and `docs/DEVELOPMENT-PHASES.md`
2. Confirm Node.js and npm are available
3. Check if project is already scaffolded (look for package.json)

## Phase 1: Foundation
- Scaffold Astro project with Cloudflare + Tailwind + Preact
- Apply brand tokens from `docs/BRAND-DESIGN.md`
- Build BaseLayout, PageLayout, Header, Footer
- Create .env with test values
- Verify `npm run build` succeeds
- Initial commit

## Phase 2: Core Pages + Content
- Define content schemas (src/content/config.ts)
- Create all content collection files (placeholder content OK)
- Build page templates (claims/locations/guides dynamic routes)
- Build all static pages
- Verify all routes render HTML
- Commit per page group

## Phase 3: Lead Pipeline
- Build ClaimForm.tsx island
- Build functions/api/submit-claim.ts
- Wire Turnstile, honeypot, Airtable, Brevo
- Build /start-your-claim and /thank-you pages
- Test full submission flow
- Commit when pipeline works

## Phase 4: SEO & Analytics
- Add JSON-LD schemas to all page types
- Build programmatic sitemap.xml
- Add robots.txt
- Build CookieConsent.tsx island
- Wire GTM dataLayer + consent logic
- Wire lead_submitted conversion event
- Commit when analytics verified

## Phase 5: Polish
- Run Lighthouse (fix any scores below target)
- Accessibility audit (fix violations)
- Final broken-link check
- Search for any E&W legal references (must be zero)
- Final build + deploy verification

## Subagent Usage
- Use `@scots-law-reviewer` after Phase 2 content creation
- Use `@pic-content-writer` if real content is needed (not just placeholders)
- Use `@pic-qa` during Phase 5
