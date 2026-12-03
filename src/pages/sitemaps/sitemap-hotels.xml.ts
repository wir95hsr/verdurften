import type { APIRoute } from 'astro';
import { SITE_URL, deals, hotels } from '../../lib/travel';
import { liveHotels } from '../../lib/specials';

export const GET: APIRoute = () => {
  const urls = [
    ...liveHotels.map((lh) => `${SITE_URL}/live-hotel/${lh.giata_id}/`),
    ...hotels.map((h) => `${SITE_URL}/hotel/${h.slug}/`),
    ...deals.map((d) => `${SITE_URL}/deal/${d.slug}/`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
