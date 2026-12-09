import type { APIRoute } from 'astro';
import { SITE_URL } from '../lib/travel';

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];
  const sitemaps = [
    `${SITE_URL}/sitemaps/sitemap-laender.xml`,
    `${SITE_URL}/sitemaps/sitemap-regionen.xml`,
    `${SITE_URL}/sitemaps/sitemap-orte.xml`,
    `${SITE_URL}/sitemaps/sitemap-ausfluege.xml`,
    `${SITE_URL}/sitemaps/sitemap-erlebnisse.xml`,
    `${SITE_URL}/sitemaps/sitemap-sehenswuerdigkeiten.xml`,
    `${SITE_URL}/sitemaps/sitemap-hotels.xml`,
    `${SITE_URL}/sitemaps/sitemap-abflughaefen.xml`,
  ];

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
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
