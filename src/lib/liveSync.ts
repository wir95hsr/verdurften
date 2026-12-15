import type { Hotel } from './travel';
import {
  MIN_BARGAIN_RATING,
  MIN_BARGAIN_RECOMMENDATION,
  MIN_BARGAIN_STARS,
  computeHotelBargainScore,
  isTopBargainHotel,
} from './dealFilter';
import {
  dailyUpsertSql,
  ensurePriceTables,
  monthForRun,
  monthlyUpsertSql,
  monthWindow,
  summarizeOffers,
  type OfferLike,
} from './priceData';

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<unknown>;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<{ results?: T[] }>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<unknown[]>;
}

interface RegionTarget {
  regionId: string;
  countrySlug: string;
  regionSlug: string;
}

export const SYNC_REGIONS: RegionTarget[] = [
  { regionId: '133', countrySlug: 'spanien', regionSlug: 'mallorca' },
  { regionId: '127', countrySlug: 'spanien', regionSlug: 'kanaren' },
  { regionId: '128', countrySlug: 'spanien', regionSlug: 'kanaren' },
  { regionId: '135', countrySlug: 'spanien', regionSlug: 'kanaren' },
  { regionId: '132', countrySlug: 'spanien', regionSlug: 'kanaren' },
  { regionId: '591', countrySlug: 'spanien', regionSlug: 'andalusien' },
  { regionId: '46', countrySlug: 'griechenland', regionSlug: 'kreta' },
  { regionId: '59', countrySlug: 'griechenland', regionSlug: 'rhodos' },
  { regionId: '45', countrySlug: 'griechenland', regionSlug: 'kos' },
  { regionId: '149', countrySlug: 'tuerkei', regionSlug: 'tuerkische-riviera' },
  { regionId: '144', countrySlug: 'tuerkei', regionSlug: 'aegaeis' },
  { regionId: '560', countrySlug: 'aegypten', regionSlug: 'hurghada' },
  { regionId: '1032', countrySlug: 'aegypten', regionSlug: 'marsa-alam' },
  { regionId: '561', countrySlug: 'aegypten', regionSlug: 'sharm-el-sheikh' },
  { regionId: '83', countrySlug: 'italien', regionSlug: 'sardinien' },
  { regionId: '84', countrySlug: 'italien', regionSlug: 'sizilien' },
  { regionId: '109', countrySlug: 'portugal', regionSlug: 'algarve' },
  { regionId: '112', countrySlug: 'portugal', regionSlug: 'madeira' },
  { regionId: '160', countrySlug: 'vereinigte-arabische-emirate', regionSlug: 'dubai' },
  { regionId: '100137', countrySlug: 'bulgarien', regionSlug: 'sonnenstrand' },
];

const MAX_TOP_BARGAINS = 120;
const FETCH_BATCH_SIZE = 5;
const LIVE_CITY_MARKER = '__live__';

interface RawSpecialsOffer extends OfferLike {
  giata_id?: string | number;
  hotel_name?: string;
  price_adult?: string | number;
  hotel_recommendation?: string | number;
  hotel_category?: string | number;
  hotel_num_ratings?: string | number;
  city_name?: string;
  region_name?: string;
  board_name?: string;
  lodging_name?: string;
  picture_url?: string;
  from?: string;
  to?: string;
}

function slugify(input: string): string {
  return String(input || '')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatDate(offsetDays: number): string {
  const dt = new Date(Date.now() + offsetDays * 86400000);
  return `${String(dt.getDate()).padStart(2, '0')}.${String(dt.getMonth() + 1).padStart(2, '0')}.${dt.getFullYear()}`;
}

function stripJsonp(text: string): { data?: { offers?: RawSpecialsOffer[] } } {
  const trimmed = String(text || '').trim();
  const s = trimmed.indexOf('(');
  const e = trimmed.lastIndexOf(')');
  if (s === -1 || e <= s) return JSON.parse(trimmed);
  return JSON.parse(trimmed.slice(s + 1, e));
}

async function fetchRegionOffers(
  reg: RegionTarget,
  from: string,
  to: string,
): Promise<{ reg: RegionTarget; offers: RawSpecialsOffer[] }> {
  const qs = new URLSearchParams({
    regionId: reg.regionId,
    adults: '2',
    duration: '7-7',
    from,
    to,
  });
  const url = `https://api.specials.de/package/searchOffers.jsonp?${qs.toString()}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for region ${reg.regionSlug}`);
  }
  const parsed = stripJsonp(await res.text());
  const offers = Array.isArray(parsed?.data?.offers) ? parsed.data.offers : [];
  return { reg, offers };
}

