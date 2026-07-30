# Personal Injury Claims — Scotland

Lead-generation website for a personal injury claims introducer service. **Scotland only, Scots law throughout.**

> **Status:** Planning complete. Awaiting GitHub repo setup to begin development.
> **Front-end deadline:** 17 July 2026

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Astro 4.x (SSG) |
| Hosting | Cloudflare Pages + Functions |
| Styling | Tailwind CSS 3.x |
| Islands | Preact (form, cookie consent) |
| Lead Store | Airtable (via Cloudflare Functions) |
| Spam Protection | Cloudflare Turnstile |
| Email | Brevo (transactional) |
| Analytics | GTM + GA4 (consent-gated, UK PECR) |
| Source Control | GitHub |

## Quick Start

```bash
# Clone
git clone <repo-url>
cd personal-injury-claims

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
# Fill in values (see Environment Variables below)

# Start dev server
npm run dev
# → http://localhost:4321

# Build for production
npm run build

# Preview production build with Cloudflare Functions
npx wrangler pages dev ./dist
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local Astro dev server |
| `npm run build` | Production SSG build |
| `npm run preview` | Preview build locally |
| `npm run check` | Astro type checking |
| `npm run lint` | ESLint + Prettier |
| `npm run format` | Auto-format with Prettier |

## Environment Variables

Create `.env` from `.env.example`:

| Variable | Description | When |
|----------|-------------|------|
| `AIRTABLE_API_KEY` | Airtable personal access token | Test now; live after 17 July |
| `AIRTABLE_BASE_ID` | Airtable base identifier | Test now; live after 17 July |
| `AIRTABLE_TABLE_NAME` | Target table name | `leads` |
| `TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key | Setup needed |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret | Setup needed |
| `BREVO_API_KEY` | Brevo transactional email API key | Setup needed |
| `GTM_ID` | Google Tag Manager container ID | Setup needed |
| `SITE_URL` | Production site URL | Set for canonical/sitemap |

## Deployment

**Automatic via Cloudflare Pages:**
- Push to `main` → production deploy
- Push to feature branch / open PR → preview deploy with unique URL

**Manual deploy:**
```bash
npm run build
npx wrangler pages deploy ./dist --project-name=personal-injury-claims
```

## Project Documentation

All planning and specification docs are in [`docs/`](./docs/):

| Document | Purpose |
|----------|---------|
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Technical architecture & directory structure |
| [INFORMATION-ARCHITECTURE.md](docs/INFORMATION-ARCHITECTURE.md) | Full sitemap & page specifications |
| [LEAD-PIPELINE.md](docs/LEAD-PIPELINE.md) | Form → validation → Airtable pipeline |
| [SEO-PLAN.md](docs/SEO-PLAN.md) | SEO implementation details |
| [BRAND-DESIGN.md](docs/BRAND-DESIGN.md) | Brand tokens & design system |
| [ANALYTICS.md](docs/ANALYTICS.md) | GTM/GA4 setup & consent |
| [COMPLIANCE.md](docs/COMPLIANCE.md) | Regulatory & compliance rules |
| [SCOTS-LAW-GUARDRAILS.md](docs/SCOTS-LAW-GUARDRAILS.md) | Scotland legal accuracy reference |
| [DEVELOPMENT-PHASES.md](docs/DEVELOPMENT-PHASES.md) | Sprint plan & milestones |
| [COMPONENT-SPEC.md](docs/COMPONENT-SPEC.md) | Component hierarchy & props |
| [CONTENT-TEMPLATES.md](docs/CONTENT-TEMPLATES.md) | Content collection schemas |

## Key Constraints

1. **Scotland only** — Scots law end to end
2. **Crawlable HTML** — SSG, no client-only rendering
3. **Introducer model** — not a law firm, compliance language required
4. **Native lead capture** — Airtable backend, no partner redirects
5. **No fabricated content** — no fake reviews, stats, or team members
