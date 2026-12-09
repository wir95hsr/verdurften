import type { APIRoute } from 'astro';
import { SITEMAP_CHUNK_SIZE, buildUrlsetXml, chunkArray, getSitemapUrlsByType } from '../../lib/sitemaps';

export const GET: APIRoute = ({ params }) => {
  const type = params.type ?? '';
  const pageNum = Number(params.page ?? '1');
  const allUrls = getSitemapUrlsByType(type);

  if (allUrls.length === 0 || !Number.isInteger(pageNum) || pageNum < 1) {
    return new Response('Sitemap shard not found', { status: 404 });
  }

  const chunks = chunkArray(allUrls, SITEMAP_CHUNK_SIZE);
  const slice = chunks[pageNum - 1];
  if (!slice) {
    return new Response('Sitemap shard not found', { status: 404 });
  }

  return new Response(buildUrlsetXml(slice), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
};
