# Content & UX Kit — Implementation Audit

Last audited: 2025-01-19

## Summary

| Section | Status | Notes |
|---------|--------|-------|
| §1 Sitemap | ✅ Complete | All URLs implemented |
| §2 Navigation & Footer | ✅ Complete | Header + 5-column footer + disclosure |
| §3 Tone & Style Guide | ✅ Complete | CTA text, conditional language in place |
| §3a Scots-law Guardrails | ✅ Complete | Terminology correct throughout |
| §4 Wireframe Blueprints | ✅ Complete | All templates implemented |
| §5 Worked Examples | ✅ Complete | Copy matches spec |
| §6 Field Schemas | ✅ Complete | Content Collections match |
| §7 Placeholder Register | 🔄 Tracked | Items flagged for client input |

---

## §1 Sitemap Audit

All required URLs are implemented:

| URL | Status | File |
|-----|--------|------|
| `/` | ✅ | `src/pages/index.astro` |
| `/how-it-works/` | ✅ | `src/pages/how-it-works.astro` |
| `/about/` | ✅ | `src/pages/about.astro` |
| `/our-partner-firm/` | ✅ | `src/pages/our-partner-firm.astro` |
| `/contact/` | ✅ | `src/pages/contact.astro` |
| `/faqs/` | ✅ | `src/pages/faqs.astro` |
| `/start-your-claim/` | ✅ | `src/pages/start-your-claim.astro` (noindex) |
| `/thank-you/` | ✅ | `src/pages/thank-you.astro` (noindex) |
| `/claim-types/` | ✅ | `src/pages/claim-types/index.astro` |
| `/claim-types/[slug]/` | ✅ | 8 claim types in `src/content/claim-types/` |
| `/locations/` | ✅ | `src/pages/locations/index.astro` |
| `/locations/[slug]/` | ✅ | 8 locations in `src/content/locations/` |
| `/guides/` | ✅ | `src/pages/guides/index.astro` |
| `/guides/[slug]/` | ✅ | 6 guides in `src/content/guides/` |
| `/legal/privacy-policy/` | ✅ | `src/pages/legal/privacy-policy.astro` |
| `/legal/terms-of-use/` | ✅ | `src/pages/legal/terms-of-use.astro` |
| `/legal/cookie-policy/` | ✅ | `src/pages/legal/cookie-policy.astro` |
| `/legal/complaints-procedure/` | ✅ | `src/pages/legal/complaints-procedure.astro` |

### Claim Types (8)

1. `road-traffic-accident-claims` ✅
2. `accident-at-work-claims` ✅
3. `slips-trips-falls-claims` ✅
4. `medical-negligence-claims` ✅
5. `industrial-disease-claims` ✅
6. `serious-injury-claims` ✅
7. `fatal-accident-claims` ✅
8. `no-win-no-fee-claims-scotland` ✅

### Locations (8)

1. `personal-injury-claims-glasgow` ✅
2. `personal-injury-claims-edinburgh` ✅
3. `personal-injury-claims-aberdeen` ✅
4. `personal-injury-claims-dundee` ✅
5. `personal-injury-claims-stirling` ✅
6. `personal-injury-claims-inverness` ✅
7. `personal-injury-claims-perth` ✅
8. `personal-injury-claims-paisley` ✅

### Guides (6)

1. `personal-injury-compensation-scotland` ✅
2. `what-to-do-after-an-accident` ✅
3. `personal-injury-time-limits-scotland` ✅
4. `personal-injury-claim-process-scotland` ✅
5. `no-win-no-fee-explained-scotland` ✅
6. `will-making-a-claim-affect-my-job` ✅

---

## §2 Navigation & Footer Audit

### Header Navigation ✅

| Item | Implemented | Notes |
|------|-------------|-------|
| Logo + brand name | ✅ | Circular "P" mark + "Personal Injury Claims" |
| How It Works link | ✅ | |
| Claim Types dropdown | ✅ | 8 items |
| Locations dropdown | ✅ | 8 items |
| Guides dropdown | ✅ | 6 items |
| About dropdown | ✅ | About, Our Partner Firm, How It Works |
| Contact link | ✅ | |
| Primary CTA | ✅ | "Check if you can claim" button |
| Mobile hamburger | ✅ | Hidden on lg+ |

### Footer (5 Columns) ✅

