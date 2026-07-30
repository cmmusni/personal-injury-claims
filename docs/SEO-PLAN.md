# SEO Implementation Plan

## Priority 1: Crawlable Rendering (Non-Negotiable)

Every page serves complete HTML content at the point of delivery. Astro SSG guarantees this — verify with:
```bash
curl -s https://[staging-url]/ | grep -i "<h1>"   # Must show content
curl -s https://[staging-url]/ | grep -i "meta"   # Must show meta tags
```

**Bot verification:** Use Google's Rich Results Test and "Inspect URL" in Search Console to confirm Googlebot sees rendered content.

## Meta Tags — Per Page

Every page gets unique, hand-crafted meta in `<SEOHead>` component:

```html
<html lang="en-GB">
<head>
  <title>{pageTitle} | Personal Injury Claims Scotland</title>
  <meta name="description" content="{unique 150-160 char description}" />
  <link rel="canonical" href="{full canonical URL}" />
  <meta name="robots" content="{index,follow OR noindex,nofollow}" />

  <!-- Open Graph -->
  <meta property="og:title" content="{pageTitle}" />
  <meta property="og:description" content="{description}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{canonical URL}" />
  <meta property="og:image" content="{og image URL}" />
  <meta property="og:locale" content="en_GB" />

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{pageTitle}" />
  <meta name="twitter:description" content="{description}" />
</head>
```

**Pages marked `noindex`:** /start-your-claim, /thank-you

## Heading Structure

- **One H1 per page** — always the primary keyword/topic
- **H2s** for major sections
- **H3s** for subsections
- Never skip heading levels

## Structured Data (JSON-LD)

### Organization (site-wide, in BaseLayout)
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Personal Injury Claims Scotland",
  "url": "https://[domain]",
  "logo": "https://[domain]/logo.svg",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "areaServed": "Scotland"
  }
}
```

### Service (Home + each claim type page)
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Personal Injury Claims Scotland",
  "description": "...",
  "provider": { "@type": "Organization", "name": "..." },
  "areaServed": {
    "@type": "Country",
    "name": "Scotland"
  },
  "serviceType": "Personal Injury Claims"
}
```

**⚠ NEVER use `@type: "LegalService"` or `@type: "Attorney"` — compliance requirement.**

**⚠ Schema must match visible page content.** Every structured data property must correspond to content actually visible on the page. Do not add schema properties for information that isn't displayed (e.g., don't put a phone number in LocalBusiness schema unless it's visible on that page). Google penalises mismatches.

### LocalBusiness (Location pages)
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Personal Injury Claims Scotland — {City}",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "{City}",
    "addressCountry": "GB",
    "addressRegion": "Scotland"
  },
  "areaServed": {
    "@type": "City",
    "name": "{City}"
  },
  "url": "https://[domain]/locations/{slug}"
}
```

### Article (Guide pages)
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "{H1}",
  "description": "{meta description}",
  "datePublished": "{publish date}",
  "dateModified": "{last modified}",
  "author": { "@type": "Organization", "name": "Personal Injury Claims Scotland" },
  "publisher": { "@type": "Organization", "name": "Personal Injury Claims Scotland" }
}
```

### BreadcrumbList (All pages except Home)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://[domain]/" },
    { "@type": "ListItem", "position": 2, "name": "{Parent}", "item": "https://[domain]/{parent}/" },
    { "@type": "ListItem", "position": 3, "name": "{Current Page}" }
  ]
}
```

### FAQPage (FAQ page)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "{question text}",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "{answer text}"
      }
    }
  ]
}
```

### HowTo (What to do after an accident guide)
```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "What to Do After an Accident in Scotland",
  "step": [
    { "@type": "HowToStep", "name": "Step 1", "text": "..." },
    { "@type": "HowToStep", "name": "Step 2", "text": "..." }
  ]
}
```

## robots.txt

```
User-agent: *
Allow: /

Disallow: /start-your-claim
Disallow: /thank-you
Disallow: /api/

Sitemap: https://[domain]/sitemap.xml
```

## XML Sitemap

Generated programmatically from content collections. Rules:
- Include: all indexed pages (core, claims, locations, guides, legal)
- Exclude: /start-your-claim, /thank-you, /api/*
- Set `<lastmod>` from content frontmatter `dateModified`
- Priority: Home 1.0, Claims 0.8, Locations 0.8, Guides 0.7, Legal 0.3

## Scotland Geo-Targeting Strategy

1. **Location pages** for 8 Scottish cities — title/H1/content all city-specific
2. **Scottish postcode areas** referenced in content where relevant
3. **"Scotland" in titles** — primary pages include "in Scotland" in title tags
4. **No rUK cities** — never create pages for English, Welsh, or NI cities
5. **Content signals** — references to Scottish courts, legislation, Law Society of Scotland
6. **Google Business Profile** — recommend client sets up (not developer's responsibility)

## Performance / Core Web Vitals Targets

| Metric | Target | How |
|--------|--------|-----|
| LCP | < 2.5s | Eager-load hero; preload critical font; optimise images |
| FID/INP | < 100ms | Minimal JS; Preact islands only where needed |
| CLS | < 0.1 | Set explicit dimensions on images/embeds; font-display: swap |

### Implementation:
- **Images:** Astro `<Image>` with WebP/AVIF generation, srcset, explicit width/height
- **Fonts:** Self-hosted, preloaded, `font-display: swap`, subset if possible
- **CSS:** Tailwind purge removes unused; critical CSS inlined by Astro
- **JS:** Zero by default; only Preact islands hydrate
- **Third-party:** GTM loads only after consent (non-blocking)

## Internal Linking Requirements

- Every claim type page links to: related guides, relevant locations, form
- Every location page links to: all claim types, local guides, form
- Every guide links to: related claim types, form
- Breadcrumbs on every page (except home)
- Footer contains full link grid (claims, locations, guides, legal)
- CTA to /start-your-claim on every page (hero + footer banner)

## Pre-Launch SEO Checklist

- [ ] All pages serve rendered HTML (view-source test)
- [ ] Unique title + meta description on every page
- [ ] One H1 per page
- [ ] Canonical tags correct (self-referencing, full URL)
- [ ] lang="en-GB" on `<html>`
- [ ] JSON-LD validates (schema.org validator)
- [ ] No LegalService/Attorney schema anywhere
- [ ] robots.txt serves correctly
- [ ] XML sitemap accessible and complete
- [ ] noindex pages excluded from sitemap
- [ ] Breadcrumbs render on all non-home pages
- [ ] All images have alt text
- [ ] Lighthouse SEO score >95
- [ ] No broken internal links
- [ ] No orphan pages (every page linked from at least one other)
- [ ] Mobile-friendly test passes
- [ ] Page speed: LCP <2.5s on 4G throttled
