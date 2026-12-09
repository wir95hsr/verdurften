import type { APIRoute } from 'astro';
import {
  SITE_URL,
  getAllTargetDestinations,
  getExcursionsForTarget,
} from '../../lib/travel';

export const GET: APIRoute = () => {
  const urls: string[] = [];

  for (const dest of getAllTargetDestinations()) {
    const destExcursions = getExcursionsForTarget(dest);
    if (destExcursions.length === 0) continue;
    urls.push(`${SITE_URL}/erlebnisse/${dest.slug}/`);
    for (const exc of destExcursions) {
      urls.push(`${SITE_URL}/erlebnisse/${dest.slug}/${exc.id}/`);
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
