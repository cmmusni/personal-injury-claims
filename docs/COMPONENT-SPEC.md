# Component Specifications

## Layout Components

### BaseLayout.astro
**Purpose:** HTML document shell — everything that wraps all pages.

```astro
---
interface Props {
  title: string;
  description: string;
  canonical?: string;
  noindex?: boolean;
  ogImage?: string;
  schema?: object | object[];
}
---
```

**Renders:**
- `<!DOCTYPE html>` + `<html lang="en-GB">`
- `<head>`: charset, viewport, SEOHead, font preloads, GTM script, favicon
- GTM noscript in `<body>`
- SkipLink
- `<slot />` (page content)
- CookieConsent island

### PageLayout.astro
**Purpose:** Standard page wrapper with navigation and footer.

```astro
---
interface Props {
  title: string;
  description: string;
  canonical?: string;
  noindex?: boolean;
  ogImage?: string;
  schema?: object | object[];
  breadcrumbs?: Array<{ label: string; href?: string }>;
}
---
```

**Renders:**
- BaseLayout wrapper
- Header
- Breadcrumbs (if provided)
- `<main id="main-content">` + `<slot />`
- CTABanner (configurable)
- Footer

### ContentLayout.astro
**Purpose:** For long-form content (guides) — adds reading-optimised layout.

```astro
---
interface Props extends PageLayout Props {
  publishDate?: string;
  modifiedDate?: string;
  readingTime?: string;
}
---
```

**Renders:**
- PageLayout wrapper
- Article-width content container (max-w-prose)
- Optional sidebar (related links, TOC)
- Article metadata (dates, reading time)

---

## Navigation Components

### Header.astro
**Renders:**
- Logo (SVG, links to /)
- Primary nav links (desktop)
- CTA button ("Start Your Claim")
- MobileMenuToggle island (hamburger)
- Sticky on scroll (optional — test performance)

### Footer.astro
**Renders:**
- 4-column link grid:
  - Claims: all claim type links
  - Locations: all location links
  - Resources: guides + FAQs
  - Company: About, Contact, Our Partner
- Bottom bar: legal links + disclosures
- Trading entity disclosure (placeholder until confirmed)
- "Manage cookies" link

### Navigation.astro
**Desktop nav with dropdowns:**
- Home
- Claims ▾ (dropdown with all claim types)
- Locations ▾ (dropdown with all locations)
- Guides ▾ (dropdown with all guides)
- How It Works
- FAQs
- Contact

### MobileMenu.astro
**Progressive enhancement:**
- Uses `<details>`/`<summary>` for no-JS accordion behaviour
- Enhanced by MobileMenuToggle island for smooth animation
- Full-screen overlay on mobile

---

## Page Section Components

### Hero.astro
```astro
---
interface Props {
  variant: 'home' | 'sub-page';
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  image?: ImageMetadata;
}
---
```

**Home variant:** Full-width dark gradient, large heading, subtitle, CTA button
**Sub-page variant:** Light background, smaller heading, breadcrumb above

### CTABanner.astro
```astro
---
interface Props {
  heading?: string;   // Default: "Ready to Start Your Claim?"
  text?: string;      // Default: "Get your free, no-obligation claim check today."
  buttonText?: string; // Default: "Start Your Claim"
  buttonHref?: string; // Default: "/start-your-claim"
}
---
```

Full-width coloured banner with heading, text, and CTA button. Appears near footer on most pages.

### ProcessSteps.astro
```astro
---
interface Props {
  steps?: Array<{ number: number; title: string; description: string; icon?: string }>;
}
---
```

**Default steps:**
1. Tell us what happened (free claim check)
2. We match you with a specialist (regulated Scottish solicitors)
3. Your claim is pursued (no win no fee available)

### FAQAccordion.astro
```astro
---
interface Props {
  faqs: Array<{ question: string; answer: string }>;
  generateSchema?: boolean; // If true, includes FAQPage JSON-LD
}
---
```

Uses native `<details>`/`<summary>` — no JavaScript required.

---

## Card Components

### ClaimTypeCard.astro
```astro
---
interface Props {
  title: string;
  slug: string;
  excerpt: string;
  icon?: string;
}
---
```

Links to `/claims/{slug}`. Used on home page and claims overview.

### LocationCard.astro
```astro
---
interface Props {
  city: string;
  slug: string;
  excerpt: string;
}
---
```

Links to `/locations/{slug}`. Used on home page and locations overview.

### GuideCard.astro
```astro
---
interface Props {
  title: string;
  slug: string;
  excerpt: string;
  readingTime?: string;
}
---
```

Links to `/guides/{slug}`. Used on guides overview.

---

## SEO Components

### SEOHead.astro
```astro
---
interface Props {
  title: string;
  description: string;
  canonical?: string;
  noindex?: boolean;
  ogImage?: string;
  ogType?: string;
}
---
```

Renders all `<meta>`, `<link rel="canonical">`, Open Graph, and Twitter card tags.

### SchemaMarkup.astro
```astro
---
interface Props {
  schema: object | object[];
}
---
```

Renders `<script type="application/ld+json">` with the provided schema object(s).

### Breadcrumbs.astro
```astro
---
interface Props {
  items: Array<{ label: string; href?: string }>;
}
---
```

Renders breadcrumb trail with BreadcrumbList schema. Last item has no link (current page).

---

## Interactive Islands (Preact)

### ClaimForm.tsx
**Hydration:** `client:load` (needs to be interactive immediately)

**State management:** Local Preact state (no external state lib needed)

**Sections:**
1. Personal details (name, email, phone, postcode)
2. Claim details (type select, when, description)
3. Confirmations (Scotland checkbox, GDPR consent)
4. Optional (how heard)
5. Turnstile widget
6. Honeypot (hidden)
7. Submit button

**States:**
- `idle` — form ready for input
- `validating` — showing inline errors
- `submitting` — loading spinner, button disabled
- `success` — redirect to /thank-you
- `error` — show error message, form still filled

**Accessibility:**
- All fields have associated `<label>`
- Error messages linked with `aria-describedby`
- Error summary with `role="alert"` and `aria-live="assertive"`
- Focus moves to first error on validation failure
- Submit button has loading text for screen readers

### CookieConsent.tsx
**Hydration:** `client:idle` (not critical path)

**Behaviour:**
- Check for `pic_consent` cookie on mount
- If no cookie → show banner
- If cookie exists → hide (already chosen)
- Accept → set cookie, push `consent_granted` to dataLayer
- Decline → set cookie, push `consent_denied` to dataLayer
- Animate in/out (respect prefers-reduced-motion)

**Accessibility:**
- Focus trap when banner is visible
- First focus on "Accept" button
- Escape key = decline

### MobileMenuToggle.tsx
**Hydration:** `client:load`

**Behaviour:**
- Toggle mobile menu visibility
- Hamburger → X animation
- Body scroll lock when menu open
- Close on escape key
- Close on route change

---

## Utility Components

### SkipLink.astro
```html
<a href="#main-content" class="sr-only focus:not-sr-only ...">
  Skip to main content
</a>
```

Visible only on keyboard focus. Links to `<main id="main-content">`.

---

## Component File Naming

- Static components: `PascalCase.astro`
- Interactive islands: `PascalCase.tsx` (in `islands/` subdirectory)
- Utility functions: `camelCase.ts`
- Content files: `kebab-case.md`
