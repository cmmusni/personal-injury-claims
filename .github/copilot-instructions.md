---
applyTo: "**"
---
# Personal Injury Claims Scotland — Project Instructions

## Project Context
Lead-generation website for a personal injury claims introducer (Scotland only).
Stack: Astro 4.x SSG + Cloudflare Pages + Tailwind CSS + Preact islands + Airtable.

## Critical Rules (Apply to ALL Files)

1. **Scotland only** — Never reference England & Wales law (Limitation Act 1980, OIC portal, whiplash tariff, County Courts, claimant/defendant)
2. **Introducer, not law firm** — Never use "we will", "our lawyers", "our solicitors". Use "our partner", "regulated specialists"
3. **Conditional language** — "could", "may", "can often". Never "will", "guaranteed", "entitled to"
4. **No fabrication** — No invented reviews, stats, case results, team members
5. **Schema** — Only `Service`, `Organization`, `LocalBusiness`. NEVER `LegalService` or `Attorney`
6. **SSG output** — Every page must render full HTML at build time. No client-only content.

## Scots Law Terms (Use These)
- pursuer (NOT claimant)
- defender (NOT defendant)
- 3 years (Prescription and Limitation (Scotland) Act 1973)
- speculative fee agreement (NOT conditional fee agreement)
- QOCS (Civil Litigation (Expenses and Group Proceedings) (Scotland) Act 2018)
- All-Scotland Personal Injury Court / Court of Session
- Law Society of Scotland (NOT SRA)

## Code Style
- TypeScript strict mode
- Tailwind utility classes (use design tokens from tailwind.config.mjs)
- Astro components: PascalCase.astro
- Preact islands: PascalCase.tsx in src/components/islands/
- Content: kebab-case.md in src/content/
- Prefer native HTML elements (details/summary for accordions, dialog for modals)
- Mobile-first responsive design
- All images need alt text, explicit width/height

## File Structure
- Pages → `src/pages/`
- Layouts → `src/layouts/`
- Components → `src/components/`
- Islands (interactive) → `src/components/islands/`
- Content → `src/content/{claim-types,locations,guides,faqs}/`
- API → `functions/api/`
- Utilities → `src/utils/`
