import { getCollection } from 'astro:content';
import { SITE_URL } from '../utils/constants';

// Pages to exclude from sitemap
const NOINDEX_PATHS = ['/start-your-claim/', '/thank-you/'];

const staticPages = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/how-it-works/', priority: '0.8', changefreq: 'monthly' },
  { path: '/claim-types/', priority: '0.8', changefreq: 'weekly' },
  { path: '/locations/', priority: '0.8', changefreq: 'monthly' },
  { path: '/guides/', priority: '0.8', changefreq: 'weekly' },
  { path: '/faqs/', priority: '0.7', changefreq: 'monthly' },
  { path: '/about/', priority: '0.6', changefreq: 'monthly' },
  { path: '/contact/', priority: '0.6', changefreq: 'monthly' },
  { path: '/our-partner-firm/', priority: '0.6', changefreq: 'monthly' },
  { path: '/legal/privacy-policy/', priority: '0.3', changefreq: 'yearly' },
  { path: '/legal/terms-of-use/', priority: '0.3', changefreq: 'yearly' },
  { path: '/legal/cookie-policy/', priority: '0.3', changefreq: 'yearly' },
  { path: '/legal/complaints-procedure/', priority: '0.3', changefreq: 'yearly' },
];

export async function GET() {
  const claimTypes = await getCollection('claim-types');
  const locations = await getCollection('locations');
  const guides = await getCollection('guides');

  const dynamicPages = [
    ...claimTypes.map((c) => ({
      path: `/claim-types/${c.slug}/`,
      priority: '0.9',
      changefreq: 'monthly',
      lastmod: c.data.dateModified || c.data.datePublished,
    })),
    ...locations.map((l) => ({
      path: `/locations/${l.slug}/`,
      priority: '0.8',
      changefreq: 'monthly',
      lastmod: l.data.dateModified || l.data.datePublished,
    })),
    ...guides.map((g) => ({
      path: `/guides/${g.slug}/`,
      priority: '0.8',
      changefreq: 'monthly',
      lastmod: g.data.dateModified || g.data.datePublished,
    })),
  ];

  const allPages = [
    ...staticPages.map((p) => ({ ...p, lastmod: undefined })),
    ...dynamicPages,
  ].filter((p) => !NOINDEX_PATHS.includes(p.path));

  const today = new Date().toISOString().split('T')[0];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <lastmod>${page.lastmod || today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
