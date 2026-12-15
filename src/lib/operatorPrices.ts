/**
 * Veranstalter-Vergleich (Metasuche über erlaubte Partnerdaten).
 *
 * specials.de liefert Pauschalreisen von rund 30 Reiseveranstaltern aus dem Traffics-Datenpool.
 * Die Such-API lässt sich je Veranstalter filtern (Parameter `touroperator`). Damit vergleichen wir,
 * ohne fremde Portale zu scrapen:
 *  - je Ziel: günstigster und mittlerer Preis je Veranstalter (operator_daily)
 *  - je Ziel: wie stark der Preis für dasselbe Hotel (gleiche Verpflegung) zwischen Veranstaltern schwankt (operator_spread_daily)
 *  - je Hotel: live alle Veranstalter nebeneinander (hotel_operator_prices, beim Aufruf der Hotelseite)
 *
 * Alle Preise: Pauschalreise inkl. Flug, 7 Nächte, 2 Erwachsene, Preis pro Person, Abreise in 7 bis 45 Tagen.
 */
import { SYNC_REGIONS } from './liveSync';
import type { PriceDb } from './priceData';
import { normalizeOperatorCode } from './operators';

export const OPERATOR_TABLES_SQL = [
  `CREATE TABLE IF NOT EXISTS operator_daily (
    day TEXT NOT NULL,
    region_id TEXT NOT NULL,
    region_slug TEXT NOT NULL,
    operator_code TEXT NOT NULL,
    min_price INTEGER NOT NULL,
    median_price INTEGER NOT NULL,
    hotel_count INTEGER NOT NULL,
    wins INTEGER NOT NULL DEFAULT 0,
    compared INTEGER NOT NULL DEFAULT 0,
    cheapest_json TEXT,
    observed_at TEXT NOT NULL,
    PRIMARY KEY (day, region_id, operator_code)
  )`,
  `CREATE INDEX IF NOT EXISTS idx_operator_daily_region ON operator_daily(region_slug, day)`,
  `CREATE TABLE IF NOT EXISTS operator_spread_daily (
    day TEXT NOT NULL,
    region_id TEXT NOT NULL,
    region_slug TEXT NOT NULL,
    hotels_compared INTEGER NOT NULL,
    avg_spread_pct REAL NOT NULL,
    avg_spread_eur INTEGER NOT NULL,
    best_json TEXT,
    observed_at TEXT NOT NULL,
    PRIMARY KEY (day, region_id)
  )`,
  `CREATE INDEX IF NOT EXISTS idx_operator_spread_region ON operator_spread_daily(region_slug, day)`,
  `CREATE TABLE IF NOT EXISTS hotel_operator_prices (
    day TEXT NOT NULL,
    giata_id TEXT NOT NULL,
    operator_code TEXT NOT NULL,
    price INTEGER NOT NULL,
    board TEXT,
    travel_from TEXT,
    travel_to TEXT,
    observed_at TEXT NOT NULL,
    PRIMARY KEY (day, giata_id, operator_code)
  )`,
];

export async function ensureOperatorTables(db: PriceDb): Promise<void> {
  for (const sql of OPERATOR_TABLES_SQL) {
    await db.prepare(sql).bind().run();
  }
}

export interface ApiOffer {
  giata_id?: string | number;
  hotel_name?: string;
  hotel_category?: string | number;
  hotel_recommendation?: string | number;
  city_name?: string;
  board_name?: string;
  board_code?: string;
  lodging_name?: string;
  touroperator_code?: string;
  available_touroperator?: string[];
  price_adult?: string | number;
  from?: string;
  to?: string;
}

const API = 'https://api.specials.de/package/searchOffers.jsonp';

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

export function specialsDate(offsetDays: number, now = Date.now()): string {
  const dt = new Date(now + offsetDays * 86400000);
  return `${pad(dt.getUTCDate())}.${pad(dt.getUTCMonth() + 1)}.${dt.getUTCFullYear()}`;
}

