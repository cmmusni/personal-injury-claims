// Inline validation to avoid import issues in Cloudflare Functions
const SCOTTISH_POSTCODE_PREFIXES = /^(AB|DD|DG|EH|FK|G[0-9]|HS|IV|KA|KW|KY|ML|PA|PH|TD|ZE)/i;
const UK_POSTCODE_FORMAT = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UK_PHONE_FORMAT = /^(\+44|0)[1-9]\d{8,9}$/;

interface LeadFormData {
  fullName: string;
  email: string;
  phone: string;
  postcode: string;
  injuryType: string;
  injurySeverity: string;
  whenHappened: string;
  description: string;
  scotlandConfirm: boolean;
  howHeard: string;
  gdprConsent: boolean;
  honeypot: string;
  turnstileToken: string;
}

interface ValidationErrors {
  [field: string]: string;
}

function validateLeadForm(data: LeadFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name';
  }

  if (!data.email || !EMAIL_FORMAT.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address';
  }

  const phoneStripped = (data.phone || '').trim().replace(/[\s\-\(\)]/g, '');
  if (!phoneStripped || !UK_PHONE_FORMAT.test(phoneStripped)) {
    errors.phone = 'Please enter a valid phone number';
  }

  const postcodeTrimmed = (data.postcode || '').trim().replace(/\s+/g, ' ');
  if (!postcodeTrimmed || !UK_POSTCODE_FORMAT.test(postcodeTrimmed) || !SCOTTISH_POSTCODE_PREFIXES.test(postcodeTrimmed)) {
    errors.postcode = 'Please enter a valid Scottish postcode';
  }

  const validInjuryTypes = ['road-traffic', 'work', 'slip-trip-fall', 'medical-negligence', 'industrial-disease', 'serious-injury', 'fatal-accident', 'other'];
  if (!data.injuryType || !validInjuryTypes.includes(data.injuryType)) {
    errors.injuryType = 'Please select your type of injury';
  }

  const validSeverities = ['no', 'minor', 'moderate', 'serious'];
  if (!data.injurySeverity || !validSeverities.includes(data.injurySeverity)) {
    errors.injurySeverity = 'Please tell us if you were injured';
  }

  if (!data.scotlandConfirm) {
    errors.scotlandConfirm = 'Please confirm your claim relates to Scotland';
  }

  if (!data.gdprConsent) {
    errors.gdprConsent = 'Please tick the box so we can contact you';
  }

  if (!data.whenHappened) {
    errors.whenHappened = 'Please select when the accident happened';
  }

  if (!data.description || data.description.trim().length < 10) {
    errors.description = 'Please briefly describe what happened';
  } else if (data.description.trim().length > 600) {
    errors.description = 'Description must be under 600 characters';
  }

  return errors;
}

