import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import preact from '@astrojs/preact';
import icon from 'astro-icon';

// Pure SSG — no adapter needed. Cloudflare Pages Functions live in /functions/
// and are handled separately by Cloudflare Pages, not by the Astro adapter.
export default defineConfig({
  output: 'static',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    preact({ compat: true }),
    icon({
      include: {
        lucide: ['car', 'hard-hat', 'alert-triangle', 'stethoscope', 'factory', 'shield', 'heart', 'pound-sterling', 'clipboard-list', 'scale', 'check-square', 'map-pin', 'message-circle', 'hand', 'check'],
      },
    }),
  ],
  site: import.meta.env.SITE_URL || 'https://makeainjuryclaim.co.uk',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
