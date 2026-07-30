# Development Phases & Sprint Plan

## Timeline

**Today:** 30 June 2026
**Front-end deadline:** 17 July 2026
**Available days:** ~17 days (2.5 weeks)

## Phase Overview

```
Phase 1: Foundation (Days 1-3)     → Project scaffold, design system, layouts
Phase 2: Core Pages (Days 4-7)     → Static pages, content collections, templates
Phase 3: Lead Pipeline (Days 8-11) → Form, API, Airtable, email, Turnstile
Phase 4: SEO & Analytics (Days 12-14) → Schema, sitemap, GTM, consent
Phase 5: Polish & QA (Days 15-17)  → Testing, performance, accessibility, deploy
```

---

## Phase 1: Foundation (Days 1-3)

### Goals:
- Project scaffold with Astro + Cloudflare Pages
- Design system (tokens, fonts, base styles)
- Layout components (BaseLayout, PageLayout, Header, Footer)
- Deployment pipeline working (GitHub → Cloudflare Pages)

### Tasks:

| Task | Priority | Details |
|------|----------|---------|
| Init Astro project | P0 | `npm create astro@latest`, Cloudflare adapter |
| Configure Tailwind | P0 | Install, add brand tokens (colours, fonts, spacing) |
| Set up TypeScript | P0 | Strict mode, path aliases |
| Create BaseLayout | P0 | HTML shell, `<head>`, lang="en-GB", skip-link |
| Create PageLayout | P0 | Header + Footer wrapper |
| Build Header/Nav | P0 | Logo, primary nav, CTA button, mobile menu |
| Build Footer | P0 | Link grid, disclosures, legal links |
| Self-host fonts | P1 | Download Inter + Plus Jakarta Sans, configure |
| Create .env.example | P0 | All required env vars documented |
| GitHub repo setup | P0 | .gitignore, initial commit, README |
| Cloudflare Pages connect | P0 | Connect to GitHub, verify auto-deploy |
| Create SEOHead component | P1 | Reusable meta/canonical/OG component |
| Create Breadcrumbs component | P1 | Dynamic breadcrumb trail |

### Deliverable:
- Deployed empty shell with header/footer on staging URL
- Design system visible in consistent styling

---

## Phase 2: Core Pages & Content (Days 4-7)

### Goals:
- All static pages built with layouts
- Content collections configured (schemas)
- Dynamic routes for claims/locations/guides
- Placeholder content in all collections (to be replaced with real copy)

### Tasks:

| Task | Priority | Details |
|------|----------|---------|
| Content collection schemas | P0 | Zod schemas for claim-types, locations, guides, faqs |
| Create claim-type template | P0 | Shared .astro page for all claim types |
| Create location template | P0 | Shared .astro page for all locations |
| Create guide template | P0 | Shared .astro page with article layout |
| Write placeholder content | P1 | Frontmatter + basic body for all 22 content items |
| Build Home page | P0 | Hero, claim types grid, process steps, CTA |
| Build How It Works | P0 | 3-step process, details, FAQ, CTA |
| Build About page | P1 | Company intro, introducer model explanation |
| Build Our Partner page | P1 | Partner arrangement, regulation info |
| Build Contact page | P1 | Contact details, simple form |
| Build FAQs page | P0 | Accordion, FAQPage schema |
| Build legal pages (4) | P1 | Privacy, Terms, Complaints, Cookie Policy |
| Build Claims overview | P1 | Grid of all claim type cards |
| Build Locations overview | P1 | Grid of all location cards |
| Build Guides overview | P1 | Grid of all guide cards |
| Hero component | P0 | Reusable hero with variants (home, sub-page) |
| CTA Banner component | P0 | Reusable call-to-action strip |
| ProcessSteps component | P1 | 3-step visual process |
| ClaimTypeCard component | P1 | Card for listings |

### Deliverable:
- Full page set visible on staging (placeholder content OK)
- All routes resolve, navigation works end-to-end
- Content can be swapped via Markdown files

---

## Phase 3: Lead Pipeline (Days 8-11)

### Goals:
- Claim form fully functional with validation
- Cloudflare Function processing submissions
- Airtable integration (test base)
- Brevo confirmation email
- Turnstile + honeypot spam protection
- Thank-you page with conversion event

### Tasks:

