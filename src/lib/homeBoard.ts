/**
 * Startseite "Abflugtafel": verknüpft geprüfte Klimadaten (climate.ts), gemessene Preise (D1),
 * Schulferien je Bundesland und die Buchungsstrecke von specials.de.
 *
 * Regeln: keine geschätzten Zahlen. Fehlt ein Wert (z. B. Meerestemperatur ohne Quelle oder
 * noch kein gemessener Preis), bleibt das Feld leer.
 */
import { CLIMATE, MONTH_LABELS, MONTH_SLUGS, verdict, type BeachVerdict } from './climate';
import type { DailyRow, MonthlyRow } from './priceData';
import { getTrackedDestination, type TrackedDestination } from './priceView';
import { FEDERAL_STATES, getStateHolidays, isTripHoliday, isUpcoming, formatRange } from './schoolHolidays';
import { travianetRegionUrl } from '../utils/travianet';

export const VERDICT_RANK: Record<BeachVerdict, number> = { baden: 0, warm: 1, mild: 2, kuehl: 3 };
export const VERDICT_BOARD_LABEL: Record<BeachVerdict, string> = {
  baden: 'Badewetter',
  warm: 'Warm',
  mild: 'Mild',
  kuehl: 'Kühl',
};

export interface BoardRow {
  dest: TrackedDestination;
  month: number;
  monthKey: string;
  maxTemp: number;
  seaTemp?: number;
  sunHours?: number;
  verdict: BeachVerdict;
  /** Gemessener Preis p. P. (7 Nächte, 2 Erw., inkl. Flug); nur wenn vorhanden */
  price?: number;
  priceObservedAt?: string;
  reisezeitUrl: string;
  /** Buchungsstrecke specials.de für diesen Monat (ohne Preisgrenze) */
  searchUrl: string;
}

export interface BoardMonth {
  index: number;
  key: string;
  label: string;
  rows: BoardRow[];
}

function monthKeyAt(base: Date, offset: number): { index: number; key: string; year: number } {
  const d = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + offset, 1));
  const index = d.getUTCMonth();
  return { index, year: d.getUTCFullYear(), key: `${d.getUTCFullYear()}-${String(index + 1).padStart(2, '0')}` };
}

function isoDay(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** Suchzeitraum für einen Reisemonat: frühestens in 3 Tagen, spätestens Monatsende */
function monthRange(key: string, now: Date): { from: string; to: string } {
  const [y, m] = key.split('-').map(Number);
  const first = new Date(Date.UTC(y, m - 1, 1));
  const last = new Date(Date.UTC(y, m, 0));
  const earliest = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 3));
  return { from: isoDay(first < earliest ? earliest : first), to: isoDay(last) };
}

export function buildBoard(opts: {
  monthsAhead?: number;
  daily: DailyRow[];
  monthly: MonthlyRow[];
  now?: Date;
}): BoardMonth[] {
  const now = opts.now ?? new Date();
  const monthsAhead = opts.monthsAhead ?? 6;

  // Neuester gemessener Tagespreis je Ziel (gilt für den aktuellen Monat / die nächsten Wochen)
  const latestDaily = new Map<string, DailyRow>();
  for (const r of opts.daily) {
    const prev = latestDaily.get(r.region_slug);
    if (!prev || r.day > prev.day) latestDaily.set(r.region_slug, r);
  }
  const monthlyBy = new Map<string, MonthlyRow>();
  for (const r of opts.monthly) monthlyBy.set(`${r.region_slug}|${r.travel_month}`, r);

  const out: BoardMonth[] = [];
  for (let i = 0; i < monthsAhead; i++) {
    const { index, key } = monthKeyAt(now, i);
    const range = monthRange(key, now);
    const rows: BoardRow[] = [];
    for (const [slug, c] of Object.entries(CLIMATE)) {
      const dest = getTrackedDestination(slug);
      if (!dest) continue;
      const v = verdict(c, index);
      const m = monthlyBy.get(`${slug}|${key}`);
      const d = i === 0 ? latestDaily.get(slug) : undefined;
      const priceRow = m ?? d;
      rows.push({
        dest,
        month: index,
        monthKey: key,
        maxTemp: c.maxTemp[index],
        seaTemp: c.seaTemp?.[index],
        sunHours: c.sunHours?.[index],
        verdict: v.key,
        price: priceRow?.min_price,
        priceObservedAt: priceRow?.observed_at,
        reisezeitUrl: `/reisezeit/${slug}/${MONTH_SLUGS[index]}/`,
        searchUrl: travianetRegionUrl(slug, { ddate: range.from, rdate: range.to, dur: 7 }),
      });
    }
    rows.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || b.maxTemp - a.maxTemp);
    out.push({ index, key, label: MONTH_LABELS[index], rows });
  }
  return out;
}

export interface FerienPick {
  name: string;
  flag: string;
  maxTemp: number;
  seaTemp?: number;
  verdict: BeachVerdict;
  url: string;
}

export interface FerienEntry {
  code: string;
  slug: string;
  name: string;
  label: string;
  start: string;
  end: string;
  range: string;
  days: number;
  url: string;
  monthLabel: string;
  picks: FerienPick[];
}

/** Nächste reisetaugliche Ferien je Bundesland + die wärmsten Ziele im Ferienmonat */
export function buildFerienFahrplan(todayIso: string): FerienEntry[] {
  const out: FerienEntry[] = [];
  for (const state of FEDERAL_STATES) {
    const next = getStateHolidays(state).find((h) => isUpcoming(h, todayIso) && isTripHoliday(h));
    if (!next) continue;
    // Monat, in dem die meisten Ferientage liegen
    const counts = new Map<number, number>();
    for (let t = Date.parse(`${next.start}T00:00:00Z`); t <= Date.parse(`${next.end}T00:00:00Z`); t += 86400000) {
      const mi = new Date(t).getUTCMonth();
      counts.set(mi, (counts.get(mi) ?? 0) + 1);
    }
    const month = [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0];
    const picks: FerienPick[] = [];
    for (const [slug, c] of Object.entries(CLIMATE)) {
      const dest = getTrackedDestination(slug);
      if (!dest) continue;
      picks.push({
        name: dest.name,
        flag: dest.flag,
        maxTemp: c.maxTemp[month],
        seaTemp: c.seaTemp?.[month],
        verdict: verdict(c, month).key,
        url: `/reisezeit/${slug}/${MONTH_SLUGS[month]}/`,
      });
    }
    picks.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || b.maxTemp - a.maxTemp);
    out.push({
      code: state.code,
      slug: state.slug,
      name: state.name,
      label: next.period.label,
      start: next.start,
      end: next.end,
      range: formatRange(next.start, next.end),
      days: next.days,
      url: next.url,
      monthLabel: MONTH_LABELS[month],
      picks: picks.slice(0, 4),
    });
  }
  return out;
}
