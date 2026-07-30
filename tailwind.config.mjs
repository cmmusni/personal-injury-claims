/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Brand Pack colors
        primary: {
          DEFAULT: '#0E5C63', // Brand Teal
          50:  '#EAF3F2',     // Teal Tint
          100: '#D5E7E5',
          200: '#B0D1CE',
          300: '#7FB3AE',
          400: '#4D918B',
          500: '#0E5C63',     // Brand Teal
          600: '#0C5058',
          700: '#08383C',     // Deep Teal
          800: '#062A2D',
          900: '#041D1F',
          950: '#021012',
        },
        secondary: {
          // Slate/Ink scale for text
          50:  '#F8FAFA',
          100: '#EEF2F2',
          200: '#DCE5E4',     // Border color
          300: '#B8C7C6',
          400: '#8AA3A2',
          500: '#4A5C5C',     // Slate (muted text)
          600: '#3B4A4A',
          700: '#2D3838',
          800: '#1F2828',
          900: '#102A2C',     // Ink (body text)
          950: '#0A1A1B',
        },
        accent: {
          // Warm Amber scale
          50:  '#FEF8EB',
          100: '#FCF0D2',
          200: '#F9E1A5',
          300: '#F5CD6E',
          400: '#EFB840',
          500: '#E9A23B',     // Warm Amber
          600: '#D08A25',
          700: '#AD6E1D',
          800: '#8D581E',
          900: '#74481E',
          950: '#43260D',
        },
        // Semantic colors
        ink: '#102A2C',
        slate: '#4A5C5C',
        tint: '#EAF3F2',
        border: '#DCE5E4',
        surface: '#FFFFFF',
        success: {
          500: '#10b981',
          600: '#059669',
        },
        error: {
          500: '#ef4444',
          600: '#dc2626',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Fraunces', 'Georgia', 'serif'],
      },
      fontSize: {
        // Brand Pack typography scale
        'display': ['clamp(2.5rem, 5vw, 3rem)', { lineHeight: '1.1', fontWeight: '600' }],
        'h1': ['clamp(2rem, 4vw, 2.5rem)', { lineHeight: '1.15', fontWeight: '600' }],
        'h2': ['clamp(1.75rem, 3vw, 2rem)', { lineHeight: '1.2', fontWeight: '600' }],
        'h3': ['clamp(1.25rem, 2vw, 1.375rem)', { lineHeight: '1.3', fontWeight: '500' }],
        'body': ['1.0625rem', { lineHeight: '1.6' }],      // 17px
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],    // 18px
        'small': ['0.9375rem', { lineHeight: '1.5' }],     // 15px
        'caption': ['0.875rem', { lineHeight: '1.4' }],    // 14px
      },
      borderRadius: {
        DEFAULT: '10px',
        btn: '7px',
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(14, 92, 99, 0.06), 0 1px 2px -1px rgba(14, 92, 99, 0.06)',
        'card-hover': '0 4px 6px -1px rgba(14, 92, 99, 0.08), 0 2px 4px -2px rgba(14, 92, 99, 0.06)',
      },
      spacing: {
        section: '5rem',
        'section-sm': '3rem',
      },
      maxWidth: {
        content: '75ch',
      },
    },
  },
  plugins: [],
};