| Task | Priority | Details |
|------|----------|---------|
| Build ClaimForm island | P0 | Preact component with all fields |
| Client-side validation | P0 | All rules from LEAD-PIPELINE.md |
| Scottish postcode validation | P0 | Regex for Scottish prefixes |
| Turnstile integration | P0 | Widget in form, token capture |
| Honeypot field | P0 | Hidden field, CSS-hidden not display:none |
| Start Your Claim page | P0 | Form page with trust intro |
| Thank You page | P0 | Success confirmation, next steps |
| Cloudflare Function | P0 | /api/submit-claim endpoint |
| Server-side validation | P0 | Mirror client rules on server |
| Turnstile verification | P0 | Server-side token check |
| Airtable write | P0 | Create record with all fields |
| Brevo email send | P0 | Confirmation to lead + internal notify |
| Error states | P0 | Inline errors, network error, server error |
| Loading state | P1 | Disable button, show spinner |
| Test Airtable base | P0 | Set up personal base with correct schema |
| End-to-end test | P0 | Full flow: form → function → Airtable → email |
| Form accessibility | P1 | ARIA labels, live regions, focus management |

### Deliverable:
- Submit form on staging → record appears in test Airtable
- Confirmation email received
- Spam protection working
- Error states handled gracefully

---

## Phase 4: SEO & Analytics (Days 12-14)

### Goals:
- All structured data (JSON-LD) implemented and validated
- XML sitemap and robots.txt correct
- GTM + GA4 installed, consent-gated
- Cookie consent banner functional
- Conversion event wired

### Tasks:

| Task | Priority | Details |
|------|----------|---------|
| JSON-LD: Organization | P0 | Site-wide in BaseLayout |
| JSON-LD: Service | P0 | Home + claim type pages |
| JSON-LD: LocalBusiness | P0 | Location pages |
| JSON-LD: Article | P0 | Guide pages |
| JSON-LD: BreadcrumbList | P0 | All pages except home |
| JSON-LD: FAQPage | P0 | FAQ page |
| JSON-LD: HowTo | P1 | "What to do after accident" guide |
| Schema validation | P0 | Test all with validator.schema.org |
| XML sitemap | P0 | Programmatic, exclude noindex pages |
| robots.txt | P0 | Disallow form/thank-you/api |
| Meta/canonical audit | P0 | Verify unique per page |
| GTM container setup | P0 | Create or get client's container |
| GTM snippet install | P0 | In BaseLayout head + noscript |
| GA4 config tag | P0 | Consent-gated in GTM |
| Cookie consent banner | P0 | Preact island, client:idle |
| Consent cookie logic | P0 | Set/read pic_consent cookie |
| lead_submitted event | P0 | DataLayer push on thank-you |
| GTM consent gating | P0 | Tags only fire after consent |
| Test: no consent = no tracking | P0 | Verify in GTM preview |
| Test: consent = tracking | P0 | Verify pageviews + events in GA4 |
| noindex meta tags | P1 | Form page + thank-you page |
| Open Graph tags | P1 | All pages |

### Deliverable:
- Schema validates for all page types
- Sitemap accessible, robots.txt correct
- GTM preview shows correct tag firing
- GA4 realtime shows test events
- No tracking without consent

---

## Phase 5: Polish & QA (Days 15-17)

### Goals:
- Performance optimisation (Lighthouse >90)
- Accessibility audit (>95)
- Cross-browser/device testing
- Final content review
- Staging URL ready for review

### Tasks:

| Task | Priority | Details |
|------|----------|---------|
| Lighthouse audit | P0 | Performance, Accessibility, SEO, Best Practices |
| Image optimisation | P0 | WebP/AVIF, srcset, lazy/eager |
| Font loading optimisation | P1 | Preload, swap, subset |
| CLS fixes | P0 | Explicit image dimensions, font swap |
| Accessibility audit | P0 | axe DevTools, keyboard nav, screen reader |
| Focus state review | P0 | All interactive elements |
| Tap target check | P0 | ≥44px on mobile |
| Reduced motion check | P1 | Disable animations with prefers-reduced-motion |
| Cross-browser test | P0 | Chrome, Firefox, Safari, Edge |
| Mobile test | P0 | iOS Safari, Android Chrome |
| Broken link check | P0 | Internal links all resolve |
| Form re-test | P0 | Full end-to-end on staging |
| Content review | P0 | No E&W law references |
| Scots-law flags | P1 | Document any uncertain content |
| 404 page | P1 | Custom not-found page |
| Final deploy | P0 | Clean build to staging |
| README update | P0 | Final setup/deploy instructions |
| Handover notes | P1 | What's done, what needs input |

