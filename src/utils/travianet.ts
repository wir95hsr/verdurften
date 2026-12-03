import data from '../data/travianetData.json';

/**
 * Zentraler Link- & Buchungsmasken-Builder für das travianet-Partnerprogramm.
 * Alle URLs und Parameter wurden live aus dem Travelshop
 * https://www.travelsystem.de/travelshops/8/index.php?id=A-30562-0&ibe=tt ausgelesen
 * (siehe scripts/syncTravianetData.mjs).
 */

export const TRAVIANET_AFFILIATE_ID = 'A-30562-0';
export const TRAVIANET_SHOP_BASE = 'https://www.travelsystem.de/travelshops/8/';
export const TRAVIANET_START_URL = `${TRAVIANET_SHOP_BASE}index.php?id=${TRAVIANET_AFFILIATE_ID}&ibe=tt`;

export interface TravianetAirport {
  code: string;
  name: string;
}

export const TRAVIANET_AIRPORTS: TravianetAirport[] = data.airports;

export type TravianetSite =
  | 'pauschal'
  | 'lastminute'
  | 'charter'
  | 'hotels'
  | 'kf'
  | 'fewo'
  | 'mw'
  | 'linienflug'
  | 'versicherung'
  | 'callback'
  | 'kontakt'
  | 'infos';

/** Einstiegsseite einer Sparte im Travelshop (index.php?...&site=...). */
export function travianetSiteUrl(site: TravianetSite | '' = ''): string {
  return `${TRAVIANET_SHOP_BASE}index.php?id=${TRAVIANET_AFFILIATE_ID}&ibe=tbe&cur=&site=${site}`;
}

export interface TravianetBookingParams {
  /** Ansicht der Buchungsstrecke: Regionsliste, Hotelliste, erweiterte Suche */
  view?: 'region' | 'hotel' | 'search';
  /** Buchungs-Engine: package (Pauschal), flight (Flug), hotel */
  ngn?: 'package' | 'flight' | 'hotel';
  cntry?: string;
  rgn?: string;
  /** IATA-Abflughafen (z. B. FRA) */
  dep?: string;
  /** Aufenthaltsdauer in Tagen (7, 14) oder Bereich (6,8) */
  dur?: string;
  /** Verpflegung: AI, AIP, BF, HB, HBP, OS, FB, FBP */
  meal?: string;
  /** Zimmerart, z. B. DBR, FAM, SUI */
  room?: string;
  /** Hotelname (Freitextsuche) */
  htln?: string;
  /** Attribute: FAMILYHOLIDAY, WELLNESS, CLUB, DIVING */
  attr?: string;
  /** Hotelkategorie (Sterne) */
  cat?: number | string;
  /** Preisspanne p. P., z. B. 0,299 */
  price?: string;
  /** Tage bis frühestem Abflug (z. B. 6 = Abreise in 6 Tagen) */
  ddate?: number | string;
  /** Tage bis spätester Rückreise */
  rdate?: number | string;
  /** Veranstalter-Code: ALL, DER, ITS, JAHN, VTO, SLR */
  prtr?: string;
  /** Anzahl Reisende (Erwachsene) */
  adults?: number;
}

/** Baut die Deep-Link-URL der Buchungsstrecke (booking.php#/...) für beliebige Ziele/Hotels/Filter. */
export function travianetBookingUrl(p: TravianetBookingParams = {}): string {
  const view = p.view ?? (p.rgn || p.htln ? 'hotel' : 'region');
  const q: string[] = [];
  const add = (k: string, v: string | number | undefined) => {
    if (v !== undefined && String(v).trim() !== '') q.push(`${k}=${encodeURIComponent(String(v).trim()).replace(/%2C/g, ',')}`);
  };
  if (view !== 'search') add('ngn', p.ngn ?? 'package');
  else add('ngn', p.ngn ?? 'package');
  add('cntry', p.cntry);
  add('rgn', p.rgn);
  add('dep', p.dep);
  add('dur', p.dur);
  add('meal', p.meal);
  add('room', p.room);
  add('htln', p.htln);
  add('attr', p.attr);
  add('cat', p.cat);
  add('price', p.price);
  add('ddate', p.ddate);
  add('rdate', p.rdate);
  add('prtr', p.prtr);
  if (p.adults && p.adults > 0) add('trvlr', p.adults);
  return `${TRAVIANET_SHOP_BASE}booking.php?id=${TRAVIANET_AFFILIATE_ID}&ibe=tbe&cur=#/${view}?${q.join('&')}`;
}

