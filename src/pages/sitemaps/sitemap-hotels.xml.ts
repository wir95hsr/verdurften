import type { APIRoute } from 'astro';
import { SITE_URL, hotels } from '../../lib/travel';
import { isQualityHotel } from '../../lib/dealFilter';

export const GET: APIRoute = () => {
  const urls = hotels.filter(isQualityHotel).map((h) => `${SITE_URL}/hotel/${h.slug}/`);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
