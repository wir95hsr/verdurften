import type { APIRoute } from 'astro';
import { buildUrlsetXml } from '../../lib/sitemaps';
import { SITE_URL } from '../../lib/travel';
import { CURATED_COMPARISONS } from '../../lib/travelTools';
import { TRACKED_DESTINATIONS } from '../../lib/priceView';
import { CLIMATE, MONTH_SLUGS } from '../../lib/climate';
import { FEDERAL_STATES, getAllTripHolidayPages } from '../../lib/schoolHolidays';

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    // Phase 2: Preis-Radar und Ferien-Seiten
    `${SITE_URL}/preise/`,
    `${SITE_URL}/preise/ferienaufschlag/`,
    `${SITE_URL}/preise/veranstalter/`,
    ...TRACKED_DESTINATIONS.map((d) => `${SITE_URL}${d.priceUrl}`),
    // Phase 3: Reisezeit je Ziel und Monat (nur Ziele mit Klimadaten aus geprüfter Quelle)
    ...TRACKED_DESTINATIONS.filter((d) => CLIMATE[d.slug]).flatMap((d) => [
      `${SITE_URL}/reisezeit/${d.slug}/`,
      ...MONTH_SLUGS.map((m) => `${SITE_URL}/reisezeit/${d.slug}/${m}/`),
    ]),
    `${SITE_URL}/ferien/`,
    ...FEDERAL_STATES.map((s) => `${SITE_URL}/ferien/${s.slug}/`),
    ...getAllTripHolidayPages()
      .filter((h) => h.end >= today)
      .map((h) => `${SITE_URL}${h.url}`),
    `${SITE_URL}/reise-tools/`,
    `${SITE_URL}/widget/`,
    `${SITE_URL}/brueckentage/`,
    // /wo-ist-es-warm/ ist noindex (Klimadaten ohne geprüfte Quelle) und deshalb nicht in der Sitemap.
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
