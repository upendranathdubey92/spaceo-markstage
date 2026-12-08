import type { APIRoute } from 'astro';
import { services } from '../lib/content';

/* Generated here rather than with @astrojs/sitemap: that integration made the
   Vite 8 dev server hang on this machine (every request timed out in
   fetchModule), while the build was unaffected. This endpoint costs nothing
   and keeps `astro dev` healthy. */
const SITE = 'https://www.spaceotechnologies.com';

const staticRoutes = [
  { path: '/', priority: '1.0' },
  { path: '/contact-us/', priority: '0.9' },
  { path: '/our-work/', priority: '0.8' },
  { path: '/resources/', priority: '0.6' },
  { path: '/company/', priority: '0.6' },
  { path: '/sitemap/', priority: '0.3' },
  { path: '/company/privacy-policy/', priority: '0.3' },
  { path: '/company/terms-of-use/', priority: '0.3' },
  { path: '/thank-you/', priority: '0.1' },
];

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    ...staticRoutes,
    ...services.map((g) => ({ path: g.href, priority: '0.8' })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITE}${u.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
