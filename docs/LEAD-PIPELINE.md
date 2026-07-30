# Lead Pipeline — Form to Airtable

## Overview

The lead capture pipeline is the most critical functional area. Every submission flows:

```
Browser Form → Cloudflare Function → [Validate + Turnstile + Honeypot] → Airtable → Brevo Email → Success Response
```

## Form UX Flow

```
1. User lands on /start-your-claim
2. Form renders with sections:
   - Personal details (name, email, phone, postcode)
   - Claim details (type, when, description)
   - Scotland confirmation (required checkbox)
   - How heard about us (optional)
   - GDPR consent (required, unticked)
   - Turnstile widget (invisible or managed)
3. Client-side validation on blur/submit
4. On submit:
   - Check honeypot (hidden field)
   - Gather Turnstile token
   - POST to /api/submit-claim
5. Show loading state
6. On success → redirect to /thank-you (fire conversion event)
7. On error → show inline error message (don't clear form)
```

## Form Fields Specification

```typescript
interface LeadFormData {
  // Personal details
  fullName: string;          // Required, min 2 chars
  email: string;             // Required, valid email format
  phone: string;             // Required, valid UK phone
  postcode: string;          // Required, valid Scottish postcode pattern

  // Claim details
  injuryType: InjuryType;    // Required, select
  injurySeverity: InjurySeverity; // Required, select (Were you injured?)
  whenHappened: string;       // Required, free text (when and how)
  description: string;       // Required, min 20 chars, max 2000

  // Scotland qualification
  scotlandConfirm: boolean;  // Required, must be true

  // Optional
  howHeard: HowHeardSource;  // Optional select

  // Consent & security
  gdprConsent: boolean;      // Required, must be true
  honeypot: string;          // Hidden — must be empty
  turnstileToken: string;    // From Turnstile widget
}

type InjuryType =
  | 'road-traffic'
  | 'work'
  | 'slip-trip-fall'
  | 'medical-negligence'
  | 'industrial-disease'
  | 'serious-injury'
  | 'fatal-accident'
  | 'other';

type InjurySeverity =
  | 'no'
  | 'minor'
  | 'moderate'
  | 'serious';

type HowHeardSource =
  | 'search'
  | 'social'
  | 'referral'
  | 'other'
  | '';
```

## Client-Side Validation Rules

| Field | Rules | Error message |
|-------|-------|---------------|
| fullName | Required, min 2 chars, no numbers | "Please enter your full name" |
| email | Required, valid email pattern | "Please enter a valid email address" |
| phone | Required, matches UK phone pattern | "Please enter a valid phone number" |
| postcode | Required, matches Scottish postcode regex | "Please enter a valid Scottish postcode" |
| injuryType | Required, must be one of enum values | "Please select your type of injury" |
| injurySeverity | Required, must be one of enum values | "Please tell us if you were injured" |
| whenHappened | Required, min 5 chars | "Please tell us when this happened" |
| description | Required, 20-2000 chars | "Please provide a brief description (at least 20 characters)" |
| scotlandConfirm | Must be checked | "Please confirm your claim relates to Scotland" |
| gdprConsent | Must be checked | "Please tick the box so we can contact you" |

**Scottish postcode validation pattern:**
```typescript
// Scottish postcodes: AB, DD, DG, EH, FK, G, HS, IV, KA, KW, KY, ML, PA, PH, TD, ZE
const SCOTTISH_POSTCODE_PREFIXES = /^(AB|DD|DG|EH|FK|G[0-9]|HS|IV|KA|KW|KY|ML|PA|PH|TD|ZE)/i;
const UK_POSTCODE_FORMAT = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

function isScottishPostcode(postcode: string): boolean {
  return UK_POSTCODE_FORMAT.test(postcode.trim()) && SCOTTISH_POSTCODE_PREFIXES.test(postcode.trim());
}
```

## Server-Side Function: `/api/submit-claim`

**File:** `functions/api/submit-claim.ts`

```typescript
// Pseudocode — full implementation at build time

export async function onRequestPost(context) {
  const { request, env } = context;

  // 1. Parse body
  const body = await request.json();

  // 2. Honeypot check — reject silently if filled
  if (body.honeypot) {
    // Return fake success (don't reveal to bots)
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  }

  // 3. Server-side validation (never trust client)
  const errors = validateSubmission(body);
  if (errors.length > 0) {
    return new Response(JSON.stringify({ success: false, errors }), { status: 400 });
  }

  // 4. Verify Turnstile token
  const turnstileValid = await verifyTurnstile(body.turnstileToken, env.TURNSTILE_SECRET_KEY);
  if (!turnstileValid) {
    return new Response(JSON.stringify({ success: false, errors: ['Verification failed'] }), { status: 403 });
  }

  // 5. Write to Airtable
  const airtableResult = await writeToAirtable(body, env);
  if (!airtableResult.success) {
    return new Response(JSON.stringify({ success: false, errors: ['Submission failed, please try again'] }), { status: 500 });
  }

  // 6. Send confirmation email via Brevo
  await sendConfirmationEmail(body, env);

  // 7. Return success
  return new Response(JSON.stringify({ success: true, id: airtableResult.id }), { status: 200 });
}
```

