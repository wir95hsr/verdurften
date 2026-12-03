import rawSpecials from '../data/specialsLive.json';
import type { SpecialsIbeParams } from '../utils/specialsIbe';

export interface LiveHotel {
  giata_id: string;
  hotel_name: string;
  hotel_category: number;
  hotel_recommendation: number;
  hotel_rating: number;
  hotel_num_ratings: number;
  country_id: string;
  country_code: string;
  country_name: string;
  region_id: string;
  region_name: string;
  city_id: string;
  city_name: string;
  destination_airport_code: string;
  picture_url: string;
  price_adult: number;
  price_total: number;
  duration: number;
  board_name: string;
  board_code: string;
  lodging_name: string;
  touroperator_code: string;
  available_touroperators: string[];
  from: string;
  to: string;
  keywordList: string[];
  keywords: string[];
  countrySlug: string;
  regionSlug: string;
}

export interface LiveCountryConfig {
  countryId: string;
  primaryRegionId: string;
  regionIds: string[];
  minPriceAdult: number;
  liveHotelCount: number;
}

export interface LiveRegionConfig {
  regionId: string;
  countryId: string;
  specialsName: string;
  dlc: string;
  minPriceAdult: number;
  airTemperature: number | null;
  waterTemperature: number | null;
  flyingTime: number | null;
  liveHotelCount: number;
}

export interface SpecialsLivePayload {
  syncedAt: string;
  source: string;
  agentId: string;
  stats: {
    destinationsCount: number;
    totalApiRegions: number;
    syncedRegionsCount: number;
    liveHotelsCount: number;
    liveCitiesMapped: number;
  };
  portalCountryMap: Record<string, LiveCountryConfig>;
  portalRegionMap: Record<string, LiveRegionConfig>;
  cityCodeLookup: Record<
    string,
    { cityId: string; cityName: string; regionId: string; regionSlug: string; countrySlug: string }
  >;
  syncedRegions: Array<{
    regionId: string;
    label: string;
    countrySlug: string;
    regionSlug: string;
    offersFetched: number;
    uniqueHotels: number;
    minPriceAdult: number;
  }>;
  destinations: Array<{
    countryId: string;
    name: string;
    minPriceAdult: number;
    minPriceTotal: number;
    regions: Array<{
      regionId: string;
      name: string;
      dlc: string;
      minPriceAdult: number;
      minPriceTotal: number;
    }>;
  }>;
  hotels: LiveHotel[];
}

export const specialsData = rawSpecials as unknown as SpecialsLivePayload;
export const liveHotels: LiveHotel[] = specialsData.hotels || [];
export const specialsSyncedAt: string = specialsData.syncedAt;
export const specialsStats = specialsData.stats;