### Deliverable:
- Staging URL ready for 17 July review
- All functionality working end-to-end
- Performance and accessibility passing
- Clear list of items needing input

---

---

## Acceptance Criteria (from Brief §9 — Verbatim Requirements)

### By 17 July — Front-End Milestone

Each item below must be DEMONSTRABLY TRUE on the staging URL:

#### A. Complete Front-End
- [ ] All ~35 pages built, responsive, and accessible
- [ ] Full page set populated with Scots-law-accurate content (placeholder OK if flagged)
- [ ] Mobile-first design works on 320px–2560px viewports
- [ ] Custom 404 page handles unknown routes
- [ ] All navigation links resolve (zero broken internal links)

#### B. Distinct Brand
- [ ] Brand tokens applied (colours, fonts, spacing from BRAND-DESIGN.md)
- [ ] Visually distinct from sister sites (bikecrashclaims.co.uk, Car Crash Claims)
- [ ] No law-firm imagery (no gavels, scales, wigs)
- [ ] Logo/wordmark rendered in header

#### C. Lead Form — Fully Functional End-to-End
- [ ] All 12 form fields present and validated (client + server)
- [ ] Scotland qualification: scotlandConfirm checkbox required
- [ ] Scottish postcode validation with warning for non-Scottish
- [ ] Cloudflare Turnstile integrated and verifying
- [ ] Honeypot field present and rejecting bot fills (silent fake-success)
- [ ] Graceful error states (validation, network, server errors)
- [ ] Success state: redirect to /thank-you
- [ ] Confirmation email sends via Brevo on successful submit
- [ ] Record appears in test Airtable with ALL fields correctly mapped
- [ ] GDPR consent captured (unticked by default)

#### D. SEO Implementation Complete
- [ ] **Rendering:** Every page serves full HTML (verify: `curl -s [url] | grep "<h1>"`)
- [ ] **Titles:** Unique `<title>` on every page (include "Scotland" or city name)
- [ ] **Meta descriptions:** Unique, 150-160 chars, per page
- [ ] **Canonical tags:** Self-referencing, full absolute URL, on every page
- [ ] **lang="en-GB"** on `<html>` element
- [ ] **Heading structure:** One H1 per page, no skipped levels
- [ ] **Schema (JSON-LD):**
  - [ ] Organization (site-wide, in BaseLayout)
  - [ ] Service (home page + each claim type page)
  - [ ] LocalBusiness (each location page)
  - [ ] Article (each guide page)
  - [ ] BreadcrumbList (all pages except home)
  - [ ] FAQPage (FAQ page)
  - [ ] HowTo ("what to do after accident" guide)
  - [ ] NO LegalService/Attorney anywhere
  - [ ] All schema validates at validator.schema.org
  - [ ] Schema properties match visible page content
- [ ] **robots.txt:** Serves correctly, disallows /start-your-claim, /thank-you, /api/
- [ ] **XML sitemap:** Accessible, auto-generated, excludes noindex pages
- [ ] **noindex:** Applied to /start-your-claim and /thank-you
- [ ] **Scotland geo-targeting:** Location pages, "Scotland" in titles, no rUK cities
- [ ] **Performance:**
  - [ ] Lighthouse Performance score >90
  - [ ] LCP < 2.5s (hero eager-loaded, fonts preloaded)
  - [ ] CLS < 0.1 (explicit image dimensions, font-display: swap)
  - [ ] INP < 100ms (minimal JS, Preact islands only)
  - [ ] Images: WebP/AVIF, srcset, lazy-load below fold
  - [ ] Fonts: self-hosted, preloaded, font-display: swap
- [ ] **Internal linking:** Claim types ↔ guides ↔ locations ↔ form
- [ ] **Open Graph + Twitter cards** on all pages
- [ ] **Breadcrumbs** render on all non-home pages

