import data from '../data/travianetData.json';

/**
 * Zentraler Link- & Buchungsstrecken-Builder für verduften.de (Agentur-ID A-30562-0).
 * Um später auf eine eigene Buchungs-Subdomain (z. B. 'https://buchen.verduften.de/') umzustellen,
 * genügt die Anpassung der zentralen Konstante TRAVIANET_BASE_URL.
 */
export const TRAVIANET_BASE_URL = 'https://partner-app.tbe2.io/index.html';
export const TRAVIANET_AFFILIATE_ID = 'A-30562-0';
export const TRAVIANET_START_URL = `${TRAVIANET_BASE_URL}#/region?ngn=package&pid=${TRAVIANET_AFFILIATE_ID}`;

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

/** Einstiegsseite einer Sparte über die zentrale Partner-Buchungs-URL. */
export function travianetSiteUrl(site: TravianetSite | '' = ''): string {
  const ngn: 'package' | 'flight' | 'hotel' =
    site === 'hotels' ? 'hotel' : site === 'charter' || site === 'linienflug' ? 'flight' : 'package';
  return travianetBookingUrl({ view: 'region', ngn });
}

export interface TravianetBookingParams {
  /** Ansicht der Buchungsstrecke: Regionsliste, Hotelliste, erweiterte Suche, Flugangebot */
  view?: 'region' | 'hotel' | 'search' | 'offer';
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
  /** Tage bis frühestem Abflug (z. B. 6) oder YYYY-MM-DD */
  ddate?: number | string;
  /** Tage bis spätester Rückreise oder YYYY-MM-DD */
  rdate?: number | string;
  /** Veranstalter-Code: ALL, DER, ITS, JAHN, VTO, SLR */
  prtr?: string;
  /** Reisende: z. B. 2 oder "2,5,8" (Erwachsene, Kindesalter) */
  trvlr?: string | number;
  adults?: number;
}

function formatDateParam(v: number | string | undefined): string {
  if (v === undefined || String(v).trim() === '') return '';
  const raw = String(v).trim();
  if (/^\d{1,3}$/.test(raw)) {
    return new Date(Date.now() + Number(raw) * 86400000).toISOString().split('T')[0];
  }
  return raw;
}

/** Baut die parametrisierte Deep-Link-URL der Buchungsstrecke (partner-app.tbe2.io). */
export function travianetBookingUrl(p: TravianetBookingParams = {}): string {
  const view = p.view ?? (p.rgn || p.htln ? 'hotel' : 'region');
  const enc = (v: string | number | undefined) =>
    v === undefined ? '' : encodeURIComponent(String(v).trim()).replace(/%2C/g, ',');
  const trvlr = p.trvlr ?? (p.adults && p.adults > 0 ? p.adults : 2);
  const params = [
    `ngn=${enc(p.ngn ?? 'package')}`,
    `pid=${enc(TRAVIANET_AFFILIATE_ID)}`,
    `cntry=${enc(p.cntry ?? '')}`,
    `rgn=${enc(p.rgn ?? '')}`,
    `cty=`,
    `giata=`,
    `iff=`,
    `ddate=${enc(formatDateParam(p.ddate))}`,
    `rdate=${enc(formatDateParam(p.rdate))}`,
    `dur=${enc(p.dur ?? '')}`,
    `attr=${enc(p.attr ?? '')}`,
    `trvlr=${enc(trvlr)}`,
    `room=${enc(p.room ?? '')}`,
    `meal=${enc(p.meal ?? '')}`,
    `prtr=${enc(p.prtr ?? '')}`,
    `dep=${enc(p.dep ?? '')}`,
    `cat=${enc(p.cat ?? 0)}`,
    `rtng=0`,
    `rtnga=0`,
    `rcmnd=0`,
    `htl=`,
    `htln=${enc(p.htln ?? '')}`,
  ];
  return `${TRAVIANET_BASE_URL}#/${view}?${params.join('&')}`;
}

export interface TravianetCruiseParams {
  /** K = Hochseekreuzfahrt, R = Flusskreuzfahrt */
  type?: 'K' | 'R';
  /** Reederei-ID */
  red?: string | number;
  /** Fahrtgebiets-/Fluss-ID */
  region?: string | number;
}

