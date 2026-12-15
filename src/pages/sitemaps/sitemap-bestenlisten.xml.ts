import type { APIRoute } from 'astro';
import { buildUrlsetXml } from '../../lib/sitemaps';
import { SITE_URL, getAllSeoDestinations } from '../../lib/travel';

export const GET: APIRoute = () => {
  const urls: string[] = [
    `${SITE_URL}/alle-reiseziele/`,
    `${SITE_URL}/urlaub-unter-300-euro/`,
    `${SITE_URL}/urlaub-unter-400-euro/`,
    `${SITE_URL}/urlaub-unter-500-euro/`,
    `${SITE_URL}/urlaub-unter-750-euro/`,
    ...getAllSeoDestinations().map((d) => `${SITE_URL}/beste-hotels/${d.slug}/`),
  ];

  // Phase 1: /reisezeit/<land>/<monat>/ ist ohne geprüfte Klimaquelle noindex und nicht mehr in der Sitemap.

  return new Response(buildUrlsetXml(urls), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
};
