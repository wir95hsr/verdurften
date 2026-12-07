import specialsLiveData from '@/data/specialsLive.json';
import type { BudgetFilter, DealCategory, DealTimeframe, TravelDeal } from '@/types/deal';

export interface SpecialsApiHotelRecord {
  giata_id: string;
  hotel_name: string;
  hotel_category: number;
  hotel_recommendation: number;
  hotel_rating?: number;
  hotel_num_ratings?: number;
  country_id: string;
  country_name: string;
  region_id: string;
  region_name: string;
  city_id?: string;
  city_name?: string;
  destination_airport_code?: string;
  picture_url: string;
  price_adult: number;
  price_total: number;
  duration: number;
  board_name: string;
  board_code?: string;
  lodging_name?: string;
  touroperator_code?: string;
  from?: string;
  to?: string;
  keywordList?: string[];
  keywords?: string[];
  countrySlug?: string;
  regionSlug?: string;
}

const REGION_FALLBACK_IMAGES: Record<string, string> = {
  mallorca: '/images/mallorca.jpg',
  kanaren: '/images/tenerife.jpg',
  andalusien: '/images/mallorca.jpg',
  kreta: '/images/crete.jpg',
  rhodos: '/images/rhodes.jpg',
  kos: '/images/rhodes.jpg',
  'tuerkische-riviera': '/images/turkey.jpg',
  aegaeis: '/images/turkey.jpg',
  hurghada: '/images/egypt.jpg',
  'marsa-alam': '/images/egypt.jpg',
  'sharm-el-sheikh': '/images/egypt.jpg',
  sardinien: '/images/sardinia.jpg',
  sizilien: '/images/sardinia.jpg',
  'gardasee-adria': '/images/sardinia.jpg',
  phuket: '/images/thailand.jpg',
  'khao-lak': '/images/thailand.jpg',
  'koh-samui': '/images/thailand.jpg',
};

const MOUNTAIN_REGION_IDS = new Set(['490', '492', '495']);
const CITY_REGION_IDS = new Set(['652', '591', '160', '604', '79']);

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

function upgradePictureUrl(url: string, regionSlug?: string): string {
  const raw = String(url || '').trim();
  if (!raw) {
    return (regionSlug && REGION_FALLBACK_IMAGES[regionSlug]) || '/images/mallorca.jpg';
  }
  return raw.replace(/(&|\?)size=\d+/i, '$1size=600');
}

function inferCategory(record: SpecialsApiHotelRecord): DealCategory {
  const regionId = String(record.region_id || '');
  const kws = new Set((record.keywordList || []).map((k) => k.toLowerCase()));

  if (MOUNTAIN_REGION_IDS.has(regionId)) return 'berge';
  if (CITY_REGION_IDS.has(regionId) && !kws.has('bea')) return 'staedtetrip';
  if (kws.has('wel') || kws.has('sth') || kws.has('wms')) {
    if (!kws.has('bea')) return 'wellness';
  }
  if (kws.has('bea') || kws.has('ben')) return 'strand';
  if (kws.has('lcs')) return 'staedtetrip';
  return 'strand';
}

function inferTimeframe(fromStr?: string, duration?: number): DealTimeframe {
  if (duration && duration <= 4) return 'wochenende';
  if (!fromStr || !/^\d{2}\.\d{2}\.\d{4}$/.test(fromStr)) return 'flexibel';

  const [dd, mm, yyyy] = fromStr.split('.').map(Number);
  const depDate = new Date(yyyy, mm - 1, dd);
  const diffDays = Math.round((depDate.getTime() - Date.now()) / 86400000);

  if (diffDays <= 10) return 'wochenende';
  if (diffDays <= 35) return 'naechster-monat';
  if (diffDays <= 120) return 'ferien';
  return 'flexibel';
}