export interface TravianetCruiseParams {
  /** K = Hochseekreuzfahrt, R = Flusskreuzfahrt */
  type?: 'K' | 'R';
  /** Reederei-ID */
  red?: string | number;
  /** Fahrtgebiets-/Fluss-ID */
  region?: string | number;
}

export function travianetCruiseUrl(p: TravianetCruiseParams = {}): string {
  const q = [`ibe=tbe`, `id=${TRAVIANET_AFFILIATE_ID}`, `site=kf_cp`];
  if (p.type) q.push(`type=${p.type}`);
  if (p.red) q.push(`red=${p.red}`);
  if (p.region) q.push(`region=${p.region}`);
  return `${TRAVIANET_SHOP_BASE}index.php?${q.join('&')}`;
}

export interface TravianetOption {
  value: string;
  label: string;
}

export const TRAVIANET_CRUISE = data.cruise as {
  hochsee: { reedereien: TravianetOption[]; regionen: TravianetOption[] };
  fluss: { reedereien: TravianetOption[]; regionen: TravianetOption[] };
};
export const TRAVIANET_OPERATORS: { code: string; name: string }[] = data.operators;

type RegionRef = { cntry: string; rgn: string; verified: boolean };
const regionMap = data.regionMap as Record<string, RegionRef>;
const countryMap = data.countryMap as Record<string, string>;

export type TravianetOptions = Omit<TravianetBookingParams, 'cntry' | 'rgn' | 'htln' | 'view'>;

/** Buchungsmaske für ein Land (z. B. spanien) */
export function travianetCountryUrl(countrySlug: string, o: TravianetOptions = {}): string {
  return travianetBookingUrl({ view: 'region', cntry: countryMap[countrySlug], ...o });
}

/** Buchungsmaske für eine Region (z. B. mallorca) */
export function travianetRegionUrl(regionSlug: string, o: TravianetOptions = {}): string {
  const ref = regionMap[regionSlug];
  if (!ref) return travianetBookingUrl({ view: 'region', ...o });
  return travianetBookingUrl({ view: ref.rgn ? 'hotel' : 'region', cntry: ref.cntry, rgn: ref.rgn || undefined, ...o });
}

/** Buchungsmaske für ein konkretes Hotel (Region vorbelegt, Hotelname als Suchfilter) */
export function travianetHotelUrl(
  hotel: { name: string; regionSlug?: string; countrySlug?: string },
  o: TravianetOptions = {},
): string {
  const ref = hotel.regionSlug ? regionMap[hotel.regionSlug] : undefined;
  const cntry = ref?.cntry ?? (hotel.countrySlug ? countryMap[hotel.countrySlug] : undefined);
  return travianetBookingUrl({ view: 'hotel', cntry, rgn: ref?.rgn || undefined, htln: hotel.name, ...o });
}

/** URL passend zu einem Reisethema (Last Minute, All Inclusive, Familie …) */
export function travianetThemeOptions(themeSlug: string): TravianetOptions {
  switch (themeSlug) {
    case 'last-minute':
      return { ddate: 6, rdate: 30 };
    case 'all-inclusive':
      return { meal: 'AI' };
    case 'familienurlaub':
      return { attr: 'FAMILYHOLIDAY' };
    case 'wellness':
      return { attr: 'WELLNESS' };
    case 'club':
      return { attr: 'CLUB' };
    case 'tauchen':
      return { attr: 'DIVING' };
    case 'luxus':
      return { cat: 5 };
    default:
      return {};
  }
}

/** Sparten des Online-Reiseportals (mit Landingpage auf verduften.de und Shop-Einstieg) */
export interface Sparte {
  slug: string;
  label: string;
  icon: string;
  path: string;
  site: TravianetSite;
  short: string;
}