| Column | Status | Items |
|--------|--------|-------|
| Brand/intro | ✅ | Logo, tagline, "introducer not law firm" |
| Claim Types | ✅ | 8 links |
| Locations | ✅ | 7 links + "All locations" |
| Guides | ✅ | 6 links + "All guides" |
| Company | ✅ | About, Partner Firm, How It Works, Contact |
| Legal | ✅ | Privacy, Terms, Complaints, Cookie |

### Footer Disclosure Strip ✅

Contains:
- © year + site name
- "We are an introducer, not a law firm or solicitor"
- 3-year time limit + Prescription and Limitation (Scotland) Act 1973
- No outcome guarantee
- Law Society of Scotland regulation reference

---

## §3 Tone & Style Guide Audit

| Rule | Status | Implementation |
|------|--------|----------------|
| Primary CTA: "Check if you can claim" | ✅ | `CTA_PRIMARY` constant |
| Secondary CTA: "See how it works" | ✅ | `CTA_SECONDARY` constant |
| Conditional language (could, may) | ✅ | Applied throughout content |
| UK English (-ise) | ✅ | Content uses British spellings |
| "Our partner" not "we" | ✅ | All copy refers to partner solicitors |
| No fabricated stats/reviews | ✅ | No invented testimonials |

---

## §3a Scots-Law Guardrails Audit

| Term | Required | Status |
|------|----------|--------|
| "pursuer" (not claimant) | ✅ | Used throughout |
| "defender" (not defendant) | ✅ | Used throughout |
| 3-year limit | ✅ | Referenced in FAQs, footer, guides |
| Prescription and Limitation (Scotland) Act 1973 | ✅ | Full citation in relevant places |
| Speculative fee agreement | ✅ | Used instead of "conditional fee" |
| QOCS | ✅ | Referenced with 2018 Act citation |
| All-Scotland PI Court | ✅ | Mentioned in content |
| Court of Session | ✅ | Mentioned for higher-value claims |
| Law Society of Scotland | ✅ | Footer + partner firm page |

### Prohibited Terms (must NOT appear)

| Term | Status |
|------|--------|
| "claimant" (E&W) | ✅ Not found |
| "defendant" (E&W) | ✅ Not found |
| Limitation Act 1980 | ✅ Not found |
| OIC portal | ✅ Not found |
| Whiplash tariff | ✅ Not found |
| County Court | ✅ Not found |
| High Court (civil) | ✅ Not found |
| SRA / Claims Management Regulator | ✅ Not found |

---

## §4 Wireframe Blueprints Audit

### 4.1 HOME Page

| Section | Status | Notes |
|---------|--------|-------|
| Hero with H1 + subhead | ✅ | |
| Primary + secondary CTA | ✅ | |
| Trust chips (free check, no obligation) | ✅ | |
| How It Works (3 steps) | ✅ | ProcessSteps component |
| Key facts strip | ✅ | 3-year, Scots law, No win no fee |
| Claim types grid | ✅ | 6 shown + "View all" |
| Scotland-only explainer | ✅ | Two-column with FAQ |
| FAQ accordion | ✅ | 4 home FAQs |
| Final CTA band | ✅ | CTABanner component |

### 4.2 Core Content Pages

| Page | Status |
|------|--------|
| How It Works | ✅ |
| About | ✅ |
| Our Partner Firm | ✅ |
| Contact | ✅ |
| FAQs | ✅ |

### 4.3 Claim-Type Template

| Element | Status |
|---------|--------|
| Breadcrumb | ✅ |
| Hero + subhead | ✅ |
| Intro paragraph | ✅ |
| What you could claim for (heads of loss) | ✅ |
| Eligibility criteria | ✅ |
| FAQs | ✅ |
| Related claim types | ✅ |
| Related guides | ✅ |
| CTA banner | ✅ |

### 4.4 Location Template

| Element | Status |
|---------|--------|
| Pattern: `personal-injury-claims-{city}` | ✅ |
| Breadcrumb | ✅ |
| Hero + local context | ✅ |
| Scots law reminders | ✅ |
| Nearby locations links | ✅ |
| CTA banner | ✅ |

### 4.5 Guide Template

| Element | Status |
|---------|--------|
| Article schema | ✅ |
| Breadcrumb | ✅ |
| Standfirst | ✅ |
| Sectioned content | ✅ |
| Key takeaways | ✅ |
| FAQs | ✅ |
| Disclaimer | ✅ |
| CTA banner | ✅ |

