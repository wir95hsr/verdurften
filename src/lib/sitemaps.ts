import {
  GERMAN_AIRPORTS,
  SEO_THEMES,
  SITE_URL,
  cities,
  countries,
  getAllSeoDestinations,
  getAllTargetDestinations,
  getHotelsForThemeAndDestination,
  getSightsForTarget,
  hotels,
  regions,
  sights,
} from './travel';
import { isQualityHotel } from './dealFilter';

export const SITEMAP_CHUNK_SIZE = 25000;

const STATIC_HUB_PATHS = [
  '/',
  '/suche/',
  '/pauschalreisen/',
  '/last-minute/',
  '/hotels/',
  '/fluege/',
  '/kreuzfahrten/',
  '/ferienhaeuser/',
  '/mietwagen/',
  '/parken-am-flughafen/',
  '/all-inclusive/',
  '/fruehbucher/',
  '/familienurlaub/',
  '/adults-only/',
  '/deal-alarm/',
  '/so-sortieren-wir/',
];

/** Einheitliche XML-Antwort für alle Sub-Sitemaps. */
export function sitemapResponse(urls: string[]): Response {
  return new Response(buildUrlsetXml(urls), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}

export function chunkArray<T>(items: T[], size = SITEMAP_CHUNK_SIZE): T[][] {
  if (items.length === 0) return [[]];
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

export function buildUrlsetXml(urls: string[]): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>`;
}

export function getSitemapUrlsByType(type: string): string[] {
  switch (type) {
    case 'laender':
      // Rechtstexte (Impressum, AGB, Datenschutz ...) sind noindex und gehören nicht in die Sitemap.
      return [
        ...STATIC_HUB_PATHS.map((path) => `${SITE_URL}${path}`),
        ...countries.map((c) => `${SITE_URL}/urlaub/${c.slug}/`),
      ];
    case 'regionen':
      return regions.map((r) => `${SITE_URL}/urlaub/${r.countrySlug}/${r.slug}/`);
    case 'orte':
      return cities.map((ci) => `${SITE_URL}/urlaub/${ci.countrySlug}/${ci.regionSlug}/${ci.slug}/`);
    case 'hotels':
      return hotels.filter(isQualityHotel).map((h) => `${SITE_URL}/hotel/${h.slug}/`);
    case 'ausfluege':
      return getAllSeoDestinations().map((d) => `${SITE_URL}/ausfluege/${d.slug}/`);
    case 'erlebnisse':
      // Phase 1: Erlebnis-Seiten sind noindex (dünner Vorlagen-Text) und bleiben aus der Sitemap.
      return [];
    case 'sehenswuerdigkeiten': {
      const urls: string[] = [];
      for (const dest of getAllTargetDestinations()) {
        if (getSightsForTarget(dest).length === 0) continue;
        urls.push(`${SITE_URL}/sehenswuerdigkeiten/${dest.slug}/`);
      }
      for (const sight of sights) {
        urls.push(`${SITE_URL}/sehenswuerdigkeiten/${sight.citySlug}/${sight.slug}/`);
      }
      return urls;
    }
    case 'abflughaefen': {
      const dests = getAllSeoDestinations();
      const urls: string[] = [];
      for (const t of SEO_THEMES) {
        for (const d of dests) {
          if (getHotelsForThemeAndDestination(t.slug, d).length >= 8) {
            urls.push(`${SITE_URL}/${t.slug}/${d.slug}/`);
          }
        }
      }
      return urls;
    }
    default:
      return [];
  }
}