export function mapSpecialsOfferToTravelDeal(record: SpecialsApiHotelRecord): TravelDeal {
  const giataId = String(record.giata_id).trim();
  const slug = `${slugify(record.hotel_name)}-${giataId}`;
  const stars = Math.max(1, Math.min(5, Math.round(Number(record.hotel_category) || 4)));
  const recRate = Math.round(Number(record.hotel_recommendation) || 0);
  const duration = Math.max(1, Number(record.duration) || 7);
  const priceAdult = Math.round(Number(record.price_adult) || 0);
  const heroImage = upgradePictureUrl(record.picture_url, record.regionSlug);
  const fallbackImg = (record.regionSlug && REGION_FALLBACK_IMAGES[record.regionSlug]) || '/images/mallorca.jpg';
  const secondaryImg = '/images/sparten/pauschalreisen.jpg';

  const cityOrRegion = record.city_name ? `${record.city_name}, ${record.region_name}` : record.region_name;
  const keywordLabels = (record.keywords || [])
    .filter((k) => k && k !== 'Sonstiges')
    .slice(0, 3);

  const highlights: [string, string, string] = [
    recRate > 0
      ? `${recRate} % HolidayCheck-Weiterempfehlung (${stars}★ Hotel in ${cityOrRegion})`
      : `${stars}-Sterne-Unterkunft in ${cityOrRegion}`,
    `${duration} Nächte im ${record.lodging_name || 'Doppelzimmer'} mit ${record.board_name || 'Frühstück'}`,
    keywordLabels.length > 0
      ? `Ausstattung: ${keywordLabels.join(', ')}`
      : `Live-Angebot über Reiseveranstalter ${record.touroperator_code || 'Specials.de'}`,
  ];

  const travelDatesLabel =
    record.from && record.to ? `${record.from} – ${record.to}` : `${duration} Tage flexibel`;

  const thirdFact = recRate > 0 ? `${recRate} % Empf.` : `${stars}★ Hotel`;

  const query = new URLSearchParams({
    regionId: String(record.region_id || ''),
    giataId,
    duration: `${duration}-${duration}`,
    adults: '2',
  });
  if (record.from) query.set('from', record.from);
  if (record.to) query.set('to', record.to);

  return {
    id: `giata-${giataId}`,
    slug,
    title: record.hotel_name,
    destination: record.city_name || record.region_name,
    country: record.country_name,
    category: inferCategory(record),
    timeframe: inferTimeframe(record.from, duration),
    nights: duration,
    boardType: record.board_name || 'Frühstück',
    pricePerPerson: priceAdult,
    originalPrice: 0,
    discountPercent: 0,
    stars,
    recommendationRate: recRate,
    travelDatesLabel,
    touroperatorCode: record.touroperator_code || '',
    heroImage,
    galleryImages: [fallbackImg, secondaryImg],
    highlights,
    goodToKnow: `Tagesaktueller Live-Preis (${travelDatesLabel}, Veranstalter ${record.touroperator_code || 'Specials.de'}) inklusive Flug & Transfer ab Deutschland. Exakte Flugzeiten und Zimmerkategorien siehst du direkt im Buchungskalender bei specials.de.`,
    specialsOfferId: giataId,
    specialsDeepLink: `https://b2b.specials.de/index/jump/119/2780/993296/?${query.toString()}`,
    thirdFact,
  };
}

function getAllSyncedRecords(): SpecialsApiHotelRecord[] {
  const payload = specialsLiveData as { hotels?: SpecialsApiHotelRecord[] };
  return Array.isArray(payload.hotels) ? payload.hotels : [];
}

export async function getAllDeals(): Promise<TravelDeal[]> {
  return getAllSyncedRecords()
    .map(mapSpecialsOfferToTravelDeal)
    .sort((a, b) => b.recommendationRate - a.recommendationRate || a.pricePerPerson - b.pricePerPerson);
}

export async function getInitialFeedDeals(limit = 36): Promise<TravelDeal[]> {
  const all = await getAllDeals();
  return all.slice(0, limit);
}

export async function getDealBySlug(slug: string): Promise<TravelDeal | undefined> {
  const all = await getAllDeals();
  const exact = all.find((d) => d.slug === slug);
  if (exact) return exact;

  // Falls über Live-API-Suche eine giataId neu reinkam, am Suffix matchen oder live nachladen
  const giataMatch = slug.match(/-(\d+)$/);
  if (giataMatch) {
    const byId = all.find((d) => d.specialsOfferId === giataMatch[1]);
    if (byId) return byId;
  }
  return undefined;
}

export async function getAllDealSlugs(): Promise<string[]> {
  const all = await getAllDeals();
  return all.map((d) => d.slug);
}

function stripJsonp(text: string): unknown {
  const trimmed = text.trim();
  const start = trimmed.indexOf('(');
  const end = trimmed.lastIndexOf(')');
  if (start === -1 || end <= start) return JSON.parse(trimmed);
  return JSON.parse(trimmed.slice(start + 1, end));
}

function formatGermanDate(offsetDays: number): string {
  const dt = new Date(Date.now() + offsetDays * 86400000);
  return `${String(dt.getDate()).padStart(2, '0')}.${String(dt.getMonth() + 1).padStart(2, '0')}.${dt.getFullYear()}`;
}