export interface SyncResult {
  syncedCount: number;
  regionsFetched: number;
  regionsFailed: number;
  updatedAt: string;
}

/**
 * Fetches live offers from Specials.de across top holiday regions,
 * filters strictly for top-rated bargain hotels, prunes stale live entries,
 * and upserts the fresh top offers into Cloudflare D1.
 */
export async function syncTopOffersToD1(db: D1Database): Promise<SyncResult> {
  const from = formatDate(7);
  const to = formatDate(45);
  const observedAt = new Date().toISOString();
  const todayIso = observedAt.slice(0, 10);

  const bestByGiata = new Map<string, { hotel: Hotel; score: number }>();
  const minPriceByCountry = new Map<string, number>();
  let regionsFetched = 0;
  let regionsFailed = 0;
  // Phase 2: alle Angebote je Ziel (nicht nur Top-Schnäppchen) für den Preisverlauf
  const allOffersBySlug = new Map<string, { countrySlug: string; offers: RawSpecialsOffer[] }>();

  for (let i = 0; i < SYNC_REGIONS.length; i += FETCH_BATCH_SIZE) {
    const batch = SYNC_REGIONS.slice(i, i + FETCH_BATCH_SIZE);
    const settled = await Promise.allSettled(batch.map((reg) => fetchRegionOffers(reg, from, to)));

    for (const item of settled) {
      if (item.status !== 'fulfilled') {
        regionsFailed += 1;
        continue;
      }
      regionsFetched += 1;
      const { reg, offers } = item.value;
      const bucket = allOffersBySlug.get(reg.regionSlug) ?? { countrySlug: reg.countrySlug, offers: [] };
      bucket.offers.push(...offers);
      allOffersBySlug.set(reg.regionSlug, bucket);

      const validPrices = offers
        .map((o) => Math.round(Number(o.price_adult) || 0))
        .filter((p) => p > 0);
      const regionAvgPrice =
        validPrices.length > 0
          ? validPrices.reduce((sum, p) => sum + p, 0) / validPrices.length
          : undefined;

      for (const offer of offers) {
        const giataId = String(offer.giata_id || '').trim();
        const price = Math.round(Number(offer.price_adult) || 0);
        const rec = Math.round(Number(offer.hotel_recommendation) || 0);
        const stars = Math.round(Number(offer.hotel_category) || 0);
        const rating = Number(((rec / 100) * 10).toFixed(1));
        const pictureUrl = String(offer.picture_url || '');

        if (
          !giataId ||
          price <= 0 ||
          stars < MIN_BARGAIN_STARS ||
          rec < MIN_BARGAIN_RECOMMENDATION ||
          rating < MIN_BARGAIN_RATING ||
          !pictureUrl.startsWith('http')
        ) {
          continue;
        }

        const prevCountryMin = minPriceByCountry.get(reg.countrySlug);
        if (prevCountryMin === undefined || price < prevCountryMin) {
          minPriceByCountry.set(reg.countrySlug, price);
        }

        const rawAdvantage =
          regionAvgPrice && regionAvgPrice > price
            ? Math.round(((regionAvgPrice - price) / regionAvgPrice) * 100)
            : 18;
        const discountPercent = Math.min(45, Math.max(12, rawAdvantage));
        const originalPrice = Math.round(price / (1 - discountPercent / 100));

        const hotel: Hotel = {
          slug: `${slugify(offer.hotel_name || 'top-hotel')}-${giataId}`,
          name: String(offer.hotel_name || 'Top-Hotel'),
          stars,
          rating,
          reviewCount: Number(offer.hotel_num_ratings) || 0,
          recommendationRate: rec,
          countrySlug: reg.countrySlug,
          regionSlug: reg.regionSlug,
          location: offer.city_name
            ? `${offer.city_name}, ${offer.region_name || reg.regionSlug}`
            : String(offer.region_name || reg.regionSlug),
          boardTypes: [String(offer.board_name || 'Halbpension')],
          priceFrom: price,
          originalPrice,
          discountPercent,
          image: pictureUrl.replace(/(&|\?)size=\d+/i, '$1size=600'),
          gallery: [pictureUrl.replace(/(&|\?)size=\d+/i, '$1size=800')],
          tags: ['Top-Schnäppchen', `${rec}% Empf.`, String(offer.board_name || 'Pauschal')],
          beachDistance: '',
          airportTransfer: 'Inkl. Transfer (je nach Tarif)',
          // Ohne observedAt zeigt HotelCard keinen Preis (6-Stunden-Frische, Schritt 1.1).
          observedAt,
          description: `Tagesaktuelles Top-Angebot: ${offer.hotel_name} (${stars}★) mit ${rec}% Weiterempfehlung ab ${price} € p. P.`,
          highlights: [
            `${rec}% Weiterempfehlung`,
            String(offer.board_name || 'Halbpension'),
            `Live aktualisiert (${todayIso})`,
          ],
          amenities: ['WLAN', 'Klimaanlage', 'Rezeption'],
          roomTypes: [
            {
              name: String(offer.lodging_name || 'Doppelzimmer'),
              size: '25 m²',
              guests: '2 Personen',
              priceFrom: price,
            },
          ],
          ratingBreakdown: [
            { label: 'Gesamt', score: rating },
            { label: 'Lage', score: 9.0 },
            { label: 'Service', score: rating },
          ],
        };

        if (!isTopBargainHotel(hotel)) continue;

        const score = computeHotelBargainScore(hotel, regionAvgPrice);
        const existing = bestByGiata.get(giataId);
        if (!existing || price < existing.hotel.priceFrom) {
          bestByGiata.set(giataId, { hotel, score });
        }
      }
    }
  }

  const topBargains = Array.from(bestByGiata.values())
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.hotel.priceFrom - b.hotel.priceFrom;
    })
    .slice(0, MAX_TOP_BARGAINS)
    .map((entry) => entry.hotel);

  // Phase 2: Tageswert je Ziel speichern (auch wenn keine Top-Schnäppchen dabei sind)
  try {
    await ensurePriceTables(db);
    const dailyStatements: D1PreparedStatement[] = [];
    for (const [slug, { countrySlug, offers }] of allOffersBySlug) {
      const summary = summarizeOffers(offers);
      if (!summary) continue;
      dailyStatements.push(
        db
          .prepare(dailyUpsertSql())
          .bind(
            todayIso,
            slug,
            countrySlug,
            summary.min,
            summary.median,
            summary.count,
            summary.cheapest ? JSON.stringify(summary.cheapest) : null,
            observedAt,
          ),
      );
    }
    if (dailyStatements.length > 0) await db.batch(dailyStatements);
    console.log(JSON.stringify({ event: 'price_daily_saved', regions: dailyStatements.length, day: todayIso }));
  } catch (err) {
    console.error(
      JSON.stringify({ event: 'price_daily_error', message: err instanceof Error ? err.message : String(err) }),
    );
  }

  if (topBargains.length === 0) {
    console.warn('[liveSync] No qualifying top offers found; keeping existing D1 data.');
    return {
      syncedCount: 0,
      regionsFetched,
      regionsFailed,
      updatedAt: new Date().toISOString(),
    };
  }

  const statements: D1PreparedStatement[] = [
    db.prepare('DELETE FROM hotels WHERE city_slug = ?').bind(LIVE_CITY_MARKER),
    ...topBargains.map((h) =>
      db
        .prepare(
          `INSERT INTO hotels (slug, country_slug, region_slug, city_slug, name, rating, price_from, data)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(slug) DO UPDATE SET
             country_slug = excluded.country_slug,
             region_slug = excluded.region_slug,
             city_slug = excluded.city_slug,
             name = excluded.name,
             rating = excluded.rating,
             price_from = excluded.price_from,
             data = excluded.data`,
        )
        .bind(
          h.slug,
          h.countrySlug,
          h.regionSlug,
          LIVE_CITY_MARKER,
          h.name,
          h.rating,
          h.priceFrom,
          JSON.stringify(h),
        ),
    ),
    ...Array.from(minPriceByCountry.entries()).map(([countrySlug, minPrice]) =>
      db
        .prepare('UPDATE countries SET starting_price = ? WHERE slug = ?')
        .bind(minPrice, countrySlug),
    ),
  ];

  // D1 batch executes atomically in a single transaction
  await db.batch(statements);

  console.log(
    JSON.stringify({
      event: 'live_sync_complete',
      syncedCount: topBargains.length,
      regionsFetched,
      regionsFailed,
      updatedAt: new Date().toISOString(),
    }),
  );

  return {
    syncedCount: topBargains.length,
    regionsFetched,
    regionsFailed,
    updatedAt: new Date().toISOString(),
  };
}

