import { useState, useRef, useEffect } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import { validateLeadForm, type ValidationErrors } from '../../utils/validation';
import { INJURY_TYPES, INJURY_SEVERITY, HOW_HEARD_OPTIONS } from '../../utils/constants';

interface FormState {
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

const initialState: FormState = {
  fullName: '',
  email: '',
  phone: '',
  postcode: '',
  injuryType: '',
  injurySeverity: '',
  whenHappened: '',
  description: '',
  scotlandConfirm: false,
  howHeard: '',
  gdprConsent: false,
  honeypot: '',
  turnstileToken: '',
};

// Fields required for each step
const stepFields: Record<number, (keyof FormState)[]> = {
  1: ['fullName', 'email', 'phone', 'postcode'],
  2: ['injuryType', 'injurySeverity', 'whenHappened', 'description'],
  3: ['scotlandConfirm', 'gdprConsent'],
};

const stepTitles = [
  'Your Details',
  'About Your Claim',
  'Confirm & Submit',
];

// Icons for field labels
const icons = {
  user: (
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  email: (
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  phone: (
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  location: (
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  accident: (
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  injury: (
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  calendar: (
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  description: (
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
};

interface FieldProps {
  id: string;
  label: string;
  icon?: ComponentChildren;
  error?: string;
  required?: boolean;
  children: ComponentChildren;
  className?: string;
}

function Field({ id, label, icon, error, required, children, className }: FieldProps) {
  return (
    <div class={className || 'space-y-1.5'}>
      <label for={id} class="field-label flex items-center gap-1.5">
        {icon && <span class="text-primary-500">{icon}</span>}
        {label}
        {required && <span class="text-error-500 ml-0.5" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} class="field-error" role="alert">
          <svg class="w-4 h-4 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path
              fill-rule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clip-rule="evenodd"
            />
          </svg>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div class="mb-6">
      {/* Progress bar */}
      <div class="h-1.5 bg-secondary-100 rounded-full overflow-hidden mb-4">
        <div 
          class="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${(current / total) * 100}%` }}
        />
      </div>
      
      {/* Step dots */}
      <div class="flex justify-between">
        {Array.from({ length: total }, (_, i) => {
          const stepNum = i + 1;
          const isComplete = stepNum < current;
          const isCurrent = stepNum === current;
          
          return (
            <div key={stepNum} class="flex flex-col items-center flex-1">
              <div 
                class={`
                  w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold
                  transition-all duration-300 shadow-sm
                  ${isComplete ? 'bg-primary-600 text-white shadow-primary-200' : ''}
                  ${isCurrent ? 'bg-white text-primary-700 ring-2 ring-primary-500 shadow-md' : ''}
                  ${!isComplete && !isCurrent ? 'bg-secondary-100 text-secondary-400' : ''}
                `}
              >
                {isComplete ? (
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                  </svg>
                ) : stepNum}
              </div>
              <span class={`text-xs mt-2 font-medium text-center ${isCurrent ? 'text-primary-700' : isComplete ? 'text-primary-600' : 'text-secondary-400'}`}>
                {stepTitles[i]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Trust badges component
function TrustBadges() {
  return (
    <div class="flex flex-wrap items-center justify-center gap-4 text-xs text-secondary-500 pt-3 border-t border-secondary-100">
      <span class="flex items-center gap-1.5">
        <svg class="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
        </svg>
        Secure & encrypted
      </span>
      <span class="flex items-center gap-1.5">
        <svg class="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
          <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd" />
        </svg>
        No obligation
      </span>
      <span class="flex items-center gap-1.5">
        <svg class="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd" />
        </svg>
        Takes 2 minutes
      </span>
    </div>
  );
}

export default function ClaimForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [turnstileSiteKey, setTurnstileSiteKey] = useState('1x00000000000000000000AA');
  const [turnstileWidgetId, setTurnstileWidgetId] = useState<string | null>(null);
  const [turnstileLoading, setTurnstileLoading] = useState(true);
  const [turnstileError, setTurnstileError] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const totalSteps = 3;

  // Load Turnstile script (explicit render mode)
  useEffect(() => {
    const key = (window as any).__turnstileSiteKey;
    if (key) setTurnstileSiteKey(key);
    if (document.getElementById('turnstile-script')) return;
    const script = document.createElement('script');
    script.id = 'turnstile-script';
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }, []);

  // Render Turnstile when Step 3 is active
  useEffect(() => {
    if (step !== 3 || !turnstileRef.current || turnstileWidgetId) return;

    setTurnstileLoading(true);
    setTurnstileError(false);

    const renderWidget = () => {
      const turnstile = (window as any).turnstile;
      if (!turnstile || !turnstileRef.current) {
        setTurnstileError(true);
        setTurnstileLoading(false);
        return;
      }

      try {
        const widgetId = turnstile.render(turnstileRef.current, {
          sitekey: turnstileSiteKey,
          callback: (token: string) => {
            setForm((prev) => ({ ...prev, turnstileToken: token }));
            setTurnstileLoading(false);
          },
          'expired-callback': () => {
            setForm((prev) => ({ ...prev, turnstileToken: '' }));
          },
          'error-callback': () => {
            setTurnstileError(true);
            setTurnstileLoading(false);
          },
          theme: 'light',
        });
        setTurnstileWidgetId(widgetId);
      } catch (e) {
        setTurnstileError(true);
        setTurnstileLoading(false);
      }
    };

    // Check if Turnstile is already loaded
    if ((window as any).turnstile) {
      renderWidget();
    } else {
      // Wait for script to load with timeout
      const script = document.getElementById('turnstile-script');
      const timeout = setTimeout(() => {
        setTurnstileError(true);
        setTurnstileLoading(false);
      }, 10000); // 10 second timeout
      
      const onLoad = () => {
        clearTimeout(timeout);
        renderWidget();
      };
      
      script?.addEventListener('load', onLoad);
      return () => {
        clearTimeout(timeout);
        script?.removeEventListener('load', onLoad);
      };
    }
  }, [step, turnstileSiteKey, turnstileWidgetId]);

  const update = (field: keyof FormState, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const markTouched = (field: string) => {
    setTouched((prev) => new Set([...prev, field]));
  };

  const handleBlur = (field: keyof FormState) => {
    markTouched(field);
    const fieldErrors = validateLeadForm({ ...form });
    if (fieldErrors[field]) {
      setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
    }
  };

  const validateStep = (stepNum: number): boolean => {
    const fieldsToValidate = stepFields[stepNum] || [];
    const allErrors = validateLeadForm(form);
    const stepErrors: ValidationErrors = {};
    
    for (const field of fieldsToValidate) {
      if (allErrors[field]) {
        stepErrors[field] = allErrors[field];
      }
    }
    
    if (Object.keys(stepErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...stepErrors }));
      setTouched((prev) => new Set([...prev, ...fieldsToValidate]));
      
      const firstErrorField = Object.keys(stepErrors)[0];
      const el = formRef.current?.querySelector(`[id="${firstErrorField}"]`) as HTMLElement | null;
      el?.focus();
      return false;
    }
    
    return true;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(s + 1, totalSteps));
    }
  };

  const prevStep = () => {
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    console.log('handleSubmit called', { form, step });

    if (form.honeypot) {
      console.log('Honeypot filled, aborting');
      return;
    }

    if (!validateStep(step)) {
      console.log('Step validation failed');
      return;
    }

    const allErrors = validateLeadForm(form);
    console.log('All errors:', allErrors);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      setTouched(new Set(Object.keys(allErrors)));
      const firstErrorField = Object.keys(allErrors)[0];
      const el = formRef.current?.querySelector(`[id="${firstErrorField}"]`) as HTMLElement | null;
      el?.focus();
      return;
    }

    if (!form.turnstileToken) {
      console.log('No Turnstile token', { turnstileError });
      if (turnstileError) {
        setSubmitError('Security check failed to load. Please refresh the page and try again.');
      } else {
        setSubmitError('Please wait for the security check to complete.');
      }
      return;
    }

    console.log('Starting submission with token:', form.turnstileToken.substring(0, 20) + '...');
    setSubmitting(true);
    setSubmitError(null);

    try {
      console.log('Fetching /api/submit-claim...');
      const res = await fetch('/api/submit-claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      console.log('Response status:', res.status);

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (res.status === 404) {
          throw new Error('Form endpoint not available. Please use: npx wrangler pages dev ./dist');
        }
        throw new Error((data as any).message || 'Submission failed. Please try again.');
      }

      window.location.href = '/thank-you/';
    } catch (err: any) {
      console.error('Submission error:', err);
      if (err.message?.includes('Failed to fetch') || err.message?.includes('NetworkError')) {
        setSubmitError('Cannot connect to server. If developing locally, run: npx wrangler pages dev ./dist');
      } else {
        setSubmitError(err.message || 'Something went wrong. Please try again or call us directly.');
      }
      setSubmitting(false);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      class="relative overflow-hidden rounded-2xl shadow-lg"
      aria-label="Personal injury claim form"
    >
      {/* Gradient accent strip at top */}
      <div class="h-1.5 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700" />
      
      {/* Form content with gradient border effect */}
      <div class="bg-white p-6 md:p-8 border-x border-b border-secondary-200 rounded-b-2xl">
        {/* Honeypot - uses obscure name to avoid browser autofill */}
        <div
          aria-hidden="true"
          style="position:absolute;left:-9999px;opacity:0;pointer-events:none;height:0;overflow:hidden"
          tabIndex={-1}
        >
          <label for="fax_number_do_not_fill">Leave this empty</label>
          <input
            id="fax_number_do_not_fill"
            name="fax_number_do_not_fill"
            type="text"
            tabIndex={-1}
            autocomplete="new-password"
            value={form.honeypot}
            onInput={(e) => update('honeypot', (e.target as HTMLInputElement).value)}
          />
        </div>

        {/* Header */}
        <div class="text-center mb-6">
          <h2 class="text-xl font-bold text-secondary-900 mb-1">Free Claim Check</h2>
          <p class="text-sm text-secondary-500">No obligation · Takes about 2 minutes</p>
        </div>

        <StepIndicator current={step} total={totalSteps} />

        {/* Step 1: Your Details */}
        {step === 1 && (
          <div class="animate-fadeIn">
            <div class="bg-gradient-to-br from-secondary-50 to-white rounded-xl p-5 space-y-5 border border-secondary-100">
              <Field id="fullName" label="Full name" icon={icons.user} error={errors.fullName} required>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autocomplete="name"
                  class={`field-input ${errors.fullName ? 'error' : ''}`}
                  placeholder="e.g. Jane Smith"
                  value={form.fullName}
                  onInput={(e) => update('fullName', (e.target as HTMLInputElement).value)}
                  onBlur={() => handleBlur('fullName')}
                  aria-required="true"
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  aria-invalid={!!errors.fullName}
                />
              </Field>

              <Field id="email" label="Email address" icon={icons.email} error={errors.email} required>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autocomplete="email"
                  class={`field-input ${errors.email ? 'error' : ''}`}
                  placeholder="jane@example.com"
                  value={form.email}
                  onInput={(e) => update('email', (e.target as HTMLInputElement).value)}
                  onBlur={() => handleBlur('email')}
                  aria-required="true"
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  aria-invalid={!!errors.email}
                />
              </Field>

              <Field id="phone" label="Phone number" icon={icons.phone} error={errors.phone} required>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autocomplete="tel"
                  class={`field-input ${errors.phone ? 'error' : ''}`}
                  placeholder="07700 000000"
                  value={form.phone}
                  onInput={(e) => update('phone', (e.target as HTMLInputElement).value)}
                  onBlur={() => handleBlur('phone')}
                  aria-required="true"
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                  aria-invalid={!!errors.phone}
                />
              </Field>

              <Field id="postcode" label="Your postcode" icon={icons.location} error={errors.postcode} required>
                <input
                  id="postcode"
                  name="postcode"
                  type="text"
                  autocomplete="postal-code"
                  class={`field-input max-w-[180px] ${errors.postcode ? 'error' : ''}`}
                  placeholder="EH1 1AA"
                  value={form.postcode}
                  onInput={(e) => update('postcode', (e.target as HTMLInputElement).value.toUpperCase())}
                  onBlur={() => handleBlur('postcode')}
                  aria-required="true"
                  aria-describedby={errors.postcode ? 'postcode-error' : 'postcode-hint'}
                  aria-invalid={!!errors.postcode}
                />
                {!errors.postcode && (
                  <p id="postcode-hint" class="mt-2 text-xs text-secondary-500">
                    Scottish postcodes only (AB, DD, EH, FK, G, etc.)
                  </p>
                )}
              </Field>
            </div>

            <div class="mt-6">
              <button
                type="button"
                onClick={nextStep}
                class="btn-primary w-full text-base py-3.5 shadow-md hover:shadow-lg transition-shadow"
              >
                Continue to claim details
                <svg class="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>

            <TrustBadges />
          </div>
        )}

      {/* Step 2: About Your Claim */}
        {step === 2 && (
          <div class="animate-fadeIn">
            <div class="bg-gradient-to-br from-secondary-50 to-white rounded-xl p-5 space-y-5 border border-secondary-100">
              <Field id="injuryType" label="What type of accident?" icon={icons.accident} error={errors.injuryType} required>
                <select
                  id="injuryType"
                  name="injuryType"
                  class={`field-input ${errors.injuryType ? 'error' : ''}`}
                  value={form.injuryType}
                  onChange={(e) => update('injuryType', (e.target as HTMLSelectElement).value)}
                  onBlur={() => handleBlur('injuryType')}
                  aria-required="true"
                  aria-describedby={errors.injuryType ? 'injuryType-error' : undefined}
                  aria-invalid={!!errors.injuryType}
                >
                  <option value="">Please select...</option>
                  {INJURY_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </Field>

              <Field id="injurySeverity" label="Were you injured?" icon={icons.injury} error={errors.injurySeverity} required>
                <select
                  id="injurySeverity"
                  name="injurySeverity"
                  class={`field-input ${errors.injurySeverity ? 'error' : ''}`}
                  value={form.injurySeverity}
                  onChange={(e) => update('injurySeverity', (e.target as HTMLSelectElement).value)}
                  onBlur={() => handleBlur('injurySeverity')}
                  aria-required="true"
                  aria-describedby={errors.injurySeverity ? 'injurySeverity-error' : undefined}
                  aria-invalid={!!errors.injurySeverity}
                >
                  {INJURY_SEVERITY.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </Field>

              <Field id="whenHappened" label="When did it happen?" icon={icons.calendar} error={errors.whenHappened} required>
                <input
                  id="whenHappened"
                  name="whenHappened"
                  type="date"
                  class={`field-input max-w-[200px] ${errors.whenHappened ? 'error' : ''}`}
                  value={form.whenHappened}
                  onInput={(e) => update('whenHappened', (e.target as HTMLInputElement).value)}
                  onBlur={() => handleBlur('whenHappened')}
                  aria-required="true"
                  aria-invalid={!!errors.whenHappened}
                  max={(() => {
                    const d = new Date();
                    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
                  })()}
                />
                <p class="mt-2 text-xs text-secondary-500">
                  Approximate date is fine if you're unsure
                </p>
              </Field>

              <Field id="description" label="Tell us briefly what happened" icon={icons.description} error={errors.description} required>
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  class={`field-input ${errors.description ? 'error' : ''}`}
                  placeholder="E.g. I was rear-ended at a junction..."
                  value={form.description}
                  onInput={(e) => update('description', (e.target as HTMLTextAreaElement).value)}
                  onBlur={() => handleBlur('description')}
                  aria-required="true"
                  aria-invalid={!!errors.description}
                  maxLength={600}
                />
              </Field>
            </div>

            <div class="flex gap-3 mt-6">
              <button
                type="button"
                onClick={prevStep}
                class="btn-secondary flex-1 py-3.5"
              >
                <svg class="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                </svg>
                Back
              </button>
              <button
                type="button"
                onClick={nextStep}
                class="btn-primary flex-[2] py-3.5 shadow-md hover:shadow-lg transition-shadow"
              >
                Continue to confirm
                <svg class="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>

            <TrustBadges />
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <div class="animate-fadeIn space-y-5">
            {/* Summary Card */}
            <div class="bg-gradient-to-br from-primary-50 to-white rounded-xl p-5 border border-primary-100">
              <div class="flex items-center gap-2 mb-4">
                <div class="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                  <svg class="w-4 h-4 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                  </svg>
                </div>
                <h3 class="text-sm font-semibold text-secondary-900">Review your details</h3>
              </div>
              <div class="grid grid-cols-2 gap-3 text-sm">
                <div class="flex flex-col">
                  <span class="text-secondary-500 text-xs">Name</span>
                  <span class="text-secondary-900 font-medium">{form.fullName}</span>
                </div>
                <div class="flex flex-col">
                  <span class="text-secondary-500 text-xs">Email</span>
                  <span class="text-secondary-900 font-medium truncate">{form.email}</span>
                </div>
                <div class="flex flex-col">
                  <span class="text-secondary-500 text-xs">Phone</span>
                  <span class="text-secondary-900 font-medium">{form.phone}</span>
                </div>
                <div class="flex flex-col">
                  <span class="text-secondary-500 text-xs">Claim type</span>
                  <span class="text-secondary-900 font-medium">
                    {INJURY_TYPES.find(t => t.value === form.injuryType)?.label || '—'}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                class="mt-4 text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                Edit details
              </button>
            </div>

            {/* Confirmation checkboxes */}
            <div class="space-y-3">
              <label class="flex items-start gap-3 cursor-pointer group p-4 rounded-xl border border-secondary-200 hover:border-primary-300 hover:bg-primary-50/30 transition-all">
                <input
                  type="checkbox"
                  id="scotlandConfirm"
                  name="scotlandConfirm"
                  class="form-checkbox mt-0.5"
                  checked={form.scotlandConfirm}
                  onChange={(e) => update('scotlandConfirm', (e.target as HTMLInputElement).checked)}
                  aria-required="true"
                  aria-invalid={!!errors.scotlandConfirm}
                />
                <span class="text-sm text-secondary-700 leading-relaxed">
                  <strong class="text-secondary-900">I confirm this accident happened in Scotland</strong> and I understand this service only covers claims under Scots law.
                  <span class="text-error-500 ml-0.5">*</span>
                </span>
              </label>
              {errors.scotlandConfirm && (
                <p class="field-error ml-7" role="alert">
                  <svg class="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                  </svg>
                  <span>{errors.scotlandConfirm}</span>
                </p>
              )}

              <label class="flex items-start gap-3 cursor-pointer group p-4 rounded-xl border border-secondary-200 hover:border-primary-300 hover:bg-primary-50/30 transition-all">
                <input
                  type="checkbox"
                  id="gdprConsent"
                  name="gdprConsent"
                  class="form-checkbox mt-0.5"
                  checked={form.gdprConsent}
                  onChange={(e) => update('gdprConsent', (e.target as HTMLInputElement).checked)}
                  aria-required="true"
                  aria-invalid={!!errors.gdprConsent}
                />
                <span class="text-sm text-secondary-700 leading-relaxed">
                  I agree to be contacted about my claim and accept the{' '}
                  <a href="/legal/privacy-policy/" class="text-primary-600 hover:text-primary-700 underline">Privacy Policy</a>.
                  <span class="text-error-500 ml-0.5">*</span>
                </span>
              </label>
              {errors.gdprConsent && (
                <p class="field-error ml-7" role="alert">
                  <svg class="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                  </svg>
                  <span>{errors.gdprConsent}</span>
                </p>
              )}
            </div>

            <Field id="howHeard" label="How did you find us?">
              <select
                id="howHeard"
                name="howHeard"
                class="field-input"
                value={form.howHeard}
                onChange={(e) => update('howHeard', (e.target as HTMLSelectElement).value)}
              >
                <option value="">Select an option (optional)</option>
                {HOW_HEARD_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </Field>

            {/* Turnstile */}
            <div class="flex flex-col items-center py-2">
              {turnstileLoading && !form.turnstileToken && !turnstileError && (
                <div class="flex items-center gap-2 text-sm text-secondary-500 py-3">
                  <svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Loading security check...
                </div>
              )}
              {turnstileError && (
                <div class="text-sm text-error-600 py-2">
                  Security check failed to load. Please refresh the page.
                </div>
              )}
              {form.turnstileToken && (
                <div class="flex items-center gap-2 text-sm text-success-600 py-2">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                  Security verified
                </div>
              )}
              <div ref={turnstileRef} />
            </div>

            {/* Error message */}
            {submitError && (
              <div role="alert" class="rounded-xl border border-error-200 bg-error-50 p-4 flex items-start gap-3">
                <svg class="w-5 h-5 text-error-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
                </svg>
                <div class="text-sm text-error-700">
                  <strong>Error:</strong> {submitError}
                </div>
              </div>
            )}

            <div class="flex gap-3 pt-2">
              <button
                type="button"
                onClick={prevStep}
                class="btn-secondary flex-1 py-3.5"
              >
                <svg class="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                </svg>
                Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                class="btn-primary flex-[2] py-3.5 shadow-md hover:shadow-lg transition-shadow"
              >
                {submitting ? (
                  <span class="flex items-center justify-center gap-2">
                    <svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Submitting...
                  </span>
                ) : (
                  <span class="flex items-center justify-center gap-2">
                    Submit my claim check
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                )}
              </button>
            </div>

            <TrustBadges />
          </div>
        )}
      </div>
    </form>
  );
}
