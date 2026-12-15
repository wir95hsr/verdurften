import type { APIRoute } from 'astro';
import { compareHotelOperators, saveHotelComparison } from '../../lib/operatorPrices';
import { operatorName, isKnownOperator } from '../../lib/operators';
import { getD1FromLocals } from '../../lib/d1Catalog';
import type { PriceDb } from '../../lib/priceData';

/**
 * Live-Veranstaltervergleich für ein Hotel: GET /api/veranstalter-vergleich/?giata=12345
 * Daten: specials.de-Such-API je Veranstalter gefiltert. Ergebnis wird 3 Stunden am Edge gecacht
 * und je Tag in D1 gespeichert (hotel_operator_prices) für spätere Auswertungen.
 */
const TTL_SECONDS = 3 * 3600;

function json(body: unknown, status = 200, cache = true): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cache ? `public, max-age=600, s-maxage=${TTL_SECONDS}` : 'no-store',
    },
  });
}

export const GET: APIRoute = async ({ url, locals }) => {
  const giata = String(url.searchParams.get('giata') ?? '').trim();
  if (!/^\d{1,10}$/.test(giata)) return json({ ok: false, error: 'giata fehlt' }, 400, false);

  const cacheKey = new Request(`https://www.verduften.de/api/veranstalter-vergleich/?giata=${giata}`);
  const cache = (globalThis as unknown as { caches?: { default?: Cache } }).caches?.default;
  if (cache) {
    const hit = await cache.match(cacheKey).catch(() => undefined);
    if (hit) return hit;
  }

  let data;
  try {
    data = await compareHotelOperators(giata);
  } catch {
    return json({ ok: false, error: 'Partner-API nicht erreichbar' }, 502, false);
  }
  const body = {
    ok: true,
    giata,
    hotel: data.hotel,
    window: { from: data.from, to: data.to },
    observedAt: new Date().toISOString(),
    offers: data.offers.map((o) => ({ ...o, name: operatorName(o.code), known: isKnownOperator(o.code) })),
  };
  const res = json(body);

  const db = getD1FromLocals(locals) as unknown as PriceDb | undefined;
  const ctx = (locals as { runtime?: { ctx?: { waitUntil(p: Promise<unknown>): void } } }).runtime?.ctx;
  const tasks: Promise<unknown>[] = [];
  if (db) tasks.push(saveHotelComparison(db, giata, data.offers).catch(() => undefined));
  if (cache && data.offers.length > 0) tasks.push(cache.put(cacheKey, res.clone()).catch(() => undefined));
  if (ctx) for (const t of tasks) ctx.waitUntil(t);
  else await Promise.all(tasks);
  return res;
};
