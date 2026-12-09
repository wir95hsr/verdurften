import type { APIRoute } from 'astro';
import {
  SITE_URL,
  getAllTargetDestinations,
  getSightsForTarget,
  sights,
} from '../../lib/travel';

export const GET: APIRoute = () => {
  const urls: string[] = [];

  for (const dest of getAllTargetDestinations()) {
    if (getSightsForTarget(dest).length === 0) continue;
    urls.push(`${SITE_URL}/sehenswuerdigkeiten/${dest.slug}/`);
  }

  for (const sight of sights) {
    urls.push(`${SITE_URL}/sehenswuerdigkeiten/${sight.citySlug}/${sight.slug}/`);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
