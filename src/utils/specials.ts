import specialsLive from '../data/specialsLive.json';
import travianetData from '../data/travianetData.json';
import travelData from '../data/travelData.json';

/**
 * Buchung über specials.de (Ypsilon.Net AG), Partner-ID 993296.
 *
 * Alle Buchungslinks führen auf /buchen/, wo die specials-Buchungsstrecke (Partner-Jump-Link
 * b2b.specials.de/index/jump/…) eingebettet auf verduften.de läuft.
 * Der Jump-Link setzt die Partner-ID für das Provisions-Tracking; die Jump-Pfade nicht umschreiben.
 */
export const SPECIALS_AGENT_ID = '993296';

export const SPECIALS_JUMP = {
  package: `https://b2b.specials.de/index/jump/119/2780/${SPECIALS_AGENT_ID}/`,
  hotel: `https://b2b.specials.de/index/jump/124/2818/${SPECIALS_AGENT_ID}/`,
  flight: `https://b2b.specials.de/index/jump/15/1452/${SPECIALS_AGENT_ID}/`,
  car: `https://b2b.specials.de/index/jump/2/2778/${SPECIALS_AGENT_ID}/`,
} as const;

export type SpecialsProduct = keyof typeof SPECIALS_JUMP;

export const SPECIALS_START_URL = SPECIALS_JUMP.package;

export interface SpecialsParams {
  product?: SpecialsProduct;
  regionId?: string;
  giataId?: string;
  hotelName?: string;
  /** IATA-Codes, kommagetrennt (z. B. FRA) */
  departures?: string;
  /** dd.mm.yyyy, YYYY-MM-DD oder Tage ab heute */
  from?: string | number;
  to?: string | number;
  /** z. B. "7-7" oder "6-8" */
  duration?: string;
  adults?: number;
  /** Kindesalter, kommagetrennt */
  children?: string;
  boardCode?: string;
  category?: number | string;
  maxPrice?: number | string;
}

/** Verpflegungscodes aus der alten Buchungsstrecke → specials */
const BOARD_MAP: Record<string, string> = {
  AI: 'AI',
  AIP: 'A+',
  BF: 'UF',
  HB: 'HP',
  HBP: 'HP',
  FB: 'VP',
  FBP: 'V+',
  OS: 'OV',
};

export function toSpecialsBoard(code: string | undefined): string {
  const c = String(code || '').trim().toUpperCase();
  return BOARD_MAP[c] ?? '';
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function fmt(d: Date): string {
  return `${pad(d.getUTCDate())}.${pad(d.getUTCMonth() + 1)}.${d.getUTCFullYear()}`;
}

/** Wandelt Tage ab heute, YYYY-MM-DD oder dd.mm.yyyy in dd.mm.yyyy um. */
export function toSpecialsDate(v: string | number | undefined, fallbackDays: number): string {
  const raw = v === undefined ? '' : String(v).trim();
  if (/^\d{2}\.\d{2}\.\d{4}$/.test(raw)) return raw;
  const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) return `${iso[3]}.${iso[2]}.${iso[1]}`;
  const days = /^\d{1,3}$/.test(raw) ? Number(raw) : fallbackDays;
  return fmt(new Date(Date.now() + days * 86400000));
}

/** "7" → "7-7", "6,8" → "6-8" */
export function toSpecialsDuration(dur: string | number | undefined): string {
  const raw = String(dur ?? '').trim();
  if (!raw) return '7-7';
  if (/^\d+-\d+$/.test(raw)) return raw;
  const parts = raw.split(',').map((x) => Number(x)).filter((n) => Number.isFinite(n) && n > 0);
  if (parts.length === 0) return '7-7';
  return `${parts[0]}-${parts[parts.length - 1]}`;
}

/**
 * Link auf die eingebettete Buchung unter /buchen/ (specials.de-Buchungsstrecke im
 * Fenster auf verduften.de). Der Partner-Jump-Link steckt unverändert im Parameter url.
 */
export function embedBookingUrl(jumpUrl: string): string {
  return `/buchen/?url=${encodeURIComponent(jumpUrl)}`;
}

export function specialsUrl(p: SpecialsParams = {}): string {
  return embedBookingUrl(specialsJumpUrl(p));
}

