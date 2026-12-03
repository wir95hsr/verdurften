import type { APIRoute } from 'astro';
import { getSearchIndexPayload } from '../lib/travel';
import { getSpecialsClientLookup, liveHotels } from '../lib/specials';

export const GET: APIRoute = () => {
  const payload = {
    ...getSearchIndexPayload(),
    specialsLookup: getSpecialsClientLookup(),
    liveHotels: liveHotels.map((h) => ({
      giataId: h.giata_id,
      name: h.hotel_name,
      stars: h.hotel_category,
      recommendation: h.hotel_recommendation,
      regionId: h.region_id,
      regionName: h.region_name,
      countryName: h.country_name,
      cityName: h.city_name,
      priceAdult: h.price_adult,
      boardName: h.board_name,
      url: `/live-hotel/${h.giata_id}/`,
    })),
  };
  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
