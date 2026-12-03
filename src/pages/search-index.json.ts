import type { APIRoute } from 'astro';
import { getSearchIndexPayload } from '../lib/travel';

export const GET: APIRoute = () => {
  const payload = getSearchIndexPayload();
  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
