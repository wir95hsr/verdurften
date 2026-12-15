/**
 * Phase 2: Preisverläufe.
 *
 * Der Cron im Worker (src/worker.ts) schreibt bei jedem Lauf:
 * - price_daily:   je Ziel und Tag den günstigsten und mittleren Preis der nächsten 7 bis 45 Tage
 * - price_monthly: je Ziel und Reisemonat den günstigsten und mittleren Preis (rollierend, ein Monat pro Lauf)
 *
 * Alle Preise: Pauschalreise inkl. Flug, 7 Nächte, 2 Erwachsene, Preis pro Person,
 * Abflug ab einem deutschen Flughafen. Quelle: specials.de.
 */

export interface PriceDb {
  prepare(query: string): {
    bind(...values: unknown[]): {
      run(): Promise<unknown>;
      first<T = unknown>(): Promise<T | null>;
      all<T = unknown>(): Promise<{ results?: T[] }>;
    };
  };
  batch?(statements: unknown[]): Promise<unknown[]>;
}

export const PRICE_TABLES_SQL = [
  `CREATE TABLE IF NOT EXISTS price_daily (
    day TEXT NOT NULL,
    region_slug TEXT NOT NULL,
    country_slug TEXT NOT NULL,
    min_price INTEGER NOT NULL,
    median_price INTEGER NOT NULL,
    offer_count INTEGER NOT NULL,
    cheapest_json TEXT,
    observed_at TEXT NOT NULL,
    PRIMARY KEY (day, region_slug)
  )`,
  `CREATE INDEX IF NOT EXISTS idx_price_daily_region ON price_daily(region_slug, day)`,
  `CREATE TABLE IF NOT EXISTS price_monthly (
    travel_month TEXT NOT NULL,
    region_slug TEXT NOT NULL,
    country_slug TEXT NOT NULL,
    min_price INTEGER NOT NULL,
    median_price INTEGER NOT NULL,
    offer_count INTEGER NOT NULL,
    cheapest_json TEXT,
    observed_at TEXT NOT NULL,
    PRIMARY KEY (travel_month, region_slug)
  )`,
  `CREATE INDEX IF NOT EXISTS idx_price_monthly_region ON price_monthly(region_slug, travel_month)`,
];

export async function ensurePriceTables(db: PriceDb): Promise<void> {
  for (const sql of PRICE_TABLES_SQL) {
    await db.prepare(sql).bind().run();
  }
}

export interface CheapestOffer {
  hotel: string;
  stars: number;
  recommendation: number;
  city: string;
  board: string;
  from: string;
  to: string;
}

export interface PriceSummary {
  min: number;
  median: number;
  count: number;
  cheapest?: CheapestOffer;
}

export interface OfferLike {
  price_adult?: string | number;
  hotel_name?: string;
  hotel_category?: string | number;
  hotel_recommendation?: string | number;
  city_name?: string;
  board_name?: string;
  from?: string;
  to?: string;
}

/** Fasst Angebote zusammen. Dubletten (gleiches Hotel) zählen nur mit ihrem günstigsten Preis. */
export function summarizeOffers(offers: OfferLike[]): PriceSummary | undefined {
  const bestByHotel = new Map<string, { price: number; offer: OfferLike }>();
  for (const o of offers) {
    const price = Math.round(Number(o.price_adult) || 0);
    if (price < 50 || price > 20000) continue;
    const key = String(o.hotel_name || '').trim().toLowerCase() || `#${bestByHotel.size}`;
    const prev = bestByHotel.get(key);
    if (!prev || price < prev.price) bestByHotel.set(key, { price, offer: o });
  }
  const entries = Array.from(bestByHotel.values()).sort((a, b) => a.price - b.price);
  if (entries.length === 0) return undefined;
  const mid = Math.floor(entries.length / 2);
  const median =
    entries.length % 2 === 1
      ? entries[mid].price
      : Math.round((entries[mid - 1].price + entries[mid].price) / 2);
  const c = entries[0].offer;
  return {
    min: entries[0].price,
    median,
    count: entries.length,
    cheapest: {
      hotel: String(c.hotel_name || ''),
      stars: Math.round(Number(c.hotel_category) || 0),
      recommendation: Math.round(Number(c.hotel_recommendation) || 0),
      city: String(c.city_name || ''),
      board: String(c.board_name || ''),
      from: String(c.from || ''),
      to: String(c.to || ''),
    },
  };
}