export async function searchLiveSpecialsOffers(filters: {
  vibe?: string;
  wann?: string;
  budget?: BudgetFilter | string;
}): Promise<{ deals: TravelDeal[]; source: 'live-api' | 'synced-cache' }> {
  const vibe = filters.vibe || 'alle';
  const wann = filters.wann || 'egal';
  const budget = filters.budget || 'alle';

  const regionGroups: Record<string, string[]> = {
    alle: ['133', '149', '46', '560', '135', '652', '490'],
    strand: ['133', '149', '46', '560', '127', '59', '83'],
    wellness: ['133', '149', '490', '135', '100080'],
    staedtetrip: ['652', '591', '160', '59'],
    berge: ['490', '492', '495'],
  };

  const targetRegions = regionGroups[vibe] || regionGroups.alle;
  const duration = wann === 'wochenende' ? '2-4' : '7-7';
  const from =
    wann === 'wochenende'
      ? formatGermanDate(2)
      : wann === 'naechster-monat'
        ? formatGermanDate(7)
        : wann === 'ferien'
          ? formatGermanDate(45)
          : formatGermanDate(14);
  const to =
    wann === 'wochenende'
      ? formatGermanDate(14)
      : wann === 'naechster-monat'
        ? formatGermanDate(38)
        : wann === 'ferien'
          ? formatGermanDate(120)
          : formatGermanDate(45);

  const keywordParam = vibe === 'strand' ? 'bea' : vibe === 'wellness' ? 'wel' : '';
  const maxPriceParam = budget === 'bis-250' ? '250' : budget === 'bis-500' ? '500' : '';

  const liveOffersByGiata = new Map<string, TravelDeal>();

  try {
    const requests = targetRegions.slice(0, 4).map(async (regionId) => {
      const qs = new URLSearchParams({
        regionId,
        adults: '2',
        duration,
        from,
        to,
      });
      if (keywordParam) qs.set('keywords', keywordParam);
      if (maxPriceParam) qs.set('maxPrice', maxPriceParam);

      const url = `https://api.specials.de/package/searchOffers.jsonp?${qs.toString()}`;
      const res = await fetch(url, {
        signal: AbortSignal.timeout(4500),
        headers: { Accept: '*/*' },
        cache: 'no-store',
      });
      if (!res.ok) return [];
      const parsed = stripJsonp(await res.text()) as { data?: { offers?: Record<string, unknown>[] } };
      return Array.isArray(parsed?.data?.offers) ? parsed.data.offers : [];
    });

    const batches = await Promise.all(requests);
    for (const offers of batches) {
      for (const offer of offers) {
        const giataId = String(offer.giata_id || '').trim();
        const priceAdult = Math.round(Number(offer.price_adult) || 0);
        if (!giataId || priceAdult <= 0) continue;

        const mapped = mapSpecialsOfferToTravelDeal({
          giata_id: giataId,
          hotel_name: String(offer.hotel_name || ''),
          hotel_category: Number(offer.hotel_category) || 4,
          hotel_recommendation: Number(offer.hotel_recommendation) || 0,
          country_id: String(offer.super_region_code || ''),
          country_name: String(offer.country_name || ''),
          region_id: String(offer.region_code || ''),
          region_name: String(offer.region_name || ''),
          city_name: String(offer.city_name || ''),
          picture_url: String(offer.picture_url || ''),
          price_adult: priceAdult,
          price_total: Number(offer.price_total) || priceAdult * 2,
          duration: Number(offer.duration) || (wann === 'wochenende' ? 3 : 7),
          board_name: String(offer.board_name || 'Frühstück'),
          lodging_name: String(offer.lodging_name || 'Doppelzimmer'),
          touroperator_code: String(offer.touroperator_code || ''),
          from: String(offer.from || ''),
          to: String(offer.to || ''),
          keywordList: Array.isArray(offer.keywordList) ? offer.keywordList.map(String) : [],
          keywords: Array.isArray(offer.keywords) ? offer.keywords.map(String) : [],
        });

        const existing = liveOffersByGiata.get(giataId);
        if (!existing || mapped.pricePerPerson < existing.pricePerPerson) {
          liveOffersByGiata.set(giataId, mapped);
        }
      }
    }
  } catch {
    // Fallback below uses real synced specialsLive.json data
  }

  let results = Array.from(liveOffersByGiata.values());
  let source: 'live-api' | 'synced-cache' = 'live-api';

  if (results.length === 0) {
    source = 'synced-cache';
    const cached = await getAllDeals();
    results = cached.filter((deal) => {
      if (vibe !== 'alle' && deal.category !== vibe) return false;
      if (budget === 'bis-250' && deal.pricePerPerson > 250) return false;
      if (budget === 'bis-500' && deal.pricePerPerson > 500) return false;
      return true;
    });
  } else {
    results = results.filter((deal) => {
      if (budget === 'bis-250' && deal.pricePerPerson > 250) return false;
      if (budget === 'bis-500' && deal.pricePerPerson > 500) return false;
      return true;
    });
  }

  results.sort((a, b) => a.pricePerPerson - b.pricePerPerson || b.recommendationRate - a.recommendationRate);
  return { deals: results.slice(0, 36), source };
}
