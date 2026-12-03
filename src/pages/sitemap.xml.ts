import type { APIRoute } from 'astro';
import { countries, deals, hotels, regions } from '../lib/travel';

export const GET: APIRoute = () => {
  const base = 'https://verduften.de';
  const urls = [
    `${base}/`,
    `${base}/suche/`,
    `${base}/last-minute/`,
    `${base}/all-inclusive/`,
    `${base}/fruehbucher/`,
    `${base}/deal-alarm/`,
    `${base}/impressum/`,
    `${base}/datenschutz/`,
    ...countries.map((c) => `${base}/urlaub/${c.slug}/`),
    ...regions.map((r) => `${base}/urlaub/${r.countrySlug}/${r.slug}/`),
    ...hotels.map((h) => `${base}/hotel/${h.slug}/`),
    ...deals.map((d) => `${base}/deal/${d.slug}/`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
