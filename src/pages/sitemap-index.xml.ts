import type { APIRoute } from 'astro';
import { SITEMAP_CHUNK_SIZE, getSitemapUrlsByType } from '../lib/sitemaps';
import { SITE_URL } from '../lib/travel';

const SITEMAP_TYPES = [
  'laender',
  'regionen',
  'orte',
  'ausfluege',
  'erlebnisse',
  'sehenswuerdigkeiten',
  'hotels',
  'abflughaefen',
] as const;

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];
  const sitemaps: string[] = [
    `${SITE_URL}/sitemaps/sitemap-tools.xml`,
    `${SITE_URL}/sitemaps/sitemap-bestenlisten.xml`,
  ];

  for (const type of SITEMAP_TYPES) {
    const count = getSitemapUrlsByType(type).length;
    if (count <= SITEMAP_CHUNK_SIZE) {
      sitemaps.push(`${SITE_URL}/sitemaps/sitemap-${type}.xml`);
    } else {
      const totalPages = Math.ceil(count / SITEMAP_CHUNK_SIZE);
      for (let page = 1; page <= totalPages; page++) {
        sitemaps.push(`${SITE_URL}/sitemaps/${type}-${page}.xml`);
      }
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps
  .map(
    (loc) => `  <sitemap>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>`
  )
  .join('\n')}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
};