export function dailyUpsertSql(): string {
  return `INSERT INTO price_daily (day, region_slug, country_slug, min_price, median_price, offer_count, cheapest_json, observed_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(day, region_slug) DO UPDATE SET
      country_slug = excluded.country_slug,
      min_price = excluded.min_price,
      median_price = excluded.median_price,
      offer_count = excluded.offer_count,
      cheapest_json = excluded.cheapest_json,
      observed_at = excluded.observed_at`;
}

export function monthlyUpsertSql(): string {
  return `INSERT INTO price_monthly (travel_month, region_slug, country_slug, min_price, median_price, offer_count, cheapest_json, observed_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(travel_month, region_slug) DO UPDATE SET
      country_slug = excluded.country_slug,
      min_price = excluded.min_price,
      median_price = excluded.median_price,
      offer_count = excluded.offer_count,
      cheapest_json = excluded.cheapest_json,
      observed_at = excluded.observed_at`;
}

/** Wie viele Monate ab dem aktuellen rollierend abgefragt werden (Dez. 2026 -> bis Okt. 2027) */
export const MONTHS_AHEAD = 11;

/** Monat (YYYY-MM), den dieser Cron-Lauf abfragt. Ein Lauf alle 3 Stunden -> jeder Monat etwa alle 33 Stunden. */
export function monthForRun(scheduledTime: number, now = new Date(scheduledTime)): string {
  const runIndex = Math.floor(scheduledTime / (3 * 3600 * 1000));
  const offset = runIndex % MONTHS_AHEAD;
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + offset, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

function ddmmyyyy(d: Date): string {
  return `${String(d.getUTCDate()).padStart(2, '0')}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${d.getUTCFullYear()}`;
}

/** Abfragezeitraum für einen Reisemonat: frühestens 3 Tage ab heute, Rückreise spätestens am Monatsende + 7 Tage */
export function monthWindow(month: string, now = new Date()): { from: string; to: string } | undefined {
  const [y, m] = month.split('-').map(Number);
  const first = new Date(Date.UTC(y, m - 1, 1));
  const last = new Date(Date.UTC(y, m, 0));
  const earliest = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 3));
  const start = first < earliest ? earliest : first;
  if (start > last) return undefined;
  const end = new Date(last.getTime() + 7 * 86400000);
  return { from: ddmmyyyy(start), to: ddmmyyyy(end) };
}

// ---------------------------------------------------------------------------
// Lesen (Seiten)
// ---------------------------------------------------------------------------

export interface DailyRow {
  day: string;
  region_slug: string;
  country_slug: string;
  min_price: number;
  median_price: number;
  offer_count: number;
  cheapest_json: string | null;
  observed_at: string;
}

export interface MonthlyRow {
  travel_month: string;
  region_slug: string;
  country_slug: string;
  min_price: number;
  median_price: number;
  offer_count: number;
  cheapest_json: string | null;
  observed_at: string;
}

export function parseCheapest(json: string | null | undefined): CheapestOffer | undefined {
  if (!json) return undefined;
  try {
    return JSON.parse(json) as CheapestOffer;
  } catch {
    return undefined;
  }
}

async function safeAll<T>(db: PriceDb | undefined, sql: string, ...params: unknown[]): Promise<T[]> {
  if (!db) return [];
  try {
    const res = await db.prepare(sql).bind(...params).all<T>();
    return res?.results ?? [];
  } catch {
    // Tabellen fehlen noch (erster Cron-Lauf steht aus) oder D1 nicht erreichbar
    return [];
  }
}