function parseJsonp(text: string): { data?: { offers?: ApiOffer[] } } {
  const t = String(text || '').trim();
  const s = t.indexOf('(');
  const e = t.lastIndexOf(')');
  return JSON.parse(s === -1 || e <= s ? t : t.slice(s + 1, e));
}

export async function searchOffers(params: Record<string, string>, timeoutMs = 6000): Promise<ApiOffer[]> {
  const qs = new URLSearchParams({ adults: '2', duration: '7-7', ...params });
  const res = await fetch(`${API}?${qs.toString()}`, { signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const parsed = parseJsonp(await res.text());
  return Array.isArray(parsed?.data?.offers) ? parsed.data.offers : [];
}

export function priceOf(o: ApiOffer): number {
  const p = Math.round(Number(o.price_adult) || 0);
  return p >= 50 && p <= 20000 ? p : 0;
}

function median(sorted: number[]): number {
  if (sorted.length === 0) return 0;
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

// ---------------------------------------------------------------- Auswertung (rein, testbar)

export interface OperatorSummary {
  code: string;
  min: number;
  median: number;
  hotels: number;
  wins: number;
  compared: number;
  cheapest?: { hotel: string; stars: number; board: string; from: string; to: string };
}

export interface SpreadSummary {
  hotelsCompared: number;
  avgSpreadPct: number;
  avgSpreadEur: number;
  best?: {
    hotel: string;
    board: string;
    cheapCode: string;
    cheapPrice: number;
    dearCode: string;
    dearPrice: number;
  };
}

/**
 * Wertet die Angebote mehrerer Veranstalter für ein Ziel aus.
 * Vergleichbar ist ein Hotel nur bei gleicher Verpflegung (Schlüssel: GIATA-ID + Verpflegungscode).
 */
export function analyzeOperators(byOperator: Map<string, ApiOffer[]>): {
  operators: OperatorSummary[];
  spread: SpreadSummary;
} {
  // je Hotel+Verpflegung: günstigster Preis je Veranstalter
  const hotelPrices = new Map<string, { hotel: string; board: string; prices: Map<string, number> }>();
  const operators: OperatorSummary[] = [];

  for (const [code, offers] of byOperator) {
    const bestByHotel = new Map<string, { price: number; offer: ApiOffer }>();
    for (const o of offers) {
      const price = priceOf(o);
      const giata = String(o.giata_id ?? '').trim();
      if (!price || !giata) continue;
      const prev = bestByHotel.get(giata);
      if (!prev || price < prev.price) bestByHotel.set(giata, { price, offer: o });

      const key = `${giata}|${String(o.board_code || o.board_name || '').toUpperCase()}`;
      const entry = hotelPrices.get(key) ?? { hotel: String(o.hotel_name || ''), board: String(o.board_name || ''), prices: new Map() };
      const prevOp = entry.prices.get(code);
      if (prevOp === undefined || price < prevOp) entry.prices.set(code, price);
      hotelPrices.set(key, entry);
    }
    const entries = Array.from(bestByHotel.values()).sort((a, b) => a.price - b.price);
    if (entries.length === 0) continue;
    const c = entries[0].offer;
    operators.push({
      code,
      min: entries[0].price,
      median: median(entries.map((e) => e.price)),
      hotels: entries.length,
      wins: 0,
      compared: 0,
      cheapest: {
        hotel: String(c.hotel_name || ''),
        stars: Math.round(Number(c.hotel_category) || 0),
        board: String(c.board_name || ''),
        from: String(c.from || ''),
        to: String(c.to || ''),
      },
    });
  }

  const byCode = new Map(operators.map((o) => [o.code, o]));
  let spreadPctSum = 0;
  let spreadEurSum = 0;
  let compared = 0;
  let best: SpreadSummary['best'];
  for (const { hotel, board, prices } of hotelPrices.values()) {
    if (prices.size < 2) continue;
    const sorted = Array.from(prices.entries()).sort((a, b) => a[1] - b[1]);
    const [cheapCode, cheapPrice] = sorted[0];
    const [dearCode, dearPrice] = sorted[sorted.length - 1];
    compared += 1;
    spreadEurSum += dearPrice - cheapPrice;
    spreadPctSum += ((dearPrice - cheapPrice) / cheapPrice) * 100;
    for (const [code] of sorted) {
      const op = byCode.get(code);
      if (op) op.compared += 1;
    }
    // Gleichstand: alle mit dem Tiefstpreis gewinnen
    for (const [code, p] of sorted) {
      if (p !== cheapPrice) break;
      const op = byCode.get(code);
      if (op) op.wins += 1;
    }
    if (!best || dearPrice - cheapPrice > best.dearPrice - best.cheapPrice) {
      best = { hotel, board, cheapCode, cheapPrice, dearCode, dearPrice };
    }
  }

  operators.sort((a, b) => a.min - b.min);
  return {
    operators,
    spread: {
      hotelsCompared: compared,
      avgSpreadPct: compared ? Math.round((spreadPctSum / compared) * 10) / 10 : 0,
      avgSpreadEur: compared ? Math.round(spreadEurSum / compared) : 0,
      best,
    },
  };
}

// ---------------------------------------------------------------- Cron: Messung je Ziel

/** Wie viele Ziele je Lauf (jedes Ziel kostet 1 + MAX_OPERATORS Abrufe) */
export const REGIONS_PER_RUN = 2;
export const MAX_OPERATORS = 10;
const OFFER_LIMIT = '300';

/** Rollierend: bei 8 Läufen am Tag ist jedes Ziel etwa alle 30 Stunden dran. */
export function regionsForRun(scheduledTime: number) {
  const slot = Math.floor(scheduledTime / (3 * 3600 * 1000));
  const groups = Math.ceil(SYNC_REGIONS.length / REGIONS_PER_RUN);
  const g = ((slot % groups) + groups) % groups;
  return SYNC_REGIONS.slice(g * REGIONS_PER_RUN, g * REGIONS_PER_RUN + REGIONS_PER_RUN);
}

/** Welche Veranstalter bieten in diesem Ziel die meisten Hotels an? */
export function topOperators(offers: ApiOffer[], max = MAX_OPERATORS): string[] {
  const count = new Map<string, number>();
  for (const o of offers) {
    const codes = new Set<string>([
      normalizeOperatorCode(o.touroperator_code),
      ...(Array.isArray(o.available_touroperator) ? o.available_touroperator.map(normalizeOperatorCode) : []),
    ]);
    for (const c of codes) if (c) count.set(c, (count.get(c) ?? 0) + 1);
  }
  return Array.from(count.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, max)
    .map(([c]) => c);
}

export interface OperatorSyncResult {
  regions: string[];
  operatorRows: number;
  failed: number;
}

export async function syncOperatorPricesToD1(db: PriceDb, scheduledTime: number): Promise<OperatorSyncResult> {
  await ensureOperatorTables(db);
  const from = specialsDate(7, scheduledTime);
  const to = specialsDate(45, scheduledTime);
  const observedAt = new Date().toISOString();
  const day = observedAt.slice(0, 10);
  const result: OperatorSyncResult = { regions: [], operatorRows: 0, failed: 0 };

  for (const reg of regionsForRun(scheduledTime)) {
    let all: ApiOffer[];
    try {
      all = await searchOffers({ regionId: reg.regionId, from, to, limit: OFFER_LIMIT });
    } catch {
      result.failed += 1;
      continue;
    }
    const codes = topOperators(all);
    const settled = await Promise.allSettled(
      codes.map((code) =>
        searchOffers({ regionId: reg.regionId, from, to, limit: OFFER_LIMIT, touroperator: code }).then(
          (offers) => [code, offers.filter((o) => normalizeOperatorCode(o.touroperator_code) === code)] as const,
        ),
      ),
    );
    const byOperator = new Map<string, ApiOffer[]>();
    for (const s of settled) {
      if (s.status === 'fulfilled') byOperator.set(s.value[0], [...s.value[1]]);
      else result.failed += 1;
    }
    const { operators, spread } = analyzeOperators(byOperator);
    if (operators.length === 0) continue;

    const statements: unknown[] = operators.map((op) =>
      db
        .prepare(
          `INSERT INTO operator_daily (day, region_id, region_slug, operator_code, min_price, median_price, hotel_count, wins, compared, cheapest_json, observed_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(day, region_id, operator_code) DO UPDATE SET
             region_slug = excluded.region_slug, min_price = excluded.min_price, median_price = excluded.median_price,
             hotel_count = excluded.hotel_count, wins = excluded.wins, compared = excluded.compared,
             cheapest_json = excluded.cheapest_json, observed_at = excluded.observed_at`,
        )
        .bind(day, reg.regionId, reg.regionSlug, op.code, op.min, op.median, op.hotels, op.wins, op.compared, op.cheapest ? JSON.stringify(op.cheapest) : null, observedAt),
    );
    statements.push(
      db
        .prepare(
          `INSERT INTO operator_spread_daily (day, region_id, region_slug, hotels_compared, avg_spread_pct, avg_spread_eur, best_json, observed_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(day, region_id) DO UPDATE SET
             region_slug = excluded.region_slug, hotels_compared = excluded.hotels_compared, avg_spread_pct = excluded.avg_spread_pct,
             avg_spread_eur = excluded.avg_spread_eur, best_json = excluded.best_json, observed_at = excluded.observed_at`,
        )
        .bind(day, reg.regionId, reg.regionSlug, spread.hotelsCompared, spread.avgSpreadPct, spread.avgSpreadEur, spread.best ? JSON.stringify(spread.best) : null, observedAt),
    );
    if (db.batch) await db.batch(statements);
    else for (const s of statements) await (s as { run(): Promise<unknown> }).run();
    result.regions.push(reg.regionSlug);
    result.operatorRows += operators.length;
  }
  return result;
}

// ---------------------------------------------------------------- Lesen für die Seiten

export interface OperatorRow {
  day: string;
  region_id: string;
  region_slug: string;
  operator_code: string;
  min_price: number;
  median_price: number;
  hotel_count: number;
  wins: number;
  compared: number;
  cheapest_json: string | null;
  observed_at: string;
}

export interface SpreadRow {
  day: string;
  region_id: string;
  region_slug: string;
  hotels_compared: number;
  avg_spread_pct: number;
  avg_spread_eur: number;
  best_json: string | null;
  observed_at: string;
}

async function safeAll<T>(db: PriceDb | undefined, sql: string, ...binds: unknown[]): Promise<T[]> {
  if (!db) return [];
  try {
    const r = await db.prepare(sql).bind(...binds).all<T>();
    return r.results ?? [];
  } catch {
    // Tabelle existiert noch nicht (vor dem ersten Lauf)
    return [];
  }
}

/** Letzte Messung je Ziel (alle Teilregionen des letzten Messtags) */
export async function getLatestOperatorsForRegion(db: PriceDb | undefined, regionSlug: string): Promise<OperatorRow[]> {
  return safeAll<OperatorRow>(
    db,
    `SELECT * FROM operator_daily WHERE region_slug = ?
       AND day = (SELECT MAX(day) FROM operator_daily WHERE region_slug = ?)`,
    regionSlug,
    regionSlug,
  );
}

export async function getLatestSpreadForRegion(db: PriceDb | undefined, regionSlug: string): Promise<SpreadRow[]> {
  return safeAll<SpreadRow>(
    db,
    `SELECT * FROM operator_spread_daily WHERE region_slug = ?
       AND day = (SELECT MAX(day) FROM operator_spread_daily WHERE region_slug = ?)`,
    regionSlug,
    regionSlug,
  );
}

/** Letzte Messung je Teilregion, höchstens `days` Tage alt */
export async function getRecentOperatorRows(db: PriceDb | undefined, days = 4): Promise<OperatorRow[]> {
  return safeAll<OperatorRow>(
    db,
    `SELECT o.* FROM operator_daily o
       JOIN (SELECT region_id, MAX(day) AS d FROM operator_daily GROUP BY region_id) m
         ON o.region_id = m.region_id AND o.day = m.d
      WHERE o.day >= date('now', ?)`,
    `-${days} days`,
  );
}

export async function getRecentSpreadRows(db: PriceDb | undefined, days = 4): Promise<SpreadRow[]> {
  return safeAll<SpreadRow>(
    db,
    `SELECT s.* FROM operator_spread_daily s
       JOIN (SELECT region_id, MAX(day) AS d FROM operator_spread_daily GROUP BY region_id) m
         ON s.region_id = m.region_id AND s.day = m.d
      WHERE s.day >= date('now', ?)`,
    `-${days} days`,
  );
}

/** Mehrere Teilregionen (z. B. Kanaren) je Veranstalter zusammenfassen */
export function mergeOperatorRows(rows: OperatorRow[]): OperatorRow[] {
  const by = new Map<string, OperatorRow>();
  for (const r of rows) {
    const prev = by.get(r.operator_code);
    if (!prev) {
      by.set(r.operator_code, { ...r });
      continue;
    }
    const cheaper = r.min_price < prev.min_price;
    by.set(r.operator_code, {
      ...prev,
      min_price: Math.min(prev.min_price, r.min_price),
      median_price: Math.round((prev.median_price * prev.hotel_count + r.median_price * r.hotel_count) / Math.max(1, prev.hotel_count + r.hotel_count)),
      hotel_count: prev.hotel_count + r.hotel_count,
      wins: prev.wins + r.wins,
      compared: prev.compared + r.compared,
      cheapest_json: cheaper ? r.cheapest_json : prev.cheapest_json,
      observed_at: r.observed_at > prev.observed_at ? r.observed_at : prev.observed_at,
    });
  }
  return Array.from(by.values()).sort((a, b) => a.min_price - b.min_price);
}

export function mergeSpreadRows(rows: SpreadRow[]): SpreadRow | undefined {
  if (rows.length === 0) return undefined;
  const total = rows.reduce((s, r) => s + r.hotels_compared, 0);
  if (total === 0) return { ...rows[0] };
  const weighted = (f: (r: SpreadRow) => number) => rows.reduce((s, r) => s + f(r) * r.hotels_compared, 0) / total;
  const bestRow = rows
    .map((r) => ({ r, b: parseBest(r.best_json) }))
    .filter((x) => x.b)
    .sort((a, b) => b.b!.dearPrice - b.b!.cheapPrice - (a.b!.dearPrice - a.b!.cheapPrice))[0];
  return {
    ...rows[0],
    hotels_compared: total,
    avg_spread_pct: Math.round(weighted((r) => r.avg_spread_pct) * 10) / 10,
    avg_spread_eur: Math.round(weighted((r) => r.avg_spread_eur)),
    best_json: bestRow?.r.best_json ?? null,
    observed_at: rows.map((r) => r.observed_at).sort().pop() ?? rows[0].observed_at,
  };
}

export function parseBest(json: string | null | undefined): SpreadSummary['best'] | undefined {
  if (!json) return undefined;
  try {
    return JSON.parse(json) as SpreadSummary['best'];
  } catch {
    return undefined;
  }
}

export interface OperatorIndexEntry {
  code: string;
  regions: number;
  hotels: number;
  wins: number;
  compared: number;
  /** Anteil der verglichenen Hotels, bei denen der Veranstalter am günstigsten war */
  winRate: number;
  /** Ø Aufschlag des günstigsten Angebots gegenüber dem günstigsten Veranstalter im selben Ziel */
  avgPremiumPct: number;
  cheapestIn: number;
}

/** Veranstalter-Index über alle Ziele: Wer ist wie oft am günstigsten? */
export function buildOperatorIndex(rows: OperatorRow[]): OperatorIndexEntry[] {
  const bySlug = new Map<string, OperatorRow[]>();
  for (const r of rows) bySlug.set(r.region_slug, [...(bySlug.get(r.region_slug) ?? []), r]);
  const acc = new Map<string, OperatorIndexEntry & { premiumSum: number }>();
  for (const regionRows of bySlug.values()) {
    const merged = mergeOperatorRows(regionRows);
    if (merged.length === 0) continue;
    const floor = merged[0].min_price;
    for (const r of merged) {
      const e = acc.get(r.operator_code) ?? {
        code: r.operator_code, regions: 0, hotels: 0, wins: 0, compared: 0, winRate: 0, avgPremiumPct: 0, cheapestIn: 0, premiumSum: 0,
      };
      e.regions += 1;
      e.hotels += r.hotel_count;
      e.wins += r.wins;
      e.compared += r.compared;
      e.premiumSum += ((r.min_price - floor) / floor) * 100;
      if (r.min_price === floor) e.cheapestIn += 1;
      acc.set(r.operator_code, e);
    }
  }
  return Array.from(acc.values())
    .map(({ premiumSum, ...e }) => ({
      ...e,
      winRate: e.compared ? Math.round((e.wins / e.compared) * 100) : 0,
      avgPremiumPct: Math.round((premiumSum / e.regions) * 10) / 10,
    }))
    .filter((e) => e.regions >= 1)
    .sort((a, b) => b.winRate - a.winRate || a.avgPremiumPct - b.avgPremiumPct);
}

// ---------------------------------------------------------------- Live-Vergleich je Hotel

export interface HotelOperatorOffer {
  code: string;
  price: number;
  board: string;
  room: string;
  from: string;
  to: string;
}

export const MAX_HOTEL_OPERATORS = 14;

/** Fragt ein Hotel bei allen verfügbaren Veranstaltern ab (höchstens 15 Abrufe). */
export async function compareHotelOperators(giataId: string, now = Date.now()): Promise<{
  hotel: string;
  offers: HotelOperatorOffer[];
  from: string;
  to: string;
}> {
  const from = specialsDate(7, now);
  const to = specialsDate(45, now);
  const base = await searchOffers({ giataId, from, to }, 5000);
  const first = base[0];
  if (!first) return { hotel: '', offers: [], from, to };
  const codes = Array.from(
    new Set([
      normalizeOperatorCode(first.touroperator_code),
      ...(first.available_touroperator ?? []).map(normalizeOperatorCode),
    ]),
  )
    .filter(Boolean)
    .slice(0, MAX_HOTEL_OPERATORS);
  const settled = await Promise.allSettled(
    codes.map((code) => searchOffers({ giataId, from, to, touroperator: code }, 5000).then((o) => [code, o] as const)),
  );
  const offers: HotelOperatorOffer[] = [];
  for (const s of settled) {
    if (s.status !== 'fulfilled') continue;
    const [code, list] = s.value;
    const best = list
      .filter((o) => normalizeOperatorCode(o.touroperator_code) === code && String(o.giata_id) === giataId && priceOf(o) > 0)
      .sort((a, b) => priceOf(a) - priceOf(b))[0];
    if (!best) continue;
    offers.push({
      code,
      price: priceOf(best),
      board: String(best.board_name || ''),
      room: String(best.lodging_name || ''),
      from: String(best.from || ''),
      to: String(best.to || ''),
    });
  }
  offers.sort((a, b) => a.price - b.price);
  return { hotel: String(first.hotel_name || ''), offers, from, to };
}

export async function saveHotelComparison(db: PriceDb, giataId: string, offers: HotelOperatorOffer[]): Promise<void> {
  if (offers.length === 0) return;
  await ensureOperatorTables(db);
  const observedAt = new Date().toISOString();
  const day = observedAt.slice(0, 10);
  const statements = offers.map((o) =>
    db
      .prepare(
        `INSERT INTO hotel_operator_prices (day, giata_id, operator_code, price, board, travel_from, travel_to, observed_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(day, giata_id, operator_code) DO UPDATE SET
           price = excluded.price, board = excluded.board, travel_from = excluded.travel_from,
           travel_to = excluded.travel_to, observed_at = excluded.observed_at`,
      )
      .bind(day, giataId, o.code, o.price, o.board, o.from, o.to, observedAt),
  );
  if (db.batch) await db.batch(statements);
  else for (const s of statements) await (s as { run(): Promise<unknown> }).run();
}