/** Der reine Partner-Jump-Link (b2b.specials.de/index/jump/…) */
export function specialsJumpUrl(p: SpecialsParams = {}): string {
  const product = p.product ?? 'package';
  const base = SPECIALS_JUMP[product];
  if (product === 'flight' || product === 'car') return base;

  const q = new URLSearchParams();
  if (p.regionId) q.set('regionId', String(p.regionId));
  if (p.giataId) q.set('giataId', String(p.giataId));
  else if (p.hotelName) q.set('hotelName', String(p.hotelName));
  if (product === 'package' && p.departures) q.set('departures', String(p.departures).toUpperCase());
  q.set('from', toSpecialsDate(p.from, 7));
  q.set('to', toSpecialsDate(p.to, 60));
  q.set('duration', toSpecialsDuration(p.duration));
  q.set('adults', String(p.adults && p.adults > 0 ? p.adults : 2));
  if (p.children) q.set('children', p.children);
  if (p.boardCode) q.set('boardCode', p.boardCode);
  if (p.category && Number(p.category) > 0) q.set('category', String(p.category));
  if (p.maxPrice && Number(p.maxPrice) > 0) q.set('maxPrice', String(p.maxPrice));
  return `${base}?${q.toString()}`;
}

// ---------- Zuordnung Reiseziel → specials-Region ----------

type PortalRegion = { regionId: string };
type PortalCountry = { primaryRegionId: string };

const portalRegionMap = (specialsLive as { portalRegionMap: Record<string, PortalRegion> }).portalRegionMap;
const portalCountryMap = (specialsLive as { portalCountryMap: Record<string, PortalCountry> }).portalCountryMap;

export function specialsRegionIdForRegion(regionSlug: string | undefined): string | undefined {
  return regionSlug ? portalRegionMap[regionSlug]?.regionId : undefined;
}

export function specialsRegionIdForCountry(countrySlug: string | undefined): string | undefined {
  return countrySlug ? portalCountryMap[countrySlug]?.primaryRegionId : undefined;
}

/** Alte travianet-IDs (cntry/rgn) → specials-Region, damit alte Links weiter funktionieren. */
export function buildLegacyIdMap(): { region: Record<string, string>; country: Record<string, string> } {
  const region: Record<string, string> = {};
  const country: Record<string, string> = {};
  const tRegions = travianetData.regionMap as Record<string, { cntry: string; rgn: string }>;
  const tCountries = travianetData.countryMap as Record<string, string>;
  for (const [slug, ref] of Object.entries(tRegions)) {
    const sid = specialsRegionIdForRegion(slug);
    if (sid && ref.rgn && !region[ref.rgn]) region[ref.rgn] = sid;
    if (sid && ref.cntry && !ref.rgn && !country[ref.cntry]) country[ref.cntry] = sid;
  }
  for (const [slug, id] of Object.entries(tCountries)) {
    const sid = specialsRegionIdForCountry(slug);
    if (sid && id && !country[id]) country[id] = sid;
  }
  return { region, country };
}

export const LEGACY_ID_MAP = buildLegacyIdMap();

// ---------- Hotelname → GIATA-ID ----------

function normName(s: string): string {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const giataByName = new Map<string, string>();
for (const h of (travelData as { hotels: Array<{ name: string; giataId?: string | number }> }).hotels || []) {
  if (h.giataId) giataByName.set(normName(h.name), String(h.giataId));
}
for (const h of (specialsLive as { hotels?: Array<{ hotel_name: string; giata_id: string }> }).hotels || []) {
  const k = normName(h.hotel_name);
  if (h.giata_id && !giataByName.has(k)) giataByName.set(k, String(h.giata_id));
}

export function giataIdForHotelName(name: string | undefined): string | undefined {
  return name ? giataByName.get(normName(name)) : undefined;
}

/** Kompakte Daten für Browser-Skripte (Suchmasken), die Links selbst bauen. */
export const SPECIALS_CLIENT_CONFIG = {
  jump: SPECIALS_JUMP,
  regionBySlug: Object.fromEntries(Object.entries(portalRegionMap).map(([k, v]) => [k, v.regionId])),
  regionByCountry: Object.fromEntries(Object.entries(portalCountryMap).map(([k, v]) => [k, v.primaryRegionId])),
  legacy: LEGACY_ID_MAP,
};
