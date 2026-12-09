import type { APIRoute } from 'astro';
import {
  GERMAN_AIRPORTS,
  SITE_URL,
  getAllSeoDestinations,
  getHotelsForAirportAndDestination,
} from '../../lib/travel';

export const GET: APIRoute = () => {
  const destinations = getAllSeoDestinations();
  const urls: string[] = [];

  for (const airport of GERMAN_AIRPORTS) {
    for (const dest of destinations) {
      if (getHotelsForAirportAndDestination(airport, dest).length > 0) {
        urls.push(`${SITE_URL}/ab-${airport.slug}/${dest.slug}/`);
      }
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
