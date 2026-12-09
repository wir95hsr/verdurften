import type { APIRoute } from 'astro';
import { SITE_URL, countries } from '../../lib/travel';

export const GET: APIRoute = () => {
  const urls = [
    `${SITE_URL}/`,
    `${SITE_URL}/suche/`,
    `${SITE_URL}/pauschalreisen/`,
    `${SITE_URL}/last-minute/`,
    `${SITE_URL}/hotels/`,
    `${SITE_URL}/fluege/`,
    `${SITE_URL}/kreuzfahrten/`,
    `${SITE_URL}/ferienhaeuser/`,
    `${SITE_URL}/mietwagen/`,
    `${SITE_URL}/parken-am-flughafen/`,
    `${SITE_URL}/all-inclusive/`,
    `${SITE_URL}/fruehbucher/`,
    `${SITE_URL}/familienurlaub/`,
    `${SITE_URL}/adults-only/`,
    `${SITE_URL}/deal-alarm/`,
    `${SITE_URL}/impressum/`,
    `${SITE_URL}/agb/`,
    `${SITE_URL}/datenschutz/`,
    `${SITE_URL}/widerruf/`,
    `${SITE_URL}/reisevermittlung/`,
    ...countries.map((c) => `${SITE_URL}/urlaub/${c.slug}/`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