### 4.6 Form Page (/start-your-claim/)

| Element | Status | Notes |
|---------|--------|-------|
| noindex | ✅ | `noindex={true}` |
| Personal details fieldset | ✅ | |
| Claim details fieldset | ✅ | |
| Scotland confirmation | ✅ | |
| GDPR consent | ✅ | |
| Turnstile widget | ✅ | |
| Honeypot | ✅ | |
| Success → /thank-you | ✅ | |

---

## §5 Form Fields Audit

| Field | PDF Spec | Implemented | Notes |
|-------|----------|-------------|-------|
| Full name | ✅ | ✅ | `fullName` |
| Email | ✅ | ✅ | `email` |
| Phone | ✅ | ✅ | `phone` |
| Postcode | ✅ | ✅ | `postcode` (Scottish validation) |
| Type of claim | ✅ | ✅ | `injuryType` select |
| Were you injured? | ✅ | ✅ | `injurySeverity` (No/Minor/Moderate/Serious) |
| Happened in Scotland? | ✅ | ✅ | `scotlandConfirm` checkbox |
| When did it happen? | ✅ | ✅ | `whenHappened` |
| What happened? | ✅ | ✅ | `description` |
| How did you hear about us? | ✅ | ✅ | `howHeard` (optional) |
| Consent to contact | ✅ | ✅ | `gdprConsent` |

---

## §6 Schema Types Audit

| Schema Type | PDF Spec | Implemented | Notes |
|-------------|----------|-------------|-------|
| Service | ✅ | ✅ | Home, claim types, locations |
| Organization | ✅ | ✅ | About page |
| BreadcrumbList | ✅ | ✅ | All pages |
| FAQPage | ✅ | ✅ | FAQ pages, home |
| Article | ✅ | ✅ | Guide pages |
| HowTo | ✅ | ✅ | How It Works, home |
| LocalBusiness | ✅ | ✅ | Location pages |
| **LegalService** | ❌ NEVER | ✅ Not used | Correctly avoided |
| **Attorney** | ❌ NEVER | ✅ Not used | Correctly avoided |

---

## §7 Placeholder Register

Items requiring input before launch:

| Item | Location | Status |
|------|----------|--------|
| Partner firm name | constants, partner page | 🔴 PLACEHOLDER |
| Partner firm address | partner page, schema | 🔴 PLACEHOLDER |
| Partner firm phone | partner page, header | 🔴 PLACEHOLDER |
| Law Society link/number | partner page | 🔴 PLACEHOLDER |
| Hero image | home, claim pages | 🟡 Optional |
| Freephone number | header, footer, contact | 🔴 PLACEHOLDER (0800 000 0000) |
| Email address | constants | 🟡 Using generic |
| GTM container ID | env vars | 🔴 PLACEHOLDER |
| Airtable credentials | env vars | 🔴 Test base only until 17 July 2026 |
| Turnstile keys | env vars | 🔴 Test keys |
| Free guide PDF | lead magnet section | 🔴 PLACEHOLDER — section not built |
| Social proof / reviews | home page | 🔴 PLACEHOLDER — section not built |

---

## Outstanding Actions

### Medium Priority (PLACEHOLDER sections)

1. **Free guide lead magnet section** (home page)
   - Marked as PLACEHOLDER in PDF
   - Can implement when PDF asset is available

2. **Social proof section** (home page)
   - Marked as PLACEHOLDER in PDF
   - Requires genuine reviews/testimonials

### Low Priority (Dependencies)

3. Partner firm details — to be confirmed
4. Phone number — to be confirmed
5. GTM/GA4 IDs — setup needed
6. Production Airtable — not until 17 July 2026

---

## Verification Commands

```bash
# Build test
npm run build

# Check for England & Wales terms
grep -r "claimant\|defendant\|county court\|OIC\|whiplash tariff" src/

# Verify noindex pages
grep -r "noindex" src/pages/

# Run Lighthouse
npx lighthouse https://localhost:4321 --view

# Validate schemas
# Copy JSON-LD from page source → validator.schema.org
```

---

## Sign-off

- [x] All sitemap URLs rendering
- [x] Navigation + footer complete
- [x] Scots-law terminology verified
- [x] Form fields match spec (including "Were you injured?")
- [x] Schema types correct
- [x] Placeholders documented
- [x] noindex on form/thank-you pages
- [x] Build passing (37 pages)