export const SPARTEN: Sparte[] = [
  { slug: 'pauschalreisen', label: 'Pauschalreisen', icon: '✈️', path: '/pauschalreisen/', site: 'pauschal', short: 'Flug, Hotel & Transfer in einem Paket' },
  { slug: 'last-minute', label: 'Last Minute', icon: '🔥', path: '/last-minute/', site: 'lastminute', short: 'Spontan verreisen – Abreise in wenigen Tagen' },
  { slug: 'hotels', label: 'Hotels', icon: '🏨', path: '/hotels/', site: 'hotels', short: 'Nur Hotel & Eigenanreise' },
  { slug: 'fluege', label: 'Flüge', icon: '🛫', path: '/fluege/', site: 'charter', short: 'Charter- & Linienflüge weltweit' },
  { slug: 'kreuzfahrten', label: 'Kreuzfahrten', icon: '🚢', path: '/kreuzfahrten/', site: 'kf', short: 'Hochsee- & Flusskreuzfahrten' },
  { slug: 'ferienhaeuser', label: 'Ferienhäuser', icon: '🏡', path: '/ferienhaeuser/', site: 'fewo', short: 'Ferienhäuser & Ferienwohnungen' },
  { slug: 'mietwagen', label: 'Mietwagen', icon: '🚗', path: '/mietwagen/', site: 'mw', short: 'Mietwagen weltweit' },
  { slug: 'parken-am-flughafen', label: 'Parken am Flughafen', icon: '🅿️', path: '/parken-am-flughafen/', site: 'mw', short: 'Anreise & Parken zum Abflughafen' },
];

export function getSparte(slug: string): Sparte | undefined {
  return SPARTEN.find((s) => s.slug === slug);
}

// ---------- Mapping-Helfer für Suchmaske & Seiten ----------

const AIRPORT_ALIASES: Record<string, string> = {
  frankfurt: 'FRA',
  'frankfurt am main': 'FRA',
  münchen: 'MUC',
  muenchen: 'MUC',
  düsseldorf: 'DUS',
  duesseldorf: 'DUS',
  berlin: 'BER',
  hamburg: 'HAM',
  leipzig: 'LEJ',
  'leipzig halle': 'LEJ',
  köln: 'CGN',
  koeln: 'CGN',
  'köln/bonn': 'CGN',
  'köln-bonn': 'CGN',
  stuttgart: 'STR',
  hannover: 'HAJ',
  nürnberg: 'NUE',
  nuernberg: 'NUE',
  bremen: 'BRE',
  dortmund: 'DTM',
  dresden: 'DRS',
  memmingen: 'FMM',
  karlsruhe: 'FKB',
  'karlsruhe/baden-baden': 'FKB',
  münster: 'FMO',
  paderborn: 'PAD',
  erfurt: 'ERF',
  wien: 'VIE',
  zürich: 'ZRH',
};

export function mapAirportToCode(input: string): string {
  const raw = String(input || '').trim();
  if (!raw) return '';
  if (/^[A-Za-z]{3}$/.test(raw)) return raw.toUpperCase();
  const first = raw.split('(')[0].trim().toLowerCase();
  return AIRPORT_ALIASES[first] ?? AIRPORT_ALIASES[first.split(' ')[0]] ?? '';
}

export function mapBoardToCode(label: string): string {
  const c = String(label || '').toLowerCase();
  if (!c) return '';
  if (c === 'ai' || c.includes('all inclusive')) return 'AI';
  if (c.includes('vollpension')) return 'FB';
  if (c.includes('halbpension')) return 'HB';
  if (c.includes('frühstück') || c.includes('fruehstueck')) return 'BF';
  if (c.includes('ohne')) return 'OS';
  return '';
}

export function mapDaysToDur(days: string | number): string {
  const n = Number(days);
  if (!Number.isFinite(n) || n <= 0) return '7';
  if (n <= 4) return '2,3';
  if (n === 5) return '4,5';
  if (n <= 8) return '7';
  if (n <= 12) return '9,12';
  return '14';
}

export const TRAVIANET_CLIENT_CONFIG = {
  base: TRAVIANET_SHOP_BASE,
  id: TRAVIANET_AFFILIATE_ID,
  countryMap,
  regionMap,
};
