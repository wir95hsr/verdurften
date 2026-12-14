import {
  GERMAN_AIRPORTS,
  SEO_THEMES,
  SITE_URL,
  cities,
  countries,
  deals,
  getAllSeoDestinations,
  getAllTargetDestinations,
  getExcursionsForTarget,
  getSightsForTarget,
  hotels,
  regions,
  sights,
} from './travel';

export const SITEMAP_CHUNK_SIZE = 25000;
export const CATALOG_LASTMOD = '2026-12-10';

export function chunkArray<T>(items: T[], size = SITEMAP_CHUNK_SIZE): T[][] {
  if (items.length === 0) return [[]];
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

export function buildUrlsetXml(urls: string[], lastmod = CATALOG_LASTMOD): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}
</urlset>`;
}

export function getSitemapUrlsByType(type: string): string[] {
  switch (type) {
    case 'laender':
      return countries.map((c) => `${SITE_URL}/urlaub/${c.slug}/`);
    case 'regionen':
      return regions.map((r) => `${SITE_URL}/urlaub/${r.countrySlug}/${r.slug}/`);
    case 'orte':
      return cities.map((ci) => `${SITE_URL}/urlaub/${ci.countrySlug}/${ci.regionSlug}/${ci.slug}/`);
    case 'hotels':
      return hotels.map((h) => `${SITE_URL}/hotel/${h.slug}/`);
    case 'ausfluege':
      return getAllSeoDestinations().map((d) => `${SITE_URL}/ausfluege/${d.slug}/`);
    case 'erlebnisse': {
      const urls: string[] = [];
      for (const dest of getAllTargetDestinations()) {
        const list = getExcursionsForTarget(dest);
        if (list.length === 0) continue;
        urls.push(`${SITE_URL}/erlebnisse/${dest.slug}/`);
        for (const exc of list) {
          urls.push(`${SITE_URL}/erlebnisse/${dest.slug}/${exc.id}/`);
        }
      }
      return urls;
    }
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
      for (const a of GERMAN_AIRPORTS) {
        for (const d of dests) {
          urls.push(`${SITE_URL}/ab-${a.slug}/${d.slug}/`);
        }
      }
      for (const t of SEO_THEMES) {
        for (const d of dests) {
          urls.push(`${SITE_URL}/${t.slug}/${d.slug}/`);
        }
      }
      return urls;
    }
    default:
      return [];
  }
}
