# Information Architecture — Full Sitemap

## Site Map Overview

```
/                                    Home
├── /how-it-works                    How It Works (3-step process)
├── /start-your-claim                Start Your Claim [NOINDEX] — the lead form
├── /thank-you                       Thank You / Success [NOINDEX, exclude sitemap]
├── /about                           About Us
├── /our-partner                     Our Partner Firm
├── /contact                         Contact
├── /faqs                            FAQs
│
├── /claims/                         Claim Types Overview
│   ├── /claims/road-traffic-accidents
│   ├── /claims/accidents-at-work
│   ├── /claims/slips-trips-falls
│   ├── /claims/clinical-negligence
│   ├── /claims/industrial-disease
│   ├── /claims/serious-catastrophic-injury
│   ├── /claims/fatal-accident-claims
│   └── /claims/no-win-no-fee
│
├── /locations/                      Locations Overview
│   ├── /locations/glasgow
│   ├── /locations/edinburgh
│   ├── /locations/aberdeen
│   ├── /locations/dundee
│   ├── /locations/stirling
│   ├── /locations/inverness
│   ├── /locations/perth
│   └── /locations/paisley
│
├── /guides/                         Guides Overview
│   ├── /guides/what-claims-are-worth-scotland
│   ├── /guides/what-to-do-after-accident
│   ├── /guides/claim-time-limits-scotland
│   ├── /guides/how-claims-process-works-scotland
│   ├── /guides/no-win-no-fee-explained
│   └── /guides/will-claim-affect-employment
│
├── /privacy-policy                  Privacy Policy
├── /terms-of-use                    Terms of Use
├── /complaints                      Complaints Procedure
└── /cookie-policy                   Cookie Policy
```

**Total pages:** ~35 (8 core + 8 claim types + 8 locations + 6 guides + 4 legal + 1 thank-you)

---

## Page Specifications