## Turnstile Verification

```typescript
async function verifyTurnstile(token: string, secret: string): Promise<boolean> {
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      secret,
      response: token,
    }),
  });
  const data = await response.json();
  return data.success === true;
}
```

## Airtable Integration

**Table structure (to create in test base):**

| Field Name | Airtable Type | Maps from |
|-----------|---------------|-----------|
| Full Name | Single line text | fullName |
| Email | Email | email |
| Phone | Phone number | phone |
| Postcode | Single line text | postcode |
| Injury Type | Single select | injuryType |
| When Happened | Long text | whenHappened |
| Description | Long text | description |
| Scotland Confirmed | Checkbox | scotlandConfirm |
| How Heard | Single select | howHeard |
| GDPR Consent | Checkbox | gdprConsent |
| Submitted At | Date/time | Auto (server timestamp) |
| Source URL | URL | Referrer header |
| Status | Single select | Default: "New" |

**Airtable API call:**
```typescript
async function writeToAirtable(data: LeadFormData, env: any) {
  const response = await fetch(
    `https://api.airtable.com/v0/${env.AIRTABLE_BASE_ID}/${encodeURIComponent(env.AIRTABLE_TABLE_NAME)}`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        records: [{
          fields: {
            'Full Name': data.fullName,
            'Email': data.email,
            'Phone': data.phone,
            'Postcode': data.postcode,
            'Injury Type': formatInjuryType(data.injuryType),
            'When Happened': data.whenHappened,
            'Description': data.description,
            'Scotland Confirmed': true,
            'How Heard': data.howHeard || '',
            'GDPR Consent': true,
            'Submitted At': new Date().toISOString(),
            'Status': 'New',
          }
        }]
      }),
    }
  );

  if (!response.ok) {
    return { success: false };
  }

  const result = await response.json();
  return { success: true, id: result.records[0].id };
}
```

## Brevo Transactional Email

**On successful submission, send:**

1. **To the lead** — confirmation that their details have been received
2. **Internal notification** — alert the team of a new lead

```typescript
async function sendConfirmationEmail(data: LeadFormData, env: any) {
  // Email to lead
  await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': env.BREVO_API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sender: { name: 'Personal Injury Claims Scotland', email: 'noreply@[domain]' },
      to: [{ email: data.email, name: data.fullName }],
      subject: 'We've received your claim enquiry',
      htmlContent: getConfirmationTemplate(data),
    }),
  });

  // Internal notification (optional — configure recipient)
  // Similar call with internal recipient and detailed lead info
}
```

## Error Handling

| Scenario | Client response | User sees |
|----------|----------------|-----------|
| Honeypot filled | 200 + fake success | "Thank you" (don't reveal bot detection) |
| Validation fails | 400 + field errors | Inline error messages per field |
| Turnstile fails | 403 | "Verification failed. Please try again." |
| Airtable down | 500 | "Something went wrong. Please try again or call us." |
| Brevo fails | 200 (still success) | Normal thank-you (email failure is non-blocking) |
| Network error | Client-side catch | "Connection error. Please check your internet." |

## Testing Plan (Before Live)

1. **Happy path:** Submit valid form → arrives in test Airtable → email received
2. **Honeypot:** Fill hidden field → silent fake-success, no Airtable record
3. **Validation:** Submit invalid fields → see correct inline errors
4. **Turnstile bypass:** Send request without token → 403 response
5. **Scotland check:** Don't tick Scotland box → form won't submit
6. **GDPR check:** Don't tick consent → form won't submit
7. **Non-Scottish postcode:** Enter English postcode → validation warning
8. **Rate limiting:** Multiple rapid submissions → graceful handling
9. **Airtable offline:** Simulate 500 → user sees retry message
10. **Mobile:** Full flow on iOS Safari + Android Chrome

## Airtable Test Base Setup

Before 17 July, create a personal Airtable base with:
- Same table name as will be used in production
- Same field names and types (see table above)
- Use a personal access token scoped to that base only
- This allows full pipeline testing without touching live data
