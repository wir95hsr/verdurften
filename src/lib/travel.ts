import rawData from '../data/travelData.json';
import rawAffiliates from '../config/affiliates.json';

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

export interface AffiliatePartner {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  rating: string;
  priceFactor: number;
  perks: string[];
  urlTemplate: string;
}

export const travelData = rawData;
export const affiliateConfig = rawAffiliates;
export const affiliatePartners: AffiliatePartner[] = rawAffiliates.partners;

export const countries: Country[] = rawData.countries;
export const regions: Region[] = rawData.regions;
export const hotels: Hotel[] = rawData.hotels;
export const deals: Deal[] = rawData.deals;
export const categories: Category[] = rawData.categories;
export const siteInfo = rawData.site;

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
        originalPrice: h.originalPrice ?? Math.round(h.priceFrom * 1.3),
        discountPercent: h.discountPercent ?? 25,
        activeDealCount: hotelDeals.length,
        bestDealSlug: hotelDeals[0]?.slug ?? '',
        tags: h.tags,
        image: h.image,
        url: `/hotel/${h.slug}/`,
        offerUrl: `/angebot/${h.slug}/`,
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
        hotelStars: hotel?.stars ?? 4,
        hotelRating: hotel?.rating ?? 9.0,
        recommendationRate: hotel?.recommendationRate ?? 93,
        price: d.price,
        originalPrice: d.originalPrice,
        discountPercent: d.discountPercent,
        nights: d.nights,
        board: d.board,
        flightIncluded: d.flightIncluded,
        transferIncluded: d.transferIncluded,
        departureAirports: d.departureAirports,
        travelWindow: d.travelWindow,
        publishedAgo: d.publishedAgo,
        image: d.image,
        url: `/deal/${d.slug}/`,
        offerUrl: `/angebot/${d.slug}/`,
      };
    }),
  };
}
