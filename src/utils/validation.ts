// Shared validation rules used client-side and server-side

export const SCOTTISH_POSTCODE_PREFIXES =
  /^(AB|DD|DG|EH|FK|G[0-9]|HS|IV|KA|KW|KY|ML|PA|PH|TD|ZE)/i;
export const UK_POSTCODE_FORMAT = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
export const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const UK_PHONE_FORMAT = /^(\+44|0)[1-9]\d{8,9}$/;

export function isScottishPostcode(postcode: string): boolean {
  const trimmed = postcode.trim().replace(/\s+/g, ' ');
  return UK_POSTCODE_FORMAT.test(trimmed) && SCOTTISH_POSTCODE_PREFIXES.test(trimmed);
}

export function isValidEmail(email: string): boolean {
  return EMAIL_FORMAT.test(email.trim());
}

export function isValidUKPhone(phone: string): boolean {
  const stripped = phone.trim().replace(/[\s\-\(\)]/g, '');
  return UK_PHONE_FORMAT.test(stripped);
}

export interface ValidationErrors {
  [field: string]: string;
}

export interface LeadFormData {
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

export function validateLeadForm(data: LeadFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name';
  } else if (/\d/.test(data.fullName)) {
    errors.fullName = 'Please enter your full name';
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!data.phone || !isValidUKPhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }

  if (!data.postcode || !isScottishPostcode(data.postcode)) {
    errors.postcode = 'Please enter a valid Scottish postcode';
  }

  const validInjuryTypes = [
    'road-traffic',
    'work',
    'slip-trip-fall',
    'medical-negligence',
    'industrial-disease',
    'serious-injury',
    'fatal-accident',
    'other',
  ];
  if (!data.injuryType || !validInjuryTypes.includes(data.injuryType)) {
    errors.injuryType = 'Please select your type of injury';
  }

  const validSeverities = ['no', 'minor', 'moderate', 'serious'];
  if (!data.injurySeverity || !validSeverities.includes(data.injurySeverity)) {
    errors.injurySeverity = 'Please tell us if you were injured';
  }

  if (!data.whenHappened) {
    errors.whenHappened = 'Please select when the accident happened';
  }

  if (!data.description || data.description.trim().length < 10) {
    errors.description = 'Please briefly describe what happened';
  } else if (data.description.trim().length > 600) {
    errors.description = 'Description must be under 600 characters';
  }

  if (!data.scotlandConfirm) {
    errors.scotlandConfirm = 'Please confirm your claim relates to Scotland';
  }

  if (!data.gdprConsent) {
    errors.gdprConsent = 'Please tick the box so we can contact you';
  }

  return errors;
}
