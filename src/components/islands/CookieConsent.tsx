import { useState, useEffect } from 'preact/hooks';

const CONSENT_KEY = 'pic_cookie_consent';
type ConsentState = 'pending' | 'accepted' | 'declined';

function loadGTM(gtmId: string) {
  if (typeof window === 'undefined' || !gtmId) return;
  if (document.getElementById('gtm-script')) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

  const script = document.createElement('script');
  script.id = 'gtm-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
  document.head.appendChild(script);
}

export default function CookieConsent() {
  const [consent, setConsent] = useState<ConsentState>('pending');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY) as ConsentState | null;
    if (stored === 'accepted' || stored === 'declined') {
      setConsent(stored);
      if (stored === 'accepted') {
        const gtmId = (window as any).__gtmId;
        if (gtmId) loadGTM(gtmId);
      }
    } else {
      // Slight delay before showing banner
      setTimeout(() => setVisible(true), 500);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, 'accepted');
    setConsent('accepted');
    setVisible(false);
    const gtmId = (window as any).__gtmId;
    if (gtmId) loadGTM(gtmId);
  };

  const handleDecline = () => {
    localStorage.setItem(CONSENT_KEY, 'declined');
    setConsent('declined');
    setVisible(false);
  };

  if (!visible || consent !== 'pending') return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie consent"
      aria-live="polite"
      class="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6"
    >
      <div class="bg-secondary-950 text-white rounded-xl shadow-2xl border border-secondary-700 max-w-3xl mx-auto p-5 sm:p-6">
        <div class="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div class="flex-grow">
            <h2 class="text-sm font-semibold text-white mb-1">Cookie Settings</h2>
            <p class="text-xs text-secondary-300 leading-relaxed">
              We use analytics cookies (Google Analytics via GTM) to understand how visitors use
              our site. These load only with your consent, in line with UK PECR regulations.{' '}
              <a
                href="/cookie-policy/"
                class="text-primary-300 hover:text-primary-200 underline"
              >
                Cookie Policy
              </a>
            </p>
          </div>
          <div class="flex gap-3 flex-shrink-0">
            <button
              onClick={handleDecline}
              class="px-4 py-2 rounded-lg border border-secondary-600 text-secondary-300 hover:bg-secondary-800 text-sm font-medium transition-colors min-h-[44px]"
            >
              Decline
            </button>
            <button
              onClick={handleAccept}
              class="px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-white text-sm font-semibold transition-colors min-h-[44px]"
            >
              Accept Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
