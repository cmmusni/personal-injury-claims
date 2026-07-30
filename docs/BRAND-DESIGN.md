# Brand & Design System

## Brand Direction

**Position:** Trustworthy, accessible, distinctly Scottish — without being a law firm.

**Personality:**
- Calm and reassuring (not aggressive or ambulance-chasing)
- Professional but warm (not corporate/cold)
- Scottish-rooted (not generic UK)
- Human and empathetic (not transactional)

**Visual metaphors to use:**
- Recovery, support, moving forward
- Scottish landscapes, cityscapes (tasteful, not cliché)
- Open paths, light, clarity

**Visual metaphors to AVOID:**
- Scales of justice, gavels, wigs (implies law firm)
- Injury/gore imagery
- Pound signs / money piles
- Aggressive "CLAIM NOW" styling

## Colour Palette (Design Tokens)

Inspired by Scottish landscape — teal/deep blue (trust, calm) with warm accent:

```javascript
// tailwind.config.mjs — colors
colors: {
  // Primary — Deep Scottish teal
  primary: {
    50:  '#f0fafb',
    100: '#d0f0f4',
    200: '#a1e0e9',
    300: '#6bcbd8',
    400: '#3db0c1',
    500: '#2196a8',  // Main brand colour
    600: '#1a7a8d',
    700: '#186373',
    800: '#1a505e',
    900: '#1b4350',
    950: '#0c2b35',
  },
  // Secondary — Warm slate (grounding, professional)
  secondary: {
    50:  '#f8f9fa',
    100: '#f1f3f5',
    200: '#e2e6ea',
    300: '#cbd2d9',
    400: '#9aa5b4',
    500: '#6b7b8f',
    600: '#556273',
    700: '#434f5e',
    800: '#3a434e',
    900: '#333a44',
    950: '#21262d',
  },
  // Accent — Warm amber (CTAs, highlights)
  accent: {
    50:  '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',  // CTA colour
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
    950: '#451a03',
  },
  // Success
  success: {
    500: '#10b981',
    600: '#059669',
  },
  // Error
  error: {
    500: '#ef4444',
    600: '#dc2626',
  },
}
```

**Contrast check (WCAG AA):**
- Primary-700 on white: ✓ (body text)
- Primary-900 on white: ✓ (headings)
- White on primary-600: ✓ (buttons)
- White on accent-600: ✓ (CTA buttons)
- Secondary-700 on white: ✓ (secondary text)

## Typography

```javascript
// tailwind.config.mjs — fontFamily
fontFamily: {
  sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
  heading: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
}
```

**Why these fonts:**
- **Plus Jakarta Sans** (headings): Modern, friendly geometric sans; distinctive without being quirky
- **Inter** (body): Excellent readability at small sizes; widely supported; variable font for performance

**Font loading strategy:**
- Self-hosted (no Google Fonts CDN dependency)
- Preload heading font (above fold)
- `font-display: swap` on both
- Subset to Latin characters

**Type scale:**
```css
/* Applied via Tailwind classes */
h1: text-4xl md:text-5xl font-heading font-bold     /* 36px / 48px */
h2: text-3xl md:text-4xl font-heading font-semibold  /* 30px / 36px */
h3: text-2xl font-heading font-semibold              /* 24px */
h4: text-xl font-heading font-medium                 /* 20px */
body: text-base font-sans                            /* 16px */
small: text-sm                                       /* 14px */
```

## Spacing & Layout

```javascript
// Use Tailwind's default spacing scale (4px base)
// Custom additions:
spacing: {
  'section': '5rem',      // 80px — between major page sections
  'section-sm': '3rem',   // 48px — between sections on mobile
}
```

**Container:** max-w-7xl (1280px), px-4 sm:px-6 lg:px-8

**Grid:** 12-column on desktop, collapse to single column on mobile

## Component Styling Patterns

### Buttons
```
Primary CTA:    bg-accent-500 hover:bg-accent-600 text-white rounded-lg px-6 py-3 font-semibold
Secondary:      bg-primary-600 hover:bg-primary-700 text-white rounded-lg px-6 py-3
Outline:        border-2 border-primary-600 text-primary-700 hover:bg-primary-50 rounded-lg px-6 py-3
Ghost:          text-primary-600 hover:text-primary-700 hover:underline
```

### Cards
```
Claim type:     bg-white rounded-xl shadow-sm border border-secondary-200 p-6 hover:shadow-md transition
Location:       bg-white rounded-xl shadow-sm border border-secondary-200 p-6
Guide:          bg-white rounded-xl shadow-sm border border-secondary-200 p-6
```

### Form inputs
```
Default:        border border-secondary-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-primary-500
Error:          border-error-500 focus:ring-error-500
Disabled:       bg-secondary-100 cursor-not-allowed
```

### Hero sections
```
Home:           bg-gradient-to-br from-primary-900 to-primary-700 text-white py-20 lg:py-28
Sub-pages:      bg-primary-50 py-16 lg:py-20 border-b border-primary-100
```

## Accessibility Requirements

| Requirement | Implementation |
|-------------|----------------|
| Contrast | All text meets WCAG AA (4.5:1 normal, 3:1 large) |
| Focus states | Visible focus ring (ring-2 ring-primary-500 ring-offset-2) |
| Tap targets | Minimum 44×44px on all interactive elements |
| Alt text | Descriptive alt on all images; decorative images use alt="" |
| Skip link | "Skip to main content" link, visible on focus |
| Reduced motion | @media (prefers-reduced-motion: reduce) — disable transitions/animations |
| Screen reader | Proper ARIA labels, landmarks, live regions for form errors |
| Heading order | Sequential (h1 → h2 → h3), never skip levels |

## Imagery Guidelines

- **Scottish settings** — cityscapes, landscapes, generic UK professional settings
- **No identifiable people** without proper rights/releases
- **No injury imagery** — no gore, bruises, hospital beds
- **No third-party logos** — no NHS, no insurer logos
- **Format:** WebP primary, AVIF where supported, JPEG fallback
- **Hero images:** 1920×1080 max source, responsive srcset
- **Card images:** 800×600 max source
- **All images:** explicit width/height to prevent CLS

## Logo

Developer to create a simple, clean wordmark:
- "Personal Injury Claims Scotland" or abbreviated "PIC Scotland"
- Uses heading font (Plus Jakarta Sans)
- Works at small sizes (mobile header)
- SVG format for crisp rendering
- Colour version + white version (for dark backgrounds)
- No legal symbols (scales, gavels, etc.)

## Dark Mode

**Not in scope for initial build.** Design tokens are structured to support it later if needed.

## Responsive Breakpoints

Follow Tailwind defaults:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Mobile-first approach — design for mobile, enhance for desktop.