/** Alle Tageswerte der letzten `days` Tage, für alle Ziele */
export async function getRecentDaily(db: PriceDb | undefined, days = 60): Promise<DailyRow[]> {
  const since = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
  return safeAll<DailyRow>(db, `SELECT * FROM price_daily WHERE day >= ? ORDER BY day ASC`, since);
}

export async function getDailyForRegion(db: PriceDb | undefined, regionSlug: string, days = 120): Promise<DailyRow[]> {
  const since = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
  return safeAll<DailyRow>(
    db,
    `SELECT * FROM price_daily WHERE region_slug = ? AND day >= ? ORDER BY day ASC`,
    regionSlug,
    since,
  );
}

export async function getMonthlyForRegion(db: PriceDb | undefined, regionSlug: string): Promise<MonthlyRow[]> {
  const fromMonth = new Date().toISOString().slice(0, 7);
  return safeAll<MonthlyRow>(
    db,
    `SELECT * FROM price_monthly WHERE region_slug = ? AND travel_month >= ? ORDER BY travel_month ASC`,
    regionSlug,
    fromMonth,
  );
}

export async function getMonthlyForMonths(db: PriceDb | undefined, months: string[]): Promise<MonthlyRow[]> {
  if (months.length === 0) return [];
  const placeholders = months.map(() => '?').join(',');
  return safeAll<MonthlyRow>(
    db,
    `SELECT * FROM price_monthly WHERE travel_month IN (${placeholders}) ORDER BY min_price ASC`,
    ...months,
  );
}

export async function getAllMonthly(db: PriceDb | undefined): Promise<MonthlyRow[]> {
  const fromMonth = new Date().toISOString().slice(0, 7);
  return safeAll<MonthlyRow>(db, `SELECT * FROM price_monthly WHERE travel_month >= ? ORDER BY travel_month ASC`, fromMonth);
}

export interface RegionTrend {
  regionSlug: string;
  countrySlug: string;
  latest: DailyRow;
  /** Vergleichswert ca. 7 Tage vorher (ältester Wert, falls kürzer aufgezeichnet) */
  previous?: DailyRow;
  changePercent?: number;
  series: { day: string; price: number }[];
}

/** Gruppiert Tageswerte nach Ziel und berechnet den Trend gegenüber der Vorwoche */
export function buildTrends(rows: DailyRow[]): RegionTrend[] {
  const bySlug = new Map<string, DailyRow[]>();
  for (const r of rows) {
    const list = bySlug.get(r.region_slug) ?? [];
    list.push(r);
    bySlug.set(r.region_slug, list);
  }
  const trends: RegionTrend[] = [];
  for (const [slug, list] of bySlug) {
    list.sort((a, b) => a.day.localeCompare(b.day));
    const latest = list[list.length - 1];
    const weekAgo = new Date(Date.parse(`${latest.day}T00:00:00Z`) - 7 * 86400000).toISOString().slice(0, 10);
    const candidates = list.filter((r) => r.day <= weekAgo);
    const previous = candidates.length > 0 ? candidates[candidates.length - 1] : list.length > 1 ? list[0] : undefined;
    const changePercent =
      previous && previous.min_price > 0
        ? Math.round(((latest.min_price - previous.min_price) / previous.min_price) * 100)
        : undefined;
    trends.push({
      regionSlug: slug,
      countrySlug: latest.country_slug,
      latest,
      previous,
      changePercent,
      series: list.map((r) => ({ day: r.day, price: r.min_price })),
    });
  }
  return trends.sort((a, b) => a.latest.min_price - b.latest.min_price);
}

/** "15.12.2026, 09:15 Uhr" in deutscher Zeit */
export function formatObservedAt(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const fmt = new Intl.DateTimeFormat('de-DE', {
    timeZone: 'Europe/Berlin',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${fmt.format(d).replace(',', ',')} Uhr`;
}

/** Erster Tag der Aufzeichnung (für Hinweise "seit ...") */
export const PRICE_TRACKING_SINCE = '2026-12-15';
