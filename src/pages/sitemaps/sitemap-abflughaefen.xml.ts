import type { APIRoute } from 'astro';
import {
  SEO_THEMES,
  SITE_URL,
  getAllSeoDestinations,
  getHotelsForThemeAndDestination,
} from '../../lib/travel';

export const GET: APIRoute = () => {
  const destinations = getAllSeoDestinations();
  const urls: string[] = [];

  for (const theme of SEO_THEMES) {
    for (const dest of destinations) {
      if (getHotelsForThemeAndDestination(theme.slug, dest).length >= 8) {
        urls.push(`${SITE_URL}/${theme.slug}/${dest.slug}/`);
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
