import type { APIRoute } from 'astro';
import { buildUrlsetXml } from '../../lib/sitemaps';
import { SITE_URL, countries, getAllSeoDestinations } from '../../lib/travel';
import { MONTHS_META } from '../../lib/travelTools';

export const GET: APIRoute = () => {
  const urls: string[] = [
    `${SITE_URL}/alle-reiseziele/`,
    `${SITE_URL}/urlaub-unter-300-euro/`,
    `${SITE_URL}/urlaub-unter-400-euro/`,
    `${SITE_URL}/urlaub-unter-500-euro/`,
    `${SITE_URL}/urlaub-unter-750-euro/`,
    ...getAllSeoDestinations().map((d) => `${SITE_URL}/beste-hotels/${d.slug}/`),
  ];

  for (const c of countries) {
    for (const m of MONTHS_META) {
      urls.push(`${SITE_URL}/reisezeit/${c.slug}/${m.slug}/`);
    }
  }

  return new Response(buildUrlsetXml(urls), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
};