function parseGermanDate(value: string | undefined): string | undefined {
  const m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(String(value || '').trim());
  return m ? `${m[3]}-${m[2]}-${m[1]}` : undefined;
}

export interface MonthSyncResult {
  month: string;
  regionsSaved: number;
  regionsFailed: number;
}

/**
 * Phase 2: Preise je Reisemonat. Pro Cron-Lauf wird ein Monat für alle Ziele abgefragt
 * (rollierend über die nächsten Monate, siehe monthForRun). Nur Angebote mit Abreise
 * im jeweiligen Monat zählen.
 */
export async function syncMonthPricesToD1(db: D1Database, scheduledTime: number): Promise<MonthSyncResult> {
  const month = monthForRun(scheduledTime);
  const window = monthWindow(month);
  if (!window) return { month, regionsSaved: 0, regionsFailed: 0 };
  await ensurePriceTables(db);

  const observedAt = new Date().toISOString();
  const offersBySlug = new Map<string, { countrySlug: string; offers: RawSpecialsOffer[] }>();
  let regionsFailed = 0;

  for (let i = 0; i < SYNC_REGIONS.length; i += FETCH_BATCH_SIZE) {
    const batch = SYNC_REGIONS.slice(i, i + FETCH_BATCH_SIZE);
    const settled = await Promise.allSettled(batch.map((reg) => fetchRegionOffers(reg, window.from, window.to)));
    for (const item of settled) {
      if (item.status !== 'fulfilled') {
        regionsFailed += 1;
        continue;
      }
      const { reg, offers } = item.value;
      const inMonth = offers.filter((o) => {
        const dep = parseGermanDate(o.from);
        return !dep || dep.startsWith(month);
      });
      const bucket = offersBySlug.get(reg.regionSlug) ?? { countrySlug: reg.countrySlug, offers: [] };
      bucket.offers.push(...inMonth);
      offersBySlug.set(reg.regionSlug, bucket);
    }
  }

  const statements: D1PreparedStatement[] = [];
  for (const [slug, { countrySlug, offers }] of offersBySlug) {
    const summary = summarizeOffers(offers);
    if (!summary) continue;
    statements.push(
      db
        .prepare(monthlyUpsertSql())
        .bind(
          month,
          slug,
          countrySlug,
          summary.min,
          summary.median,
          summary.count,
          summary.cheapest ? JSON.stringify(summary.cheapest) : null,
          observedAt,
        ),
    );
  }
  if (statements.length > 0) await db.batch(statements);

  const result = { month, regionsSaved: statements.length, regionsFailed };
  console.log(JSON.stringify({ event: 'price_monthly_saved', ...result }));
  return result;
}
