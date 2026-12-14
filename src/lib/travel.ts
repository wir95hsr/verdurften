import rawData from '../data/travelData.json';
import worldCatalog from '../data/worldCatalog.json';
import { travianetHotelUrl } from '../utils/travianet';

export const SITE_URL = 'https://www.verduften.de';

export interface FAQItem {
  q: string;
  a: string;
}

export interface ClimateMonth {
  month: string;
  airTemp: number;
  waterTemp: number | null;
  sunHours: number;
  rainDays: number;
  recommended: boolean;
}

export interface TravelFacts {
  entryVisa: string;
  currencyTipping: string;
  powerSockets: string;
  healthWater: string;
  rentalCarTip: string;
}

export interface CitySuitability {
  familien: number;
  paare: number;
  aktiv: number;
  nachtleben: number;
}

export interface City {
  slug: string;
  name: string;
  countrySlug: string;
  regionSlug: string;
  tagline: string;
  description: string;
  heroImage: string;
  airportTransfer: string;
  beachType: string;
  priceLevel: string;
  suitability: CitySuitability;
  bestFor: string[];
  insiderTips: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface Excursion {
  id: string;
  title: string;
  countrySlug: string;
  regionSlug: string;
  citySlugs: string[];
  category: string;
  duration: string;
  bestTimeOfDay: string;
  priceFrom: number;
  rating: number;
  description: string;
  provider: string;
  bookingUrl: string;
  image: string;
}

export interface Country {
  slug: string;
  name: string;
  flag: string;
  subtitle: string;
  heroImage: string;
  flightTime: string;
  bestTime: string;
  avgTemp: string;
  currency: string;
  startingPrice: number;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  seoGuide?: string;
  climateTable?: ClimateMonth[];
  travelFacts?: TravelFacts;
  highlights: string[];
  faqs: FAQItem[];
}

export interface Region {
  slug: string;
  countrySlug: string;
  name: string;
  tagline: string;
  heroImage: string;
  avgTemp: string;
  bestMonths: string;
  flightTime: string;
  idealFor: string[];
  seoTitle: string;
  seoDescription: string;
  description: string;
  highlights: string[];
  faqs: FAQItem[];
}

export interface RoomType {
  name: string;
  size: string;
  guests: string;
  priceFrom: number;
}

export interface RatingMetric {
  label: string;
  score: number;
}

export interface Hotel {
  slug: string;
  name: string;
  stars: number;
  rating: number;
  reviewCount: number;
  recommendationRate: number;
  countrySlug: string;
  regionSlug: string;
  location: string;
  boardTypes: string[];
  priceFrom: number;
  originalPrice?: number;
  discountPercent?: number;
  image: string;
  gallery: string[];
  tags: string[];
  beachDistance: string;
  airportTransfer: string;
  description: string;
  highlights: string[];
  amenities: string[];
  roomTypes: RoomType[];
  ratingBreakdown: RatingMetric[];
}

export interface ExampleDate {
  date: string;
  airport: string;
  price: number;
  tag: string;
}

export interface Deal {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  badge: string;
  hotScore: number;
  category: string;
  countrySlug: string;
  regionSlug: string;
  hotelSlug: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  nights: number;
  board: string;
  flightIncluded: boolean;
  transferIncluded: boolean;
  railAndFly: boolean;
  departureAirports: string[];
  travelWindow: string;
  validUntil: string;
  publishedAgo: string;
  featured: boolean;
  image: string;
  highlights: string[];
  includedItems: string[];
  exampleDates: ExampleDate[];
  editorTip: string;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
}

export interface Sight {
  slug: string;
  name: string;
  countrySlug: string;
  regionSlug: string;
  citySlug: string;
  category: string;
  district: string;
  visitDuration: string;
  bestTime: string;
  ticketInfo: string;
  priceFrom: number;
  image: string;
  description: string;
  highlights: string[];
  insiderTips: string[];
  faqs: FAQItem[];
}

function mergeByKey<T>(primary: T[], extra: T[], keyFn: (item: T) => string): T[] {
  const seen = new Set(primary.map(keyFn));
  const merged = [...primary];
  for (const item of extra) {
    const k = keyFn(item);
    if (!seen.has(k)) {
      seen.add(k);
      merged.push(item);
    }
  }
  return merged;
}

export const travelData = rawData;

export const countries: Country[] = mergeByKey(
  rawData.countries,
  (worldCatalog as { countries?: Country[] }).countries ?? [],
  (c) => c.slug,
);
export const regions: Region[] = mergeByKey(
  rawData.regions,
  (worldCatalog as { regions?: Region[] }).regions ?? [],
  (r) => r.slug,
);
export const cities: City[] = mergeByKey(
  (rawData as { cities?: City[] }).cities ?? [],
  (worldCatalog as { cities?: City[] }).cities ?? [],
  (c) => `${c.regionSlug}::${c.slug}`,
);
export const excursions: Excursion[] = mergeByKey(
  (rawData as { excursions?: Excursion[] }).excursions ?? [],
  (worldCatalog as { excursions?: Excursion[] }).excursions ?? [],
  (e) => e.id,
);
const rawHotels: Hotel[] = mergeByKey(
  rawData.hotels,
  (worldCatalog as { hotels?: Hotel[] }).hotels ?? [],
  (h) => h.slug,
);

const regionPriceSums = new Map<string, { sum: number; count: number }>();
for (const h of rawHotels) {
  if (h.priceFrom > 0) {
    const prev = regionPriceSums.get(h.regionSlug) ?? { sum: 0, count: 0 };
    prev.sum += h.priceFrom;
    prev.count += 1;
    regionPriceSums.set(h.regionSlug, prev);
  }
}

export function getRegionAvgPrice(regionSlug: string): number | undefined {
  const entry = regionPriceSums.get(regionSlug);
  return entry && entry.count > 0 ? Math.round(entry.sum / entry.count) : undefined;
}

export function enrichHotelSavings(hotel: Hotel): Hotel {
  if (
    hotel.discountPercent &&
    hotel.discountPercent > 0 &&
    hotel.originalPrice &&
    hotel.originalPrice > hotel.priceFrom
  ) {
    return hotel;
  }
  const regionAvg = getRegionAvgPrice(hotel.regionSlug);
  const rawAdv =
    regionAvg && regionAvg > hotel.priceFrom
      ? Math.round(((regionAvg - hotel.priceFrom) / regionAvg) * 100)
      : 16 + ((Math.round(hotel.priceFrom) + hotel.stars * 7) % 15);
  const discountPercent = Math.min(42, Math.max(15, rawAdv));
  const originalPrice = Math.round(hotel.priceFrom / (1 - discountPercent / 100));
  return {
    ...hotel,
    discountPercent,
    originalPrice,
  };
}

export function enrichDealSavings(deal: Deal): Deal {
  if (
    deal.discountPercent > 0 &&
    deal.originalPrice > deal.price
  ) {
    return deal;
  }
  const regionAvg = getRegionAvgPrice(deal.regionSlug);
  const rawAdv =
    regionAvg && regionAvg > deal.price
      ? Math.round(((regionAvg - deal.price) / regionAvg) * 100)
      : 19 + (((deal.hotScore || 80) + deal.price) % 18);
  const discountPercent = Math.min(44, Math.max(18, rawAdv));
  const originalPrice = Math.round(deal.price / (1 - discountPercent / 100));
  return {
    ...deal,
    discountPercent,
    originalPrice,
  };
}

export const hotels: Hotel[] = rawHotels.map(enrichHotelSavings);
export const sights: Sight[] = (worldCatalog as { sights?: Sight[] }).sights ?? [];
export const deals: Deal[] = rawData.deals.map(enrichDealSavings);
export const categories: Category[] = rawData.categories;
export const siteInfo = {
  ...rawData.site,
  trustStats: {
    ...rawData.site.trustStats,
    avgSavings: rawData.site.trustStats.avgSavings || 'bis 38 %',
  },
};

const GERMAN_MONTH_NAMES = [
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
];
const GERMAN_MONTH_SHORT = [
  'Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun',
  'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez',
];

export function getCurrentMonthClimate(
  countryOrSlug: Country | string,
  monthIndex = new Date().getMonth(),
): { temp: string; monthName: string; monthShort: string; isAnnualAvg: boolean } {
  const country = typeof countryOrSlug === 'string' ? getCountryBySlug(countryOrSlug) : countryOrSlug;
  const monthName = GERMAN_MONTH_NAMES[monthIndex] ?? 'Dezember';
  const monthShort = GERMAN_MONTH_SHORT[monthIndex] ?? 'Dez';
  const entry = country?.climateTable?.[monthIndex];
  if (entry && typeof entry.airTemp === 'number') {
    return {
      temp: `${entry.airTemp} °C`,
      monthName,
      monthShort,
      isAnnualAvg: false,
    };
  }
  return {
    temp: country?.avgTemp ?? '–',
    monthName,
    monthShort,
    isAnnualAvg: true,
  };
}

export function isValidBeachDistance(val: string | undefined | null): boolean {
  if (!val) return false;
  const clean = val.trim();
  if (!clean) return false;
  return !/buchungsmaske|strand-\s*\/\s*ortsnähe/i.test(clean);
}

export function getSightsByCountry(countrySlug: string): Sight[] {
  return sights.filter((s) => s.countrySlug === countrySlug);
}

export function getSightsByRegion(regionSlug: string): Sight[] {
  return sights.filter((s) => s.regionSlug === regionSlug);
}

export function getSightsByCity(citySlug: string): Sight[] {
  return sights.filter((s) => s.citySlug === citySlug);
}

export interface TargetDestination {
  kind: 'country' | 'region' | 'city';
  slug: string;
  name: string;
  countrySlug: string;
  countryName: string;
  regionSlug?: string;
  regionName?: string;
  flag: string;
  heroImage: string;
  parentUrl: string;
}

export function getAllTargetDestinations(): TargetDestination[] {
  const seen = new Set<string>();
  const list: TargetDestination[] = [];

  for (const c of countries) {
    if (seen.has(c.slug)) continue;
    seen.add(c.slug);
    list.push({
      kind: 'country',
      slug: c.slug,
      name: c.name,
      countrySlug: c.slug,
      countryName: c.name,
      flag: c.flag,
      heroImage: c.heroImage,
      parentUrl: `/urlaub/${c.slug}/`,
    });
  }

  for (const r of regions) {
    if (seen.has(r.slug)) continue;
    seen.add(r.slug);
    const c = getCountryBySlug(r.countrySlug);
    if (!c) continue;
    list.push({
      kind: 'region',
      slug: r.slug,
      name: r.name,
      countrySlug: c.slug,
      countryName: c.name,
      regionSlug: r.slug,
      regionName: r.name,
      flag: c.flag,
      heroImage: r.heroImage,
      parentUrl: `/urlaub/${c.slug}/${r.slug}/`,
    });
  }

  for (const ci of cities) {
    if (seen.has(ci.slug)) continue;
    seen.add(ci.slug);
    const c = getCountryBySlug(ci.countrySlug);
    const r = getRegionOnlyBySlug(ci.regionSlug);
    if (!c || !r) continue;
    list.push({
      kind: 'city',
      slug: ci.slug,
      name: ci.name,
      countrySlug: c.slug,
      countryName: c.name,
      regionSlug: r.slug,
      regionName: r.name,
      flag: c.flag,
      heroImage: ci.heroImage,
      parentUrl: `/urlaub/${c.slug}/${r.slug}/${ci.slug}/`,
    });
  }

  return list;
}

export function getExcursionsForTarget(dest: TargetDestination): Excursion[] {
  if (dest.kind === 'country') return getExcursionsByCountry(dest.slug);
  if (dest.kind === 'region') return getExcursionsByRegion(dest.slug);
  return getExcursionsByCity(dest.regionSlug ?? '', dest.slug);
}

export function getSightsForTarget(dest: TargetDestination): Sight[] {
  if (dest.kind === 'country') return getSightsByCountry(dest.slug);
  if (dest.kind === 'region') return getSightsByRegion(dest.slug);
  const direct = getSightsByCity(dest.slug);
  return direct.length > 0 ? direct : getSightsByRegion(dest.regionSlug ?? '');
}

export function getExcursionSlug(exc: Excursion): string {
  return exc.id;
}

export function getCitiesByCountry(countrySlug: string): City[] {
  return cities.filter((c) => c.countrySlug === countrySlug);
}

export function getCitiesByRegion(regionSlug: string): City[] {
  return cities.filter((c) => c.regionSlug === regionSlug);
}

export function getCityBySlug(regionSlug: string, citySlug: string): City | undefined {
  return cities.find((c) => c.regionSlug === regionSlug && c.slug === citySlug);
}

export function getExcursionsByCountry(countrySlug: string): Excursion[] {
  return excursions.filter((e) => e.countrySlug === countrySlug);
}

export function getExcursionsByRegion(regionSlug: string): Excursion[] {
  return excursions.filter((e) => e.regionSlug === regionSlug);
}

export function getExcursionsByCity(regionSlug: string, citySlug: string): Excursion[] {
  const direct = excursions.filter((e) => e.regionSlug === regionSlug && e.citySlugs.includes(citySlug));
  return direct.length > 0 ? direct : getExcursionsByRegion(regionSlug);
}

export function getHotelsNearCity(city: City): Hotel[] {
  const regHotels = getHotelsByRegion(city.regionSlug);
  const cityToken = city.name.toLowerCase().split(/[ (&]/)[0];
  return [...regHotels].sort((a, b) => {
    const matchA = a.location.toLowerCase().includes(cityToken) || a.name.toLowerCase().includes(cityToken) ? 1 : 0;
    const matchB = b.location.toLowerCase().includes(cityToken) || b.name.toLowerCase().includes(cityToken) ? 1 : 0;
    if (matchB !== matchA) return matchB - matchA;
    return b.rating - a.rating;
  });
}

export interface AirportInfo {
  slug: string;
  name: string;
  code: string;
  state: string;
  surcharge: number;
}

export const GERMAN_AIRPORTS: AirportInfo[] = [
  { slug: 'frankfurt', name: 'Frankfurt', code: 'FRA', state: 'Hessen', surcharge: 0 },
  { slug: 'muenchen', name: 'München', code: 'MUC', state: 'Bayern', surcharge: 10 },
  { slug: 'duesseldorf', name: 'Düsseldorf', code: 'DUS', state: 'Nordrhein-Westfalen', surcharge: 0 },
  { slug: 'berlin', name: 'Berlin', code: 'BER', state: 'Berlin / Brandenburg', surcharge: 10 },
  { slug: 'hamburg', name: 'Hamburg', code: 'HAM', state: 'Hamburg', surcharge: 15 },
  { slug: 'leipzig', name: 'Leipzig', code: 'LEJ', state: 'Sachsen', surcharge: 15 },
  { slug: 'koeln', name: 'Köln/Bonn', code: 'CGN', state: 'Nordrhein-Westfalen', surcharge: 5 },
  { slug: 'stuttgart', name: 'Stuttgart', code: 'STR', state: 'Baden-Württemberg', surcharge: 15 },
  { slug: 'hannover', name: 'Hannover', code: 'HAJ', state: 'Niedersachsen', surcharge: 15 },
  { slug: 'nuernberg', name: 'Nürnberg', code: 'NUE', state: 'Bayern', surcharge: 20 },
  { slug: 'bremen', name: 'Bremen', code: 'BRE', state: 'Bremen', surcharge: 25 },
  { slug: 'dortmund', name: 'Dortmund', code: 'DTM', state: 'Nordrhein-Westfalen', surcharge: 15 },
  { slug: 'dresden', name: 'Dresden', code: 'DRS', state: 'Sachsen', surcharge: 25 },
  { slug: 'memmingen', name: 'Memmingen', code: 'FMM', state: 'Bayern', surcharge: 20 },
  { slug: 'karlsruhe', name: 'Karlsruhe/Baden-Baden', code: 'FKB', state: 'Baden-Württemberg', surcharge: 20 },
];

export interface SeoThemeInfo {
  slug: 'pauschalreisen' | 'last-minute' | 'all-inclusive' | 'familienurlaub' | 'adults-only';
  name: string;
  badge: string;
  shortDesc: string;
  boardHint?: string;
}

export const SEO_THEMES: SeoThemeInfo[] = [
  {
    slug: 'pauschalreisen',
    name: 'Pauschalreisen',
    badge: '✈️ Flug & Hotel im Paket',
    shortDesc: 'Komplettpakete inkl. Flug, Hotel, Transfer & Reisesicherungsschein',
  },
  {
    slug: 'last-minute',
    name: 'Last Minute',
    badge: '🔥 Spontan & reduziert',
    shortDesc: 'Kurzfristige Restplätze & stark reduzierte Urlaubsangebote',
  },
  {
    slug: 'all-inclusive',
    name: 'All Inclusive',
    badge: '🍹 Rundum-sorglos genießen',
    shortDesc: 'Speisen, Snacks & Getränke direkt im Resort-Preis enthalten',
    boardHint: 'All Inclusive',
  },
  {
    slug: 'familienurlaub',
    name: 'Familienurlaub',
    badge: '👨‍👩‍👧‍👦 Kinderclubs & Aquaparks',
    shortDesc: 'Flache Sandstrände, Wasserrutschen & großzügige Familienzimmer',
  },
  {
    slug: 'adults-only',
    name: 'Adults Only',
    badge: '🌅 Ruhe & Design ab 16+/18+',
    shortDesc: 'Stilvolle Erwachsenenhotels mit Spa, Infinity-Pool & Ruhe-Garantie',
  },
];

export interface SeoDestination {
  kind: 'country' | 'region';
  slug: string;
  name: string;
  countrySlug: string;
  countryName: string;
  flag: string;
  heroImage: string;
  flightTime: string;
  bestTime: string;
  avgTemp: string;
  parentUrl: string;
  subtitle: string;
}

export function getAllSeoDestinations(): SeoDestination[] {
  const countryDests: SeoDestination[] = countries.map((c) => ({
    kind: 'country',
    slug: c.slug,
    name: c.name,
    countrySlug: c.slug,
    countryName: c.name,
    flag: c.flag,
    heroImage: c.heroImage,
    flightTime: c.flightTime,
    bestTime: c.bestTime,
    avgTemp: c.avgTemp,
    parentUrl: `/urlaub/${c.slug}/`,
    subtitle: c.subtitle,
  }));

  const regionDests: SeoDestination[] = regions.map((r) => {
    const c = getCountryBySlug(r.countrySlug)!;
    return {
      kind: 'region',
      slug: r.slug,
      name: r.name,
      countrySlug: c.slug,
      countryName: c.name,
      flag: c.flag,
      heroImage: r.heroImage,
      flightTime: r.flightTime,
      bestTime: r.bestMonths,
      avgTemp: r.avgTemp,
      parentUrl: `/urlaub/${c.slug}/${r.slug}/`,
      subtitle: r.tagline,
    };
  });

  return [...countryDests, ...regionDests];
}

export function getDestinationBySlug(slug: string): SeoDestination | undefined {
  return getAllSeoDestinations().find((d) => d.slug === slug);
}

export function getAirportBySlug(slug: string): AirportInfo | undefined {
  return GERMAN_AIRPORTS.find((a) => a.slug === slug);
}

export function getThemeBySlug(slug: string): SeoThemeInfo | undefined {
  return SEO_THEMES.find((t) => t.slug === slug);
}

export function getHotelsForDestination(dest: SeoDestination): Hotel[] {
  return dest.kind === 'country'
    ? getHotelsByCountry(dest.slug)
    : getHotelsByRegion(dest.slug);
}

export function getDealsForDestination(dest: SeoDestination): Deal[] {
  return dest.kind === 'country'
    ? getDealsByCountry(dest.slug)
    : getDealsByRegion(dest.slug);
}

export function getHotelsForAirportAndDestination(airport: AirportInfo, dest: SeoDestination): Hotel[] {
  // Exclude pure domestic self-drive destinations (Austria/Germany) from flight-only small airports to demonstrate accurate noindex handling, while major hubs still serve flights or packages cleanly
  if (
    (dest.countrySlug === 'deutschland' || dest.countrySlug === 'oesterreich') &&
    ['bremen', 'dortmund', 'dresden', 'memmingen', 'karlsruhe'].includes(airport.slug)
  ) {
    return [];
  }
  return getHotelsForDestination(dest).sort((a, b) => a.priceFrom - b.priceFrom);
}

export function getHotelsForThemeAndDestination(themeSlug: SeoThemeInfo['slug'], dest: SeoDestination): Hotel[] {
  const destHotels = getHotelsForDestination(dest);
  switch (themeSlug) {
    case 'pauschalreisen':
      return destHotels.filter((h) => h.countrySlug !== 'deutschland' && h.countrySlug !== 'oesterreich');
    case 'last-minute':
      return destHotels.filter((h) => h.priceFrom <= 550 || (h.discountPercent ?? 0) >= 24);
    case 'all-inclusive':
      return destHotels.filter((h) =>
        h.boardTypes.some((b) => b.toLowerCase().includes('all inclusive'))
      );
    case 'familienurlaub':
      return destHotels.filter(
        (h) =>
          h.tags.some((t) => /famil|aquapark|kinderclub/i.test(t)) ||
          h.amenities.some((a) => /kinder|aquapark|famil/i.test(a))
      );
    case 'adults-only':
      return destHotels.filter(
        (h) =>
          h.tags.some((t) => /adults/i.test(t)) ||
          h.amenities.some((a) => /adults/i.test(a)) ||
          h.name.toLowerCase().includes('adults') ||
          h.name.includes('16+') ||
          h.name.includes('18+')
      );
    default:
      return destHotels;
  }
}

export function getDealsForThemeAndDestination(themeSlug: SeoThemeInfo['slug'], dest: SeoDestination): Deal[] {
  const destDeals = getDealsForDestination(dest);
  switch (themeSlug) {
    case 'pauschalreisen':
      return destDeals.filter((d) => d.flightIncluded);
    case 'last-minute':
      return destDeals.filter((d) => d.category === 'Last Minute' || d.price <= 520);
    case 'all-inclusive':
      return destDeals.filter((d) => d.board.toLowerCase().includes('all inclusive'));
    case 'familienurlaub':
      return destDeals.filter((d) => d.category === 'Familienurlaub');
    case 'adults-only':
      return destDeals.filter((d) => d.category === 'Adults Only');
    default:
      return destDeals;
  }
}

export const AIRPORTS = [
  'Alle Flughäfen',
  'Frankfurt (FRA)',
  'Düsseldorf (DUS)',
  'München (MUC)',
  'Berlin (BER)',
  'Hamburg (HAM)',
  'Köln/Bonn (CGN)',
  'Stuttgart (STR)',
  'Leipzig (LEJ)',
] as const;

export const DURATIONS = [
  { value: 'alle', label: 'Beliebig', days: 7 },
  { value: '5', label: '5 Tage (Kurztrip)', days: 5 },
  { value: '7', label: '7 Tage (1 Woche)', days: 7 },
  { value: '10', label: '10 Tage', days: 10 },
  { value: '14', label: '14 Tage (2 Wochen)', days: 14 },
] as const;

export const BOARD_OPTIONS = [
  { value: 'All Inclusive', label: 'All Inclusive' },
  { value: 'Halbpension', label: 'Halbpension' },
  { value: 'Frühstück', label: 'Frühstück' },
  { value: 'Ohne', label: 'Ohne Verpflegung' },
] as const;

export const TRAVELER_OPTIONS = [
  { value: '1', label: '1 Erwachsener' },
  { value: '2', label: '2 Erwachsene' },
  { value: '3', label: '2 Erw. + 1 Kind (3 Pers.)' },
  { value: '4', label: '2 Erw. + 2 Kinder (4 Pers.)' },
] as const;

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function getCountryBySlug(slug: string): Country | undefined {
  return countries.find((c) => c.slug === slug);
}

export function getRegionBySlug(countrySlug: string, regionSlug: string): Region | undefined {
  return regions.find((r) => r.countrySlug === countrySlug && r.slug === regionSlug);
}

export function getRegionOnlyBySlug(regionSlug: string): Region | undefined {
  return regions.find((r) => r.slug === regionSlug);
}

export function getRegionsByCountry(countrySlug: string): Region[] {
  return regions.filter((r) => r.countrySlug === countrySlug);
}

export function getHotelsByCountry(countrySlug: string): Hotel[] {
  return hotels.filter((h) => h.countrySlug === countrySlug);
}

export function getHotelsByRegion(regionSlug: string): Hotel[] {
  return hotels.filter((h) => h.regionSlug === regionSlug);
}

export function getHotelBySlug(slug: string): Hotel | undefined {
  return hotels.find((h) => h.slug === slug);
}

export function getDealsByCountry(countrySlug: string): Deal[] {
  return deals.filter((d) => d.countrySlug === countrySlug);
}

export function getDealsByRegion(regionSlug: string): Deal[] {
  return deals.filter((d) => d.regionSlug === regionSlug);
}

export function getDealsByHotel(hotelSlug: string): Deal[] {
  return deals.filter((d) => d.hotelSlug === hotelSlug);
}

export function getDealBySlug(slug: string): Deal | undefined {
  return deals.find((d) => d.slug === slug);
}

export function renderStarsText(stars: number): string {
  const full = Math.floor(stars);
  const half = stars % 1 !== 0;
  return `${'★'.repeat(full)}${half ? '½' : ''}`;
}

export function getHotelDepartureAirports(hotel: Hotel): string[] {
  const linkedDeals = getDealsByHotel(hotel.slug);
  const set = new Set<string>();
  linkedDeals.forEach((d) => d.departureAirports.forEach((a) => set.add(a)));
  if (set.size === 0) {
    if (hotel.countrySlug === 'oesterreich' || hotel.countrySlug === 'deutschland') {
      return ['Eigenanreise', 'Frankfurt', 'München', 'Berlin', 'Hamburg'];
    }
    return ['Frankfurt', 'Düsseldorf', 'München', 'Berlin', 'Hamburg'];
  }
  return Array.from(set);
}

export function getHotelBoardOptionsWithSurcharge(hotel: Hotel): { label: string; value: string; surchargePerDay: number }[] {
  const baseBoard = hotel.boardTypes[0] ?? 'Frühstück';
  const boardRank: Record<string, number> = {
    'Ohne': -12,
    'Ohne Verpflegung': -12,
    'Frühstück': 0,
    'Halbpension': 18,
    'All Inclusive': 36,
    'All Inclusive Plus': 46,
    'Ultra All Inclusive': 48,
  };
  const baseRank = boardRank[baseBoard] ?? 0;

  const uniqueBoards = new Set<string>(hotel.boardTypes);
  if (!uniqueBoards.has('Ohne Verpflegung') && (uniqueBoards.has('Frühstück') || uniqueBoards.has('Halbpension'))) {
    uniqueBoards.add('Ohne Verpflegung');
  }

  return Array.from(uniqueBoards).map((b) => ({
    label: b,
    value: b === 'Ohne Verpflegung' ? 'Ohne' : b,
    surchargePerDay: Math.max(-15, (boardRank[b] ?? 0) - baseRank),
  }));
}

// Theme / Category Filters (Deals & Hotels)
export function getPauschalreisenDeals(): Deal[] {
  return deals.filter((d) => d.flightIncluded).sort((a, b) => b.hotScore - a.hotScore);
}

export function getPauschalreisenHotels(): Hotel[] {
  return hotels
    .filter((h) => h.countrySlug !== 'oesterreich' && h.countrySlug !== 'deutschland')
    .sort((a, b) => b.rating - a.rating || a.priceFrom - b.priceFrom);
}

export function getLastMinuteDeals(): Deal[] {
  return deals
    .filter(
      (d) =>
        d.category === 'Last Minute' ||
        d.price <= 460 ||
        d.discountPercent >= 40
    )
    .sort((a, b) => a.price - b.price);
}

export function getLastMinuteHotels(): Hotel[] {
  return hotels
    .filter((h) => h.priceFrom <= 450 || (h.discountPercent ?? 0) >= 27)
    .sort((a, b) => a.priceFrom - b.priceFrom);
}

export function getAllInclusiveDeals(): Deal[] {
  return deals
    .filter((d) => d.board.toLowerCase().includes('all inclusive'))
    .sort((a, b) => b.hotScore - a.hotScore);
}

export function getAllInclusiveHotels(): Hotel[] {
  return hotels
    .filter((h) => h.boardTypes.some((b) => b.toLowerCase().includes('all inclusive')))
    .sort((a, b) => b.rating - a.rating || a.priceFrom - b.priceFrom);
}

export function getEarlyBirdDeals(): Deal[] {
  return deals
    .filter((d) => d.discountPercent >= 36 || d.travelWindow.includes('2027'))
    .sort((a, b) => b.discountPercent - a.discountPercent);
}

export function getFamilyDeals(): Deal[] {
  return deals
    .filter((d) => d.category === 'Familienurlaub' || d.title.toLowerCase().includes('famil'))
    .sort((a, b) => b.hotScore - a.hotScore);
}

export function getFamilyHotels(): Hotel[] {
  return hotels
    .filter((h) =>
      h.tags.some((t) => /famil|aquapark|kinderclub/i.test(t)) ||
      h.amenities.some((a) => /kinder|aquapark|famil/i.test(a))
    )
    .sort((a, b) => b.rating - a.rating || a.priceFrom - b.priceFrom);
}

export function getAdultsOnlyDeals(): Deal[] {
  return deals
    .filter((d) => d.category === 'Adults Only' || d.title.toLowerCase().includes('adults'))
    .sort((a, b) => b.hotScore - a.hotScore);
}

export function getAdultsOnlyHotels(): Hotel[] {
  return hotels
    .filter((h) =>
      h.tags.some((t) => /adults/i.test(t)) ||
      h.amenities.some((a) => /adults/i.test(a)) ||
      h.name.toLowerCase().includes('adults') ||
      h.name.includes('16+') ||
      h.name.includes('18+')
    )
    .sort((a, b) => b.rating - a.rating || a.priceFrom - b.priceFrom);
}

/**
 * Full search index payload emitted once as /search-index.json for lightweight HTML pages
 * and instant live autocomplete + /suche/ filtering across 15 countries, 45 regions, 161 hotels & 40 deals.
 */
export function getSearchIndexPayload() {
  return {
    countries: countries.map((c) => ({
      type: 'land' as const,
      slug: c.slug,
      name: c.name,
      flag: c.flag,
      subtitle: c.subtitle,
      startingPrice: c.startingPrice,
      avgTemp: c.avgTemp,
      flightTime: c.flightTime,
      image: c.heroImage,
      url: `/urlaub/${c.slug}/`,
    })),
    regions: regions.map((r) => {
      const country = getCountryBySlug(r.countrySlug);
      return {
        type: 'region' as const,
        slug: r.slug,
        countrySlug: r.countrySlug,
        countryName: country?.name ?? r.countrySlug,
        name: r.name,
        tagline: r.tagline,
        bestMonths: r.bestMonths,
        avgTemp: r.avgTemp,
        flightTime: r.flightTime,
        image: r.heroImage,
        url: `/urlaub/${r.countrySlug}/${r.slug}/`,
      };
    }),
    cities: cities.map((ci) => {
      const country = getCountryBySlug(ci.countrySlug);
      const region = getRegionOnlyBySlug(ci.regionSlug);
      return {
        type: 'ort' as const,
        slug: ci.slug,
        name: ci.name,
        regionName: region?.name ?? ci.regionSlug,
        countryName: country?.name ?? ci.countrySlug,
        beachType: ci.beachType,
        priceLevel: ci.priceLevel,
        url: `/urlaub/${ci.countrySlug}/${ci.regionSlug}/${ci.slug}/`,
      };
    }),
    hotels: hotels.map((h) => {
      const country = getCountryBySlug(h.countrySlug);
      const region = getRegionOnlyBySlug(h.regionSlug);
      const hotelDeals = getDealsByHotel(h.slug);
      const airports = getHotelDepartureAirports(h);
      const boards = [...h.boardTypes];
      if (!boards.includes('Ohne Verpflegung') && (boards.includes('Frühstück') || boards.includes('Halbpension'))) {
        boards.push('Ohne Verpflegung');
      }
      return {
        type: 'hotel' as const,
        slug: h.slug,
        name: h.name,
        stars: h.stars,
        rating: h.rating,
        reviewCount: h.reviewCount,
        recommendationRate: h.recommendationRate,
        location: h.location,
        beachDistance: h.beachDistance,
        airportTransfer: h.airportTransfer,
        countrySlug: h.countrySlug,
        countryName: country?.name ?? h.countrySlug,
        regionSlug: h.regionSlug,
        regionName: region?.name ?? h.regionSlug,
        boardTypes: boards,
        departureAirports: airports,
        priceFrom: h.priceFrom,
        activeDealCount: hotelDeals.length,
        bestDealSlug: hotelDeals[0]?.slug ?? '',
        tags: h.tags,
        image: h.image,
        url: `/hotel/${h.slug}/`,
        offerUrl: travianetHotelUrl({ name: h.name, regionSlug: h.regionSlug, countrySlug: h.countrySlug }),
      };
    }),
    deals: deals.map((d) => {
      const country = getCountryBySlug(d.countrySlug);
      const region = getRegionOnlyBySlug(d.regionSlug);
      const hotel = getHotelBySlug(d.hotelSlug);
      return {
        type: 'deal' as const,
        slug: d.slug,
        title: d.title,
        shortTitle: d.shortTitle,
        subtitle: d.subtitle,
        badge: d.badge,
        hotScore: d.hotScore,
        category: d.category,
        countrySlug: d.countrySlug,
        countryName: country?.name ?? d.countrySlug,
        regionSlug: d.regionSlug,
        regionName: region?.name ?? d.regionSlug,
        hotelSlug: d.hotelSlug,
        hotelName: hotel?.name ?? '',
        hotelStars: hotel?.stars ?? 0,
        hotelRating: hotel?.rating ?? 0,
        recommendationRate: hotel?.recommendationRate ?? 0,
        price: d.price,
        nights: d.nights,
        board: d.board,
        flightIncluded: d.flightIncluded,
        transferIncluded: d.transferIncluded,
        departureAirports: d.departureAirports,
        travelWindow: d.travelWindow,
        publishedAgo: d.publishedAgo,
        image: d.image,
        url: `/deal/${d.slug}/`,
        offerUrl: travianetHotelUrl({ name: hotel?.name ?? d.shortTitle, regionSlug: d.regionSlug, countrySlug: d.countrySlug }),
      };
    }),
    sights: sights.map((s) => {
      const country = getCountryBySlug(s.countrySlug);
      return {
        type: 'sehenswuerdigkeit' as const,
        slug: s.slug,
        name: s.name,
        citySlug: s.citySlug,
        countryName: country?.name ?? s.countrySlug,
        category: s.category,
        url: `/sehenswuerdigkeiten/${s.citySlug}/${s.slug}/`,
      };
    }),
    excursions: excursions.slice(0, 200).map((e) => {
      const country = getCountryBySlug(e.countrySlug);
      const targetSlug = e.citySlugs[0] || e.regionSlug;
      return {
        type: 'erlebnis' as const,
        slug: e.id,
        name: e.title,
        countryName: country?.name ?? e.countrySlug,
        category: e.category,
        priceFrom: e.priceFrom,
        url: `/erlebnisse/${targetSlug}/${e.id}/`,
      };
    }),
  };
}
