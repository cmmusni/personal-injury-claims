# Analytics & Tracking Implementation

## Overview

Google Tag Manager + GA4, consent-gated per UK PECR. Single clean install, no duplicate tags.

## Architecture

```
Cookie Consent Banner (Preact island)
  │
  ├── User accepts → set consent cookie + push to dataLayer
  │                    → GTM fires GA4 config tag
  │
  └── User declines → set decline cookie
                       → GTM does NOT fire (no tracking)

GTM Container (loaded in <head>, but tags consent-gated)
  │
  ├── GA4 Config Tag (fires on consent grant)
  ├── GA4 Page View (fires on all pages after consent)
  └── GA4 Event: lead_submitted (fires on dataLayer event)
```

## GTM Implementation

### Container snippet placement

```html
<!-- BaseLayout.astro <head> — GTM loads but tags are consent-gated -->
<script>
  // GTM — only loads container, individual tags require consent
  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','{GTM_ID}');
</script>

<!-- BaseLayout.astro <body> — noscript fallback -->
<noscript>
  <iframe src="https://www.googletagmanager.com/ns.html?id={GTM_ID}"
    height="0" width="0" style="display:none;visibility:hidden"></iframe>
</noscript>
```

### DataLayer initialisation

```html
<!-- Before GTM snippet -->
<script>
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    'consent_status': 'pending'  // Default: no tracking until consent
  });
</script>
```

## Consent Mechanism (UK PECR Compliance)

### How it works:

1. On first visit: consent banner appears (Preact island, `client:idle`)
2. No analytics/marketing cookies set until user explicitly accepts
3. User choice stored in a first-party cookie (`pic_consent`)
4. On subsequent visits: check cookie, apply stored choice

### Consent states:

| State | Behaviour |
|-------|-----------|
| No cookie (first visit) | Banner shown; no GA4 fires |
| `pic_consent=granted` | GA4 fires; banner hidden |
| `pic_consent=denied` | No GA4; banner hidden (show manage link in footer) |

### DataLayer consent events:

```javascript
// On accept:
window.dataLayer.push({
  event: 'consent_granted',
  consent_status: 'granted'
});

// On decline:
window.dataLayer.push({
  event: 'consent_denied',
  consent_status: 'denied'
});
```

### GTM trigger configuration:

- **GA4 Config Tag trigger:** Custom Event = `consent_granted` OR cookie `pic_consent` = `granted` on page load
- **All GA4 tags:** Use a blocking trigger where `consent_status` ≠ `granted`

## GA4 Events

### Page views
- Fire automatically on GA4 config tag (enhanced measurement)
- For any client-side navigation (unlikely with SSG, but safeguard): push `page_view` event

### Lead submitted (KEY EVENT)

**Fires on:** /thank-you page load (redirect after successful submission)

```javascript
// In thank-you page or on successful form response
window.dataLayer.push({
  event: 'lead_submitted',
  lead_type: '{injury_type}',       // e.g., 'road-traffic'
  lead_location: '{postcode_area}', // e.g., 'EH' (first part of postcode)
  lead_source: '{how_heard}'        // e.g., 'google'
});
```

**GTM setup:**
- Tag: GA4 Event — event name: `lead_submitted`
- Trigger: Custom Event = `lead_submitted`
- Parameters: `lead_type`, `lead_location`, `lead_source`
- Mark as **Key Event** (conversion) in GA4

### Secondary Conversions (Optional but Recommended)

Beyond the primary `lead_submitted` Key Event, track these as secondary GA4 events:

| Event Name | Trigger | Purpose |
|-----------|---------|--------|
| `cta_click` | Click on any "Start Your Claim" CTA button | Measure intent before form |
| `form_start` | User begins filling the form (first field focus) | Measure form engagement |
| `guide_read` | User scrolls >75% of a guide page | Content engagement |
| `faq_expand` | User opens an FAQ accordion item | Content engagement |
| `phone_click` | Click on phone number link (tel:) | Alternative conversion path |

These are NOT Key Events — they're informational. Only `lead_submitted` is the Key Event / conversion.

### Important: Fire on SUCCESS, not on click
The conversion event fires ONLY after:
1. Server confirms successful Airtable write
2. User is redirected to /thank-you
3. Never on form button click (would inflate conversions)

## Cookie Consent Banner — Specification

### Component: `CookieConsent.tsx`

```
┌─────────────────────────────────────────────────────────────┐
│  🍪 We use cookies to understand how you use our site.      │
│  This helps us improve our service. We only track with      │
│  your permission.                                           │
│                                                             │
│  [Accept]  [Decline]  [Cookie Policy →]                     │
└─────────────────────────────────────────────────────────────┘
```

**Behaviour:**
- Fixed to bottom of viewport
- Appears on first visit (no consent cookie)
- Disappears after choice (accept or decline)
- "Manage cookies" link in footer for changing preference
- Accept sets `pic_consent=granted; max-age=31536000; path=/; SameSite=Lax`
- Decline sets `pic_consent=denied; max-age=31536000; path=/; SameSite=Lax`

### Cookies used on site:

| Cookie | Purpose | Category | Duration |
|--------|---------|----------|----------|
| `pic_consent` | Stores consent choice | Strictly necessary | 1 year |
| `_ga` | GA4 client ID | Analytics (requires consent) | 2 years |
| `_ga_*` | GA4 session | Analytics (requires consent) | 2 years |
| `cf_clearance` | Turnstile | Strictly necessary | 30 min |

## Pageview Accuracy

Since the site is SSG with full page loads (not SPA), pageviews are handled natively by GA4's enhanced measurement. No special handling needed.

If any future client-side navigation is added:
```javascript
// Push virtual pageview
window.dataLayer.push({
  event: 'page_view',
  page_path: window.location.pathname,
  page_title: document.title
});
```

## Testing & Verification

### Before handover:
1. **GTM Preview mode:** verify tags fire correctly
2. **GA4 Realtime:** confirm pageviews + lead_submitted events appear
3. **Consent test:** verify NO events in GA4 when consent is declined
4. **Key Event:** confirm lead_submitted is marked as Key Event in GA4
5. **No duplicates:** verify single pageview per page load (not doubled)

### GTM container export:
Include a container export JSON in the repo (`docs/gtm-container.json`) for easy import.

## Implementation Checklist

- [ ] GTM container created
- [ ] GTM snippet in BaseLayout (head + noscript)
- [ ] DataLayer initialised before GTM
- [ ] Cookie consent banner built and functional
- [ ] Consent cookie set correctly on accept/decline
- [ ] GA4 tags consent-gated in GTM
- [ ] lead_submitted event fires on thank-you page
- [ ] lead_submitted marked as Key Event in GA4
- [ ] Event parameters passing correctly (type, location, source)
- [ ] No tracking fires without consent (verified)
- [ ] Cookie policy page documents all cookies
- [ ] "Manage cookies" link in footer works
- [ ] Realtime GA4 shows test pageviews + events