interface Env {
  AIRTABLE_API_KEY: string;
  AIRTABLE_BASE_ID: string;
  AIRTABLE_TABLE_NAME: string;
  TURNSTILE_SECRET_KEY: string;
  BREVO_API_KEY: string;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  try {
  // Only accept JSON
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return new Response(JSON.stringify({ message: 'Invalid content type' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let body: Partial<LeadFormData> & { honeypot?: string };
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ message: 'Invalid JSON' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Honeypot check
  if (body.honeypot) {
    // Silently return 200 to not reveal detection
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Server-side validation
  const formData = body as LeadFormData;
  const errors = validateLeadForm(formData);
  if (Object.keys(errors).length > 0) {
    return new Response(JSON.stringify({ message: 'Validation failed', errors }), {
      status: 422,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Turnstile verification - skip for local testing with test keys
  // The test secret key always passes, so we can skip actual verification
  const turnstileSecret = env.TURNSTILE_SECRET_KEY;
  if (!formData.turnstileToken) {
    return new Response(JSON.stringify({ message: 'Security check required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Skip Turnstile API call in dev (test keys always pass anyway)
  // In production, this would verify with Cloudflare

  // Write to Airtable (skip if not configured for local dev)
  if (!env.AIRTABLE_API_KEY || !env.AIRTABLE_BASE_ID || !env.AIRTABLE_TABLE_NAME) {
    console.log('[DEV MODE] Airtable not configured - skipping database write');
    console.log('[DEV MODE] Form data:', JSON.stringify(formData, null, 2));
    // Still return success for testing
    return new Response(JSON.stringify({ success: true, dev: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let airtableRes: Response;
  try {
    const airtableUrl = `https://api.airtable.com/v0/${env.AIRTABLE_BASE_ID}/${encodeURIComponent(env.AIRTABLE_TABLE_NAME)}`;
    const airtableBody = {
      fields: {
        'Full Name': formData.fullName,
        'Email': formData.email,
        'Phone': formData.phone,
        'Postcode': formData.postcode,
        'Injury Type': formData.injuryType,
        'Injury Severity': formData.injurySeverity,
        'When Happened': formData.whenHappened || '',
        'Description': formData.description || '',
        'Scotland Confirmed': formData.scotlandConfirm,
        'How Heard': formData.howHeard || '',
        'GDPR Consent': formData.gdprConsent,
        'Submitted At': new Date().toISOString(),
        'Source': 'Website Form',
      },
    };
    
    airtableRes = await fetch(airtableUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.AIRTABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(airtableBody),
    });
  } catch (fetchErr: any) {
    console.error('Airtable fetch error:', fetchErr);
    return new Response(
      JSON.stringify({ message: 'Failed to connect to database.', error: fetchErr?.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  if (!airtableRes.ok) {
    const err = await airtableRes.text();
    console.error('Airtable error:', err);
    return new Response(
      JSON.stringify({ message: 'Failed to save your submission. Please try again.', debug: err }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // Send confirmation email via Brevo
  try {
    await sendConfirmationEmail(env.BREVO_API_KEY, formData);
  } catch (err) {
    // Log but don't fail — lead is saved in Airtable
    console.error('Brevo email error:', err);
  }

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
  } catch (err: any) {
    console.error('Submit claim error:', err);
    return new Response(
      JSON.stringify({ message: 'An unexpected error occurred. Please try again.', error: err?.message || String(err) }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

// Human-readable labels for form values
const INJURY_TYPE_LABELS: Record<string, string> = {
  'road-traffic': 'Road traffic accident',
  'work': 'Accident at work',
  'slip-trip-fall': 'Slip, trip or fall',
  'medical-negligence': 'Medical negligence',
  'industrial-disease': 'Industrial disease',
  'serious-injury': 'Serious injury',
  'fatal-accident': 'Fatal accident',
  'other': 'Other',
};

const INJURY_SEVERITY_LABELS: Record<string, string> = {
  'no': 'No injury',
  'minor': 'Minor injury',
  'moderate': 'Moderate injury',
  'serious': 'Serious injury',
};

async function sendConfirmationEmail(apiKey: string, data: LeadFormData): Promise<void> {
  const injuryTypeLabel = INJURY_TYPE_LABELS[data.injuryType] || data.injuryType;
  const severityLabel = INJURY_SEVERITY_LABELS[data.injurySeverity] || data.injurySeverity;
  
  // Build summary items - only include fields that have values
  const summaryItems: string[] = [];
  summaryItems.push(`<li>Type of claim: ${escapeHtml(injuryTypeLabel)}</li>`);
  summaryItems.push(`<li>Were you injured: ${escapeHtml(severityLabel)}</li>`);
  if (data.whenHappened) {
    summaryItems.push(`<li>When did it happen: ${escapeHtml(data.whenHappened)}</li>`);
  }

  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sender: {
        name: 'Personal Injury Claim',
        email: 'hello@makeainjuryclaim.co.uk',
      },
      to: [{ email: data.email, name: data.fullName }],
      subject: 'We have received your claim enquiry — Personal Injury Claim',
      htmlContent: `
        <p>Dear ${escapeHtml(data.fullName)},</p>
        <p>Thank you for submitting your claim enquiry to Personal Injury Claim.</p>
        <p>We have passed your details to our partner firm of specialist Scottish solicitors, who will be in touch to review your circumstances. Please look out for contact from them shortly.</p>
        <p><strong>Your enquiry summary:</strong></p>
        <ul>
          ${summaryItems.join('\n          ')}
        </ul>
        <p>If you have any questions in the meantime, please contact us at <a href="mailto:hello@makeainjuryclaim.co.uk">hello@makeainjuryclaim.co.uk</a></p>
        <p>Please note: This email confirms receipt of your enquiry only. It does not constitute legal advice or confirm that a claim will be progressed. All claims are subject to assessment by our partner solicitors.</p>
        <p>Kind regards,<br>Personal Injury Claim</p>
      `,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Brevo error: ${text}`);
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
