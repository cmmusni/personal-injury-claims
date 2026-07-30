---
description: "Use when working on the lead capture form, API endpoint, Airtable integration, Turnstile verification, or Brevo email sending. Covers validation rules, security, and error handling."
applyTo: ["functions/**", "src/components/islands/ClaimForm.tsx", "src/utils/validation.ts"]
---
# Lead Pipeline Development

## Form Validation (Client + Server)

### Scottish Postcode Pattern
```typescript
const SCOTTISH_PREFIXES = /^(AB|DD|DG|EH|FK|G[0-9]|HS|IV|KA|KW|KY|ML|PA|PH|TD|ZE)/i;
const UK_FORMAT = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
```
Non-Scottish postcodes show a WARNING (not a hard block — person may live elsewhere but accident was in Scotland).

### Required Fields (all must be validated server-side too)
- fullName: min 2 chars, no pure numbers
- email: valid format
- phone: valid UK phone
- postcode: UK format (warn if non-Scottish)
- injuryType: one of enum values
- whenHappened: min 5 chars
- description: 20-2000 chars
- scotlandConfirm: must be true
- gdprConsent: must be true

## Security (Non-Negotiable)
1. **Server-side validation** — mirror ALL client rules on the server. Never trust client input.
2. **Honeypot** — hidden via CSS (not display:none). If filled → return fake 200 success. Never reveal bot detection.
3. **Turnstile** — verify token server-side via challenges.cloudflare.com/turnstile/v0/siteverify
4. **Rate limiting** — Cloudflare's built-in rules (configure in dashboard)
5. **API keys** — ONLY in environment variables. Never in client code.
6. **Input sanitisation** — strip HTML/scripts from all text inputs before Airtable write

## Error Handling
- Honeypot filled → 200 fake success (never reveal to bots)
- Validation fails → 400 with field-level errors
- Turnstile fails → 403
- Airtable error → 500 with generic user message
- Brevo fails → still return 200 success (email failure is non-blocking)

## Airtable Write
- Use REST API v0 (not SDK — keeps bundle small for Workers)
- Table name from env.AIRTABLE_TABLE_NAME
- Always set Status field to "New"
- Always include server timestamp in Submitted At
