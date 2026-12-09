import type { APIRoute } from 'astro';
import { buildUrlsetXml } from '../../lib/sitemaps';
import { SITE_URL } from '../../lib/travel';
import { CURATED_COMPARISONS, MONTHS_META } from '../../lib/travelTools';

export const GET: APIRoute = () => {
  const urls = [
    `${SITE_URL}/reise-tools/`,
    `${SITE_URL}/widget/`,
    `${SITE_URL}/brueckentage/`,
    `${SITE_URL}/wo-ist-es-warm/`,
    ...MONTHS_META.map((m) => `${SITE_URL}/wo-ist-es-warm/${m.slug}/`),
    `${SITE_URL}/vergleich/`,
    ...CURATED_COMPARISONS.map((d) => `${SITE_URL}/vergleich/${d.slug}/`),
    `${SITE_URL}/reisekosten-rechner/`,
    `${SITE_URL}/all-inclusive-rechner/`,
    `${SITE_URL}/einreise-check/`,
    `${SITE_URL}/packliste/`,
    `${SITE_URL}/schulferien-rechner/`,
    `${SITE_URL}/flugzeit-finder/`,
    `${SITE_URL}/handgepaeck-check/`,
    `${SITE_URL}/flugverspaetung-rechner/`,
    `${SITE_URL}/parken-vs-bahn/`,
    `${SITE_URL}/airline-sitzabstand/`,
    `${SITE_URL}/jetlag-rechner/`,
    `${SITE_URL}/trinkgeld-rechner/`,
    `${SITE_URL}/waehrungs-spickzettel/`,
    `${SITE_URL}/touristensteuer-rechner/`,
    `${SITE_URL}/fruehbucher-vs-lastminute/`,
    `${SITE_URL}/reisekasse-aufteilen/`,
    `${SITE_URL}/sonnenschutz-rechner/`,
    `${SITE_URL}/wassertemperatur/`,
    `${SITE_URL}/muecken-check/`,
    `${SITE_URL}/schneesicherheit/`,
    `${SITE_URL}/badewetter-check/`,
    `${SITE_URL}/reisepass-check/`,
    `${SITE_URL}/urlaubs-countdown/`,
    `${SITE_URL}/mietwagen-check/`,
    `${SITE_URL}/roaming-check/`,
    `${SITE_URL}/hotelsterne-vergleich/`,
  ];

  return new Response(buildUrlsetXml(urls), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
};
