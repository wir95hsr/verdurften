/** Phase 2: Verknüpft die Preisdaten aus D1 mit den Zielseiten des Katalogs. */
import { SYNC_REGIONS } from './liveSync';
import { getCountryBySlug, getRegionOnlyBySlug } from './travel';
import type { MonthlyRow } from './priceData';

export interface TrackedDestination {
  slug: string;
  countrySlug: string;
  name: string;
  countryName: string;
  flag: string;
  heroImage: string;
  flightTime: string;
  /** Zielseite im Katalog */
  url: string;
  /** Preisseite */
  priceUrl: string;
}

const seen = new Set<string>();
export const TRACKED_DESTINATIONS: TrackedDestination[] = [];
for (const r of SYNC_REGIONS) {
  if (seen.has(r.regionSlug)) continue;
  seen.add(r.regionSlug);
  const region = getRegionOnlyBySlug(r.regionSlug);
  const country = getCountryBySlug(r.countrySlug);
  TRACKED_DESTINATIONS.push({
    slug: r.regionSlug,
    countrySlug: r.countrySlug,
    name: region?.name ?? r.regionSlug,
    countryName: country?.name ?? r.countrySlug,
    flag: country?.flag ?? '🌍',
    heroImage: region?.heroImage ?? '/images/mallorca.jpg',
    flightTime: region?.flightTime ?? '',
    url: `/urlaub/${r.countrySlug}/${r.regionSlug}/`,
    priceUrl: `/preise/${r.regionSlug}/`,
  });
}

export function getTrackedDestination(slug: string): TrackedDestination | undefined {
  return TRACKED_DESTINATIONS.find((d) => d.slug === slug);
}

export interface RankedDestination {
  dest: TrackedDestination;
  price: number;
  median: number;
  offers: number;
  observedAt: string;
  month: string;
  cheapestJson: string | null;
}

/**
 * Günstigster Preis je Ziel über die angegebenen Monate (z. B. alle Monate, die Ferien berühren),
 * sortiert vom günstigsten Ziel aufwärts.
 */
export function rankDestinationsForMonths(rows: MonthlyRow[], months: string[]): RankedDestination[] {
  const best = new Map<string, MonthlyRow>();
  for (const row of rows) {
    if (!months.includes(row.travel_month)) continue;
    const prev = best.get(row.region_slug);
    if (!prev || row.min_price < prev.min_price) best.set(row.region_slug, row);
  }
  const out: RankedDestination[] = [];
  for (const [slug, row] of best) {
    const dest = getTrackedDestination(slug);
    if (!dest) continue;
    out.push({
      dest,
      price: row.min_price,
      median: row.median_price,
      offers: row.offer_count,
      observedAt: row.observed_at,
      month: row.travel_month,
      cheapestJson: row.cheapest_json,
    });
  }
  return out.sort((a, b) => a.price - b.price);
}