### Home (`/`)
- **Purpose:** Primary landing page; establish trust, explain service, drive to form
- **H1:** "Personal Injury Claims in Scotland" (or brand-appropriate variant)
- **Key sections:** Hero with CTA → Claim types grid → How it works (3 steps) → Why choose us → Location links → CTA banner
- **Schema:** Organization + Service
- **Internal links to:** /how-it-works, /start-your-claim, all /claims/*, /locations/*

### How It Works (`/how-it-works`)
- **Purpose:** Explain the process; reduce friction before form
- **H1:** "How the Claims Process Works"
- **Key sections:** 3-step visual process → Detail on each step → FAQ section → CTA
- **Schema:** HowTo + BreadcrumbList
- **Steps:** 1. Free claim check → 2. Matched with specialist → 3. Claim pursued on your behalf

### Start Your Claim (`/start-your-claim`) [NOINDEX]
- **Purpose:** The lead capture form — THE conversion page
- **H1:** "Start Your Free Claim Check"
- **Key sections:** Trust intro → Multi-section form → Validation states → Turnstile
- **Schema:** None (noindex page)
- **Meta robots:** `noindex, nofollow`
- **Excluded from:** sitemap.xml

### Thank You (`/thank-you`) [NOINDEX]
- **Purpose:** Confirm submission; set expectations
- **H1:** "Thank You — We've Received Your Claim"
- **Key sections:** Confirmation message → What happens next → Contact details
- **Analytics:** `lead_submitted` event fires here (dataLayer push)
- **Meta robots:** `noindex, nofollow`
- **Excluded from:** sitemap.xml

### About (`/about`)
- **Purpose:** Build trust; explain the trading company / introducer model
- **H1:** "About Personal Injury Claims Scotland"
- **Key sections:** Who we are → What we do (introducer model) → Our values → CTA
- **Compliance:** Make clear this is a trading company / introducer, NOT a law firm

### Our Partner (`/our-partner`)
- **Purpose:** Explain the partner solicitor arrangement transparently
- **H1:** "Our Partner — Regulated Scottish Solicitors"
- **Key sections:** How the partnership works → Regulation (Law Society of Scotland) → What it means for you
- **Compliance:** Don't name the partner in body copy; disclose in footer/legal pages

### Contact (`/contact`)
- **Purpose:** Contact information; secondary conversion path
- **H1:** "Contact Us"
- **Key sections:** Contact details → Office hours → Simple contact form (lighter than claim form)

### FAQs (`/faqs`)
- **Purpose:** Answer common questions; SEO value; reduce support queries
- **H1:** "Frequently Asked Questions"
- **Schema:** FAQPage
- **Content:** 15-20 questions covering process, costs, time limits, Scotland-specific topics

---

## Claim Type Pages (`/claims/[slug]`)

**Template:** Shared layout — Hero → What is [type] → Am I eligible → Compensation (conditional language) → How we help → Related guides → CTA

| Slug | H1 | Key Scots-law notes |
|------|-----|---------------------|
| road-traffic-accidents | Road Traffic Accident Claims in Scotland | 3-year limit; no OIC portal; no whiplash tariff |
| accidents-at-work | Accident at Work Claims in Scotland | Employer's liability; HSE Scotland |
| slips-trips-falls | Slip, Trip & Fall Claims in Scotland | Occupiers' liability (Scotland) Act 1960 |
| clinical-negligence | Clinical Negligence Claims in Scotland | NHS Scotland; 3-year limit from date of knowledge |
| industrial-disease | Industrial Disease Claims in Scotland | Date-of-knowledge rule; asbestos/mesothelioma |
| serious-catastrophic-injury | Serious Injury Claims in Scotland | Court of Session for high-value; interim damages |
| fatal-accident-claims | Fatal Accident Claims in Scotland | Damages (Scotland) Act 2011 |
| no-win-no-fee | No Win No Fee Claims in Scotland | Speculative fee; QOCS; 2018 Act |

**Schema per page:** Service + BreadcrumbList

---

## Location Pages (`/locations/[slug]`)

**Template:** Shared layout — Hero (city-specific) → PI claims in [City] → Claim types available → Local court info → How to start → CTA

| Slug | H1 | Local court reference |
|------|-----|---------------------|
| glasgow | Personal Injury Claims in Glasgow | All-Scotland PI Court (based in Edinburgh, covers all) |
| edinburgh | Personal Injury Claims in Edinburgh | All-Scotland PI Court |
| aberdeen | Personal Injury Claims in Aberdeen | All-Scotland PI Court |
| dundee | Personal Injury Claims in Dundee | All-Scotland PI Court |
| stirling | Personal Injury Claims in Stirling | All-Scotland PI Court |
| inverness | Personal Injury Claims in Inverness | All-Scotland PI Court |
| perth | Personal Injury Claims in Perth | All-Scotland PI Court |
| paisley | Personal Injury Claims in Paisley | All-Scotland PI Court |

**Schema per page:** LocalBusiness + BreadcrumbList
**Note:** All location pages reference the All-Scotland Personal Injury Court. Higher-value cases go to the Court of Session.

---

## Guide Pages (`/guides/[slug]`)

**Template:** Shared layout — Hero → Article body (long-form) → Key takeaways → Related claims → CTA

| Slug | H1 | Schema |
|------|-----|--------|
| what-claims-are-worth-scotland | What Are Personal Injury Claims Worth in Scotland? | Article |
| what-to-do-after-accident | What to Do After an Accident in Scotland | Article + HowTo |
| claim-time-limits-scotland | Claim Time Limits in Scotland — The 3-Year Rule | Article |
| how-claims-process-works-scotland | How the Personal Injury Claims Process Works in Scotland | Article |
| no-win-no-fee-explained | No Win No Fee Explained — How It Works in Scotland | Article |
| will-claim-affect-employment | Will Making a Claim Affect My Employment? | Article |

---

## Legal Pages

| Page | Notes |
|------|-------|
| Privacy Policy | GDPR-compliant; ICO registration required; data retention |
| Terms of Use | Website terms; introducer model disclosure |
| Complaints Procedure | FCA/regulatory requirement for introducers |
| Cookie Policy | Full cookie audit; categories; how to manage |

---

## Internal Linking Strategy

```
Home ←→ All claim types, locations, guides
Claim type pages ←→ Related guides, relevant locations, form
Location pages ←→ All claim types available there, local guides, form
Guides ←→ Related claim types, form
All pages → Form (CTA in hero + footer banner)
Breadcrumbs on all pages except Home
```

---

## Navigation Structure

**Primary nav:** Home | Claims ▾ | Locations ▾ | Guides ▾ | How It Works | FAQs | Contact
**CTA button (persistent):** "Start Your Claim" → /start-your-claim

**Footer:**
- Column 1: Claim types links
- Column 2: Location links
- Column 3: Guides links
- Column 4: Company (About, Contact, Our Partner)
- Bottom bar: Privacy | Terms | Complaints | Cookie Policy | © Trading company name | Regulated by disclosures
