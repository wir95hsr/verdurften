export const SPECIALS_AGENT_ID = '993296';
export const SPECIALS_PACKAGE_BASE_URL = `https://b2b.specials.de/index/jump/119/2780/${SPECIALS_AGENT_ID}/`;
export const SPECIALS_HOTEL_ONLY_BASE_URL = `https://b2b.specials.de/index/jump/124/2818/${SPECIALS_AGENT_ID}/`;

export type SpecialsBoardCode = 'AI' | 'HP' | 'UF' | 'VP' | 'OV' | '';

export interface SpecialsIbeParams {
  /** 'package' = Pauschalreise (119/2780/993296), 'hotel' = Nur-Hotel (124/2818/993296) */
  mode?: 'package' | 'hotel';
  /** IATA-Abflughäfen, z. B. "FRA,MUC,DUS" oder ["FRA", "MUC"] */
  departures?: string | string[];
  countryId?: string | number;
  regionId?: string | number;
  cityId?: string | number;
  giataId?: string | number;
  /** Frühestes Hinreisedatum im Format DD.MM.YYYY (Standard: heute + 14 Tage) */
  from?: string;
  /** Spätestes Rückreisedatum im Format DD.MM.YYYY (Standard: heute + 42 Tage) */
  to?: string;
  /** Reisedauer z. B. "7-7", "5-8", "14-14" */
  duration?: string;
  /** Anzahl Erwachsene (Standard: 2) */
  adults?: number;
  /** Verpflegungscode: AI (All Inclusive), HP (Halbpension), UF (Frühstück), VP (Vollpension) */
  boardCode?: SpecialsBoardCode | string;
  /** Mindest-Hotelkategorie (Sterne, z. B. 4 oder 5) */
  category?: number | string;
  /** Maximalpreis p. P. in Euro */
  maxPrice?: number | string;
  /** Mindest-Weiterempfehlungsrate (HolidayCheck %, z. B. 80 oder 85) */
  minRecommrate?: number | string;
  /** Specials.de Keyword-Filter: ado (Adults Only), chf (Familien), bea (Strand), wel (Wellness), clb (Club), wsl (Wasserrutschen) */
  keywords?: string | string[];
}

export function formatSpecialsDate(date: Date): string {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

export function getDefaultSpecialsDateRange(offsetFromDays = 14, offsetToDays = 42): {
  from: string;
  to: string;
} {
  const now = new Date();
  const fromDate = new Date(now.getTime() + offsetFromDays * 86400000);
  const toDate = new Date(now.getTime() + offsetToDays * 86400000);
  return {
    from: formatSpecialsDate(fromDate),
    to: formatSpecialsDate(toDate),
  };
}

export function buildSpecialsIbeUrl(params: SpecialsIbeParams = {}): string {
  const baseUrl =
    params.mode === 'hotel' ? SPECIALS_HOTEL_ONLY_BASE_URL : SPECIALS_PACKAGE_BASE_URL;

  const defaults = getDefaultSpecialsDateRange(14, 42);
  const query = new URLSearchParams();

  if (params.mode !== 'hotel' && params.departures) {
    const dep = Array.isArray(params.departures)
      ? params.departures.map((d) => d.trim().toUpperCase()).filter(Boolean).join(',')
      : String(params.departures).trim().toUpperCase();
    if (dep) query.set('departures', dep);
  }

  if (params.countryId !== undefined && String(params.countryId).trim() !== '') {
    query.set('countryId', String(params.countryId).trim());
  }
  if (params.regionId !== undefined && String(params.regionId).trim() !== '') {
    query.set('regionId', String(params.regionId).trim());
  }
  if (params.cityId !== undefined && String(params.cityId).trim() !== '') {
    query.set('cityId', String(params.cityId).trim());
  }
  if (params.giataId !== undefined && String(params.giataId).trim() !== '') {
    query.set('giataId', String(params.giataId).trim());
  }

  query.set('from', (params.from && params.from.trim()) || defaults.from);
  query.set('to', (params.to && params.to.trim()) || defaults.to);
  query.set('duration', (params.duration && params.duration.trim()) || '7-7');
  query.set('adults', String(params.adults && params.adults > 0 ? params.adults : 2));

  if (params.boardCode && String(params.boardCode).trim() !== '') {
    query.set('boardCode', String(params.boardCode).trim().toUpperCase());
  }
  if (params.category !== undefined && String(params.category).trim() !== '') {
    query.set('category', String(params.category).trim());
  }
  if (params.maxPrice !== undefined && Number(params.maxPrice) > 0) {
    query.set('maxPrice', String(Math.round(Number(params.maxPrice))));
  }
  if (params.minRecommrate !== undefined && Number(params.minRecommrate) > 0) {
    query.set('minRecommrate', String(Math.round(Number(params.minRecommrate))));
  }
  if (params.keywords) {
    const kw = Array.isArray(params.keywords)
      ? params.keywords.map((k) => k.trim().toLowerCase()).filter(Boolean).join(',')
      : String(params.keywords).trim().toLowerCase();
    if (kw) query.set('keywords', kw);
  }

  return `${baseUrl}?${query.toString()}`;
}

export const AIRPORT_NAME_TO_IATA: Record<string, string> = {
  frankfurt: 'FRA',
  muenchen: 'MUC',
  münchen: 'MUC',
  duesseldorf: 'DUS',
  düsseldorf: 'DUS',
  berlin: 'BER',
  hamburg: 'HAM',
  leipzig: 'LEJ',
  koeln: 'CGN',
  köln: 'CGN',
  'köln/bonn': 'CGN',
  'koeln-bonn': 'CGN',
  stuttgart: 'STR',
  hannover: 'HAJ',
  nuernberg: 'NUE',
  nürnberg: 'NUE',
  bremen: 'BRE',
  dortmund: 'DTM',
  dresden: 'DRS',
  muenster: 'FMO',
  münster: 'FMO',
  'münster/osnabrück': 'FMO',
  paderborn: 'PAD',
  wien: 'VIE',
  zuerich: 'ZRH',
  zürich: 'ZRH',
};

export function mapAirportNameToIata(input: string): string {
  const clean = String(input || '').trim();
  if (!clean) return '';
  if (/^[A-Z]{3}(,[A-Z]{3})*$/i.test(clean)) return clean.toUpperCase();
  const key = clean.toLowerCase();
  return AIRPORT_NAME_TO_IATA[key] ?? '';
}

export function mapBoardLabelToCode(board: string): SpecialsBoardCode {
  const clean = String(board || '').trim().toLowerCase();
  if (!clean) return '';
  if (clean === 'ai' || clean.includes('all inclusive')) return 'AI';
  if (clean === 'vp' || clean.includes('vollpension')) return 'VP';
  if (clean === 'hp' || clean.includes('halbpension')) return 'HP';
  if (clean === 'uf' || clean.includes('frühstück') || clean.includes('fruehstueck')) return 'UF';
  if (clean === 'ov' || clean.includes('ohne')) return 'OV';
  return '';
}

export function mapDaysToSpecialsDuration(days: string | number): string {
  const raw = String(days || '').trim();
  if (!raw) return '7-7';
  if (/^\d+-\d+$/.test(raw)) return raw;
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return '7-7';
  if (n <= 4) return '3-5';
  if (n === 5) return '5-7';
  if (n === 7) return '7-7';
  if (n === 10) return '9-11';
  if (n >= 14) return '14-14';
  return `${n}-${n}`;
}