export function travianetCruiseUrl(_p: TravianetCruiseParams = {}): string {
  return travianetBookingUrl({ view: 'region', ngn: 'package' });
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

/** Buchungsstrecke für ein Land (z. B. spanien) */
export function travianetCountryUrl(countrySlug: string, o: TravianetOptions = {}): string {
  return travianetBookingUrl({ view: 'region', cntry: countryMap[countrySlug], ...o });
}

/** Buchungsstrecke für eine Region (z. B. mallorca) */
export function travianetRegionUrl(regionSlug: string, o: TravianetOptions = {}): string {
  const ref = regionMap[regionSlug];
  if (!ref) return travianetBookingUrl({ view: 'region', ...o });
  return travianetBookingUrl({
    view: ref.rgn ? 'hotel' : 'region',
    cntry: ref.cntry,
    rgn: ref.rgn || undefined,
    ...o,
  });
}

/** Buchungsstrecke für ein konkretes Hotel (Region vorbelegt, Hotelname als Filter) */
export function travianetHotelUrl(
  hotel: { name: string; regionSlug?: string; countrySlug?: string },
  o: TravianetOptions = {},
): string {
  const ref = hotel.regionSlug ? regionMap[hotel.regionSlug] : undefined;
  const cntry = ref?.cntry ?? (hotel.countrySlug ? countryMap[hotel.countrySlug] : undefined);
  return travianetBookingUrl({
    view: 'hotel',
    cntry,
    rgn: ref?.rgn || undefined,
    htln: hotel.name,
    ...o,
  });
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
    case 'adults-only':
      return { cat: 4 };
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

export interface Sparte {
  slug: string;
  label: string;
  icon: string;
  path: string;
  site: TravianetSite;
  short: string;
  image: string;
}

export const SPARTEN: Sparte[] = [
  { slug: 'pauschalreisen', label: 'Pauschalreisen', icon: '✈️', path: '/pauschalreisen/', site: 'pauschal', short: 'Flug, Hotel & Transfer in einem Paket', image: '/images/sparten/pauschalreisen.jpg' },
  { slug: 'last-minute', label: 'Last Minute', icon: '🔥', path: '/last-minute/', site: 'lastminute', short: 'Spontan verreisen – Abreise in wenigen Tagen', image: '/images/sparten/last-minute.jpg' },
  { slug: 'hotels', label: 'Hotels', icon: '🏨', path: '/hotels/', site: 'hotels', short: 'Nur Hotel & Eigenanreise', image: '/images/sparten/hotels.jpg' },
  { slug: 'fluege', label: 'Flüge', icon: '🛫', path: '/fluege/', site: 'charter', short: 'Charter- & Linienflüge weltweit', image: '/images/sparten/fluege.jpg' },
  { slug: 'kreuzfahrten', label: 'Kreuzfahrten', icon: '🚢', path: '/kreuzfahrten/', site: 'kf', short: 'Hochsee- & Flusskreuzfahrten', image: '/images/sparten/kreuzfahrten.jpg' },
  { slug: 'ferienhaeuser', label: 'Ferienhäuser', icon: '🏡', path: '/ferienhaeuser/', site: 'fewo', short: 'Fincas, Ferienhäuser & Apartments', image: '/images/sparten/ferienhaeuser.jpg' },
  { slug: 'mietwagen', label: 'Mietwagen', icon: '🚗', path: '/mietwagen/', site: 'mw', short: 'Mietwagen weltweit ab Flughafen & Stadt', image: '/images/sparten/mietwagen.jpg' },
  { slug: 'parken-am-flughafen', label: 'Parken am Flughafen', icon: '🅿️', path: '/parken-am-flughafen/', site: 'mw', short: 'Anreise & Parkplätze am Abflughafen', image: '/images/sparten/parken.jpg' },
];

export function getSparte(slug: string): Sparte | undefined {
  return SPARTEN.find((s) => s.slug === slug);
}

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
  baseUrl: TRAVIANET_BASE_URL,
  id: TRAVIANET_AFFILIATE_ID,
  countryMap,
  regionMap,
};
