import {
  getAllTargetDestinations,
  getCityBySlug,
  getCountryBySlug,
  getDealBySlug,
  getDestinationBySlug,
  getExcursionsForTarget,
  getHotelBySlug,
  getRegionOnlyBySlug,
  getSightsForTarget,
  sights,
  type City,
  type Country,
  type Deal,
  type Excursion,
  type Hotel,
  type Region,
  type Sight,
  type TargetDestination,
} from './travel';

export interface D1DatabaseLike {
  prepare(query: string): {
    bind(...values: unknown[]): {
      first<T = unknown>(): Promise<T | null>;
      all<T = unknown>(): Promise<{ results?: T[] }>;
    };
  };
}

export function getD1FromLocals(locals: unknown): D1DatabaseLike | undefined {
  const runtime = (locals as { runtime?: { env?: { DB?: D1DatabaseLike } } })?.runtime;
  return runtime?.env?.DB;
}

export function applyEdgeCacheHeaders(response: { headers: Headers }, maxAge = 3600, sMaxAge = 86400): void {
  response.headers.set(
    'Cache-Control',
    `public, max-age=${maxAge}, s-maxage=${sMaxAge}, stale-while-revalidate=604800`,
  );
}

export async function resolveCountry(slug: string, db?: D1DatabaseLike): Promise<Country | undefined> {
  if (db) {
    try {
      const row = await db.prepare('SELECT data FROM countries WHERE slug = ? LIMIT 1').bind(slug).first<{ data: string }>();
      if (row?.data) return JSON.parse(row.data) as Country;
    } catch {
      // Fallback to bundled catalog
    }
  }
  return getCountryBySlug(slug);
}

export async function resolveRegion(slug: string, db?: D1DatabaseLike): Promise<Region | undefined> {
  if (db) {
    try {
      const row = await db.prepare('SELECT data FROM regions WHERE slug = ? LIMIT 1').bind(slug).first<{ data: string }>();
      if (row?.data) return JSON.parse(row.data) as Region;
    } catch {
      // Fallback to bundled catalog
    }
  }
  return getRegionOnlyBySlug(slug);
}

export async function resolveCity(regionSlug: string, citySlug: string, db?: D1DatabaseLike): Promise<City | undefined> {
  if (db) {
    try {
      const row = await db
        .prepare('SELECT data FROM cities WHERE region_slug = ? AND slug = ? LIMIT 1')
        .bind(regionSlug, citySlug)
        .first<{ data: string }>();
      if (row?.data) return JSON.parse(row.data) as City;
    } catch {
      // Fallback to bundled catalog
    }
  }
  return getCityBySlug(regionSlug, citySlug);
}

export async function resolveHotel(slug: string, db?: D1DatabaseLike): Promise<Hotel | undefined> {
  if (db) {
    try {
      const row = await db.prepare('SELECT data FROM hotels WHERE slug = ? LIMIT 1').bind(slug).first<{ data: string }>();
      if (row?.data) return JSON.parse(row.data) as Hotel;
    } catch {
      // Fallback to bundled catalog
    }
  }
  return getHotelBySlug(slug);
}

export async function resolveSight(citySlug: string, sightSlug: string, db?: D1DatabaseLike): Promise<Sight | undefined> {
  if (db) {
    try {
      const row = await db
        .prepare('SELECT data FROM sights WHERE city_slug = ? AND slug = ? LIMIT 1')
        .bind(citySlug, sightSlug)
        .first<{ data: string }>();
      if (row?.data) return JSON.parse(row.data) as Sight;
    } catch {
      // Fallback to bundled catalog
    }
  }
  return sights.find((s) => s.citySlug === citySlug && s.slug === sightSlug);
}

export async function resolveExcursionForTarget(
  dest: TargetDestination,
  excId: string,
  db?: D1DatabaseLike,
): Promise<Excursion | undefined> {
  if (db) {
    try {
      const row = await db.prepare('SELECT data FROM excursions WHERE id = ? LIMIT 1').bind(excId).first<{ data: string }>();
      if (row?.data) return JSON.parse(row.data) as Excursion;
    } catch {
      // Fallback to bundled catalog
    }
  }
  return getExcursionsForTarget(dest).find((e) => e.id === excId);
}

export function resolveTargetDestination(slug: string): TargetDestination | undefined {
  return getAllTargetDestinations().find((d) => d.slug === slug);
}

export function resolveSeoDestination(slug: string) {
  return getDestinationBySlug(slug);
}

export function resolveDeal(slug: string): Deal | undefined {
  return getDealBySlug(slug);
}

export function resolveTargetSights(dest: TargetDestination): Sight[] {
  return getSightsForTarget(dest);
}