function normalizeKey(str: string): string {
  return String(str || '')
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

export function getLiveCountryConfig(countrySlug: string): LiveCountryConfig | undefined {
  return specialsData.portalCountryMap?.[countrySlug];
}

export function getLiveRegionConfig(regionSlug: string): LiveRegionConfig | undefined {
  return specialsData.portalRegionMap?.[regionSlug];
}

export function getLiveCityId(cityNameOrSlug: string, regionSlug?: string): string | undefined {
  const key = normalizeKey(cityNameOrSlug);
  const direct = specialsData.cityCodeLookup?.[key];
  if (direct && (!regionSlug || direct.regionSlug === regionSlug)) {
    return direct.cityId;
  }
  const byHotel = liveHotels.find((h) => {
    const sameRegion = !regionSlug || h.regionSlug === regionSlug;
    return (
      sameRegion &&
      h.city_id &&
      (normalizeKey(h.city_name) === key ||
        normalizeKey(h.city_name).includes(key) ||
        key.includes(normalizeKey(h.city_name)))
    );
  });
  return byHotel?.city_id || undefined;
}

export function getLiveHotelByGiataId(giataId: string): LiveHotel | undefined {
  return liveHotels.find((h) => String(h.giata_id) === String(giataId));
}

export function getLiveHotelsByCountry(countrySlug: string): LiveHotel[] {
  return liveHotels
    .filter((h) => h.countrySlug === countrySlug)
    .sort((a, b) => b.hotel_recommendation - a.hotel_recommendation || a.price_adult - b.price_adult);
}

export function getLiveHotelsByRegion(regionSlug: string): LiveHotel[] {
  const cfg = getLiveRegionConfig(regionSlug);
  const direct = liveHotels.filter(
    (h) => h.regionSlug === regionSlug || (cfg && h.region_id === cfg.regionId)
  );
  return direct.sort(
    (a, b) => b.hotel_recommendation - a.hotel_recommendation || a.price_adult - b.price_adult
  );
}

export function getLiveHotelsByCity(cityName: string, regionSlug: string): LiveHotel[] {
  const key = normalizeKey(cityName);
  const regionMatches = getLiveHotelsByRegion(regionSlug);
  const exactCity = regionMatches.filter((h) => {
    const hk = normalizeKey(h.city_name);
    return hk && (hk === key || hk.includes(key) || key.includes(hk));
  });
  if (exactCity.length >= 3) return exactCity;
  const combined = [...exactCity];
  for (const h of regionMatches) {
    if (!combined.some((x) => x.giata_id === h.giata_id)) {
      combined.push(h);
    }
    if (combined.length >= 6) break;
  }
  return combined;
}

export function getLiveHotelsForDestination(destSlug: string, kind: 'country' | 'region'): LiveHotel[] {
  return kind === 'country' ? getLiveHotelsByCountry(destSlug) : getLiveHotelsByRegion(destSlug);
}

export function getLiveHotelsByTheme(
  themeSlug: string,
  destSlug?: string,
  destKind?: 'country' | 'region'
): LiveHotel[] {
  const pool =
    destSlug && destKind ? getLiveHotelsForDestination(destSlug, destKind) : liveHotels;

  let filtered: LiveHotel[];
  switch (themeSlug) {
    case 'all-inclusive':
      filtered = pool.filter(
        (h) =>
          h.board_code.toUpperCase() === 'AI' ||
          h.board_name.toLowerCase().includes('all inclusive')
      );
      break;
    case 'adults-only':
      filtered = pool.filter(
        (h) =>
          h.keywordList.includes('ado') ||
          h.keywords.some((k) => /adult|erwachsen/i.test(k))
      );
      break;
    case 'familienurlaub':
      filtered = pool.filter(
        (h) =>
          h.keywordList.includes('chf') ||
          h.keywordList.includes('wsl') ||
          h.keywordList.includes('kcl') ||
          h.keywords.some((k) => /famil|kinder|rutsch/i.test(k))
      );
      break;
    case 'last-minute':
      filtered = [...pool].sort((a, b) => a.price_adult - b.price_adult);
      break;
    default:
      filtered = pool;
      break;
  }

  // Fallback auf Pool, falls eine sehr spezifische Region z. B. im 10er-API-Slice noch keinen Keyword-Treffer hat
  const result = filtered.length > 0 ? filtered : pool;
  return [...result].sort((a, b) => {
    if (themeSlug === 'last-minute') return a.price_adult - b.price_adult;
    return b.hotel_recommendation - a.hotel_recommendation || a.price_adult - b.price_adult;
  });
}

export function getSpecialsIbeParamsForTheme(themeSlug: string): Partial<SpecialsIbeParams> {
  switch (themeSlug) {
    case 'all-inclusive':
      return { boardCode: 'AI', minRecommrate: 80 };
    case 'adults-only':
      return { keywords: 'ado', minRecommrate: 80 };
    case 'familienurlaub':
      return { keywords: 'chf', minRecommrate: 80 };
    case 'last-minute':
      return { duration: '5-8', maxPrice: 699 };
    case 'fruehbucher':
      return { duration: '7-10', minRecommrate: 85 };
    case 'pauschalreisen':
    default:
      return { duration: '7-7' };
  }
}

export function getFeaturedLiveHotels(limit = 9): LiveHotel[] {
  const highQuality = liveHotels.filter(
    (h) => h.picture_url && h.hotel_recommendation >= 82 && h.hotel_category >= 4
  );
  const source = highQuality.length >= limit ? highQuality : liveHotels;

  // Diversifiziere über verschiedene Top-Regionen, damit die Startseite abwechslungsreich wirkt
  const sorted = [...source].sort(
    (a, b) => b.hotel_recommendation - a.hotel_recommendation || a.price_adult - b.price_adult
  );

  const picked: LiveHotel[] = [];
  const seenRegions = new Set<string>();
  for (const h of sorted) {
    if (!seenRegions.has(h.region_id)) {
      picked.push(h);
      seenRegions.add(h.region_id);
    }
    if (picked.length >= limit) break;
  }

  for (const h of sorted) {
    if (picked.length >= limit) break;
    if (!picked.some((p) => p.giata_id === h.giata_id)) {
      picked.push(h);
    }
  }
  return picked;
}

const KEYWORD_LABELS: Record<string, string> = {
  bea: 'Direkt am Strand',
  ben: 'Strandnah',
  ado: 'Adults Only',
  chf: 'Familienfreundlich',
  wsl: 'Wasserrutschen',
  wel: 'Wellness & Spa',
  clb: 'Cluburlaub',
  pol: 'Poolanlage',
  spt: 'Sport & Aktiv',
  sws: 'Wassersport',
  fwi: 'WLAN inkl.',
  kcl: 'Kinderclub',
  lux: 'Luxus-Resort',
};

export function getKeywordGermanLabels(keywordList: string[], limit = 3): string[] {
  const priorityOrder = ['bea', 'ado', 'chf', 'wsl', 'wel', 'clb', 'ben', 'pol', 'spt', 'fwi'];
  const out: string[] = [];
  const set = new Set((keywordList || []).map((k) => k.toLowerCase()));
  for (const code of priorityOrder) {
    if (set.has(code) && KEYWORD_LABELS[code]) {
      out.push(KEYWORD_LABELS[code]);
      if (out.length >= limit) break;
    }
  }
  return out;
}

/**
 * Liefert eine kompakte Lookup-Map (slug/name -> { regionId, countryId, label }) für die clientseitige Hero-Suchmaske,
 * damit jede Ziel-Auswahl direkt in eine echte Specials.de IBE-URL übersetzt wird.
 */
export function getSpecialsClientLookup(): Record<
  string,
  { regionId?: string; countryId?: string; label: string }
> {
  const map: Record<string, { regionId?: string; countryId?: string; label: string }> = {};

  for (const [cSlug, cfg] of Object.entries(specialsData.portalCountryMap || {})) {
    map[cSlug] = {
      countryId: cfg.countryId,
      regionId: cfg.primaryRegionId,
      label: cSlug,
    };
  }
  for (const [rSlug, cfg] of Object.entries(specialsData.portalRegionMap || {})) {
    map[rSlug] = {
      regionId: cfg.regionId,
      countryId: cfg.countryId,
      label: cfg.specialsName,
    };
    const normName = normalizeKey(cfg.specialsName);
    if (normName && !map[normName]) {
      map[normName] = { regionId: cfg.regionId, countryId: cfg.countryId, label: cfg.specialsName };
    }
  }
  for (const dest of specialsData.destinations || []) {
    const cKey = normalizeKey(dest.name);
    if (cKey && !map[cKey]) {
      map[cKey] = { countryId: dest.countryId, label: dest.name };
    }
    for (const r of dest.regions || []) {
      const rKey = normalizeKey(r.name);
      if (rKey && !map[rKey]) {
        map[rKey] = { regionId: r.regionId, countryId: dest.countryId, label: r.name };
      }
    }
  }
  return map;
}
