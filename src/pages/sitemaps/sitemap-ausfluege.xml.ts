import type { APIRoute } from 'astro';
import { SITE_URL, countries, regions } from '../../lib/travel';

export const GET: APIRoute = () => {
  const urls = [
    ...countries.map((c) => `${SITE_URL}/ausfluege/${c.slug}/`),
    ...regions.map((r) => `${SITE_URL}/ausfluege/${r.slug}/`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