#### E. GTM / GA4 + Consent
- [ ] GTM container loads (single install, no duplicates)
- [ ] DataLayer initialised before GTM snippet
- [ ] Cookie consent banner appears on first visit
- [ ] Accept → GA4 fires; Decline → GA4 does NOT fire
- [ ] Consent choice stored in `pic_consent` cookie
- [ ] "Manage cookies" link in footer works
- [ ] GA4 pageviews visible in Realtime report (after consent)
- [ ] `lead_submitted` event fires on /thank-you (NOT on button click)
- [ ] `lead_submitted` marked as Key Event in GA4
- [ ] Event parameters pass: lead_type, lead_location, lead_source
- [ ] No analytics cookies set without consent (PECR compliance)
- [ ] GTM Preview mode shows correct tag firing sequence

#### F. Deployment
- [ ] Code in GitHub with clean commit history
- [ ] README with setup, dev, build, and deploy instructions
- [ ] .env.example documenting all required variables
- [ ] Deployed to Cloudflare Pages staging URL
- [ ] Auto-deploy working (push to main → production, PR → preview)

---

### On / After 17 July — Integration & Launch Readiness

| # | Criterion | Verification |
|---|-----------|-------------|
| 1 | Live Airtable swap | Change env vars; submit test form; record lands in live base with all fields |
| 2 | Verify all fields map correctly | Every form field → correct Airtable column |
| 3 | Cross-browser QA | Chrome, Firefox, Safari, Edge, iOS Safari, Android Chrome |
| 4 | Lighthouse pass (production) | Performance >90, Accessibility >95, SEO >95, Best Practices >90 |
| 5 | Core Web Vitals pass | LCP <2.5s, CLS <0.1, INP <100ms on live URL |
| 6 | Broken-link check | Zero internal 404s (automated crawl) |
| 7 | Crawl check | Google "Inspect URL" or Rich Results Test confirms rendered content |
| 8 | Compliance sign-off | All copy is compliant |
| 9 | Scots-law sign-off | Scottish solicitor partner confirms legal accuracy |
| 10 | Production launch | Live on custom domain, DNS configured, HTTPS working |

---

### Definition of Done (Brief §9 — Exact)

> A fast, crawlable, on-brand, Scotland-specific site where an injured person in Scotland can submit the form and have a complete, consented lead land natively in Airtable, with analytics recording the conversion — all verified on the live deployment, and all legal content accurate to Scots law.

**Decomposed into testable assertions:**
1. **Fast** → Lighthouse Performance >90; LCP <2.5s
2. **Crawlable** → `curl` returns full HTML with content; Google Rich Results Test passes
3. **On-brand** → Distinct from sister sites; brand tokens applied; no law-firm imagery
4. **Scotland-specific** → Zero E&W references; Scots-law terminology throughout; Scottish locations only
5. **Form submission works** → Real person submits → lead lands in Airtable with all fields
6. **Complete lead** → All required fields present: name, email, phone, postcode, injury type, description, when, Scotland confirm, GDPR consent
7. **Consented** → GDPR checkbox was ticked; consent recorded in Airtable
8. **Natively in Airtable** → No redirect to partner site; data in our base
9. **Analytics recording** → GA4 shows `lead_submitted` Key Event with parameters
10. **Verified on live deployment** → All above true on production URL (not just localhost)
11. **Legal content accurate to Scots law** → Solicitor partner has signed off

---

## Post-Launch Tasks

| Task | Owner | Notes |
|------|-------|-------|
| Swap Airtable credentials | Developer | Config change only |
| Verify live submission | Developer | Real lead lands in live base |
| Replace placeholder content | Developer | Final copy |
| Scots-law review | Solicitor | Flag any uncertain content |
| Confirm entity details | Developer | Footer disclosures, legal pages |
| Confirm ICO registration | Developer | Privacy policy |
| Domain + DNS setup | Developer | Cloudflare custom domain |
| Final QA | Developer | Cross-browser, Lighthouse, crawl check |
| Compliance sign-off | Developer | All copy approved |
| Production launch | Developer | DNS switch, verify live |

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| Content not ready by 17 July | Medium | Medium | Build with good placeholders; content is a separate swap |
| Scots-law accuracy issues | Medium | High | Flag everything uncertain; never guess E&W content |
| Turnstile setup delayed | Low | Medium | Can stub with always-pass in dev; real key needed for staging |
| Airtable schema mismatch | Low | Medium | Document expected schema; confirm before swap |
| Performance issues | Low | Medium | Astro SSG + zero-JS baseline makes this unlikely |
| Entity details delayed | Medium | Low | Use [PLACEHOLDER] in footer; swap before launch |
