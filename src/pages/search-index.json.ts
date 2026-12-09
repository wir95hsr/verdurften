import type { APIRoute } from 'astro';
import { getSearchIndexPayload } from '../lib/travel';
import { TRAVIANET_CLIENT_CONFIG } from '../utils/travianet';

export const GET: APIRoute = () => {
  const payload = {
    ...getSearchIndexPayload(),
    travianetLookup: {
      countryMap: TRAVIANET_CLIENT_CONFIG.countryMap,
      regionMap: TRAVIANET_CLIENT_CONFIG.regionMap,
    },
  };
  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
