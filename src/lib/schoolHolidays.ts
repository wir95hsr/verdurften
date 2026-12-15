/**
 * Schulferien 2026/27 und 2027 je Bundesland mit echten Datumsangaben (ISO, erster und letzter Ferientag).
 *
 * Quellen (geprüft am 15.12.2026):
 * - Weihnachten 2026/27 bis Sommer 2027: Ferienkalender der Kultusministerkonferenz
 *   https://www.kmk.org/service/ferienregelung/ferienkalender.html (Stand 09.10.2025)
 * - Herbst 2027 und Weihnachten 2027/28: Länderbeschlüsse, abgeglichen mit
 *   smart-rechner.de und schulferienplaner.de
 * Einzelne bewegliche Ferientage und Brückentage sind nicht enthalten.
 */

export type StateCode =
  | 'BW' | 'BY' | 'BE' | 'BB' | 'HB' | 'HH' | 'HE' | 'MV'
  | 'NI' | 'NW' | 'RP' | 'SL' | 'SN' | 'ST' | 'SH' | 'TH';

export interface FederalState {
  code: StateCode;
  slug: string;
  name: string;
  /** Größte Flughäfen in der Nähe (für Texte und Links) */
  airports: string[];
}

export const FEDERAL_STATES: FederalState[] = [
  { code: 'BW', slug: 'baden-wuerttemberg', name: 'Baden-Württemberg', airports: ['Stuttgart', 'Karlsruhe/Baden-Baden', 'Friedrichshafen'] },
  { code: 'BY', slug: 'bayern', name: 'Bayern', airports: ['München', 'Nürnberg', 'Memmingen'] },
  { code: 'BE', slug: 'berlin', name: 'Berlin', airports: ['Berlin'] },
  { code: 'BB', slug: 'brandenburg', name: 'Brandenburg', airports: ['Berlin'] },
  { code: 'HB', slug: 'bremen', name: 'Bremen', airports: ['Bremen', 'Hamburg'] },
  { code: 'HH', slug: 'hamburg', name: 'Hamburg', airports: ['Hamburg'] },
  { code: 'HE', slug: 'hessen', name: 'Hessen', airports: ['Frankfurt', 'Kassel'] },
  { code: 'MV', slug: 'mecklenburg-vorpommern', name: 'Mecklenburg-Vorpommern', airports: ['Rostock', 'Hamburg', 'Berlin'] },
  { code: 'NI', slug: 'niedersachsen', name: 'Niedersachsen', airports: ['Hannover', 'Bremen', 'Hamburg'] },
  { code: 'NW', slug: 'nordrhein-westfalen', name: 'Nordrhein-Westfalen', airports: ['Düsseldorf', 'Köln/Bonn', 'Dortmund', 'Münster/Osnabrück', 'Paderborn'] },
  { code: 'RP', slug: 'rheinland-pfalz', name: 'Rheinland-Pfalz', airports: ['Frankfurt', 'Frankfurt-Hahn', 'Köln/Bonn'] },
  { code: 'SL', slug: 'saarland', name: 'Saarland', airports: ['Saarbrücken', 'Frankfurt'] },
  { code: 'SN', slug: 'sachsen', name: 'Sachsen', airports: ['Leipzig/Halle', 'Dresden'] },
  { code: 'ST', slug: 'sachsen-anhalt', name: 'Sachsen-Anhalt', airports: ['Leipzig/Halle'] },
  { code: 'SH', slug: 'schleswig-holstein', name: 'Schleswig-Holstein', airports: ['Hamburg'] },
  { code: 'TH', slug: 'thueringen', name: 'Thüringen', airports: ['Erfurt-Weimar', 'Leipzig/Halle'] },
];

export type HolidayKind = 'weihnachtsferien' | 'winterferien' | 'osterferien' | 'pfingstferien' | 'sommerferien' | 'herbstferien';

export interface HolidayPeriodDef {
  /** URL-Teil, z. B. herbstferien-2027 */
  key: string;
  kind: HolidayKind;
  label: string;
  /** Zeile je Bundesland: [erster Tag, letzter Tag] oder null (keine Ferien) */
  dates: Record<StateCode, [string, string] | null>;
}

export const HOLIDAY_PERIODS: HolidayPeriodDef[] = [
  {
    key: 'weihnachtsferien-2026',
    kind: 'weihnachtsferien',
    label: 'Weihnachtsferien 2026/27',
    dates: {
      BW: ['2026-12-23', '2027-01-09'], BY: ['2026-12-24', '2027-01-08'], BE: ['2026-12-23', '2027-01-02'],
      BB: ['2026-12-23', '2027-01-02'], HB: ['2026-12-23', '2027-01-09'], HH: ['2026-12-21', '2027-01-01'],
      HE: ['2026-12-23', '2027-01-12'], MV: ['2026-12-21', '2027-01-02'], NI: ['2026-12-23', '2027-01-09'],
      NW: ['2026-12-23', '2027-01-06'], RP: ['2026-12-23', '2027-01-08'], SL: ['2026-12-21', '2026-12-31'],
      SN: ['2026-12-23', '2027-01-02'], ST: ['2026-12-21', '2027-01-02'], SH: ['2026-12-21', '2027-01-06'],
      TH: ['2026-12-23', '2027-01-02'],
    },
  },
  {
    key: 'winterferien-2027',
    kind: 'winterferien',
    label: 'Winterferien 2027',
    dates: {
      BW: null, BY: ['2027-02-08', '2027-02-12'], BE: ['2027-02-01', '2027-02-06'],
      BB: ['2027-02-01', '2027-02-06'], HB: ['2027-02-01', '2027-02-02'], HH: ['2027-01-29', '2027-01-29'],
      HE: null, MV: ['2027-02-08', '2027-02-19'], NI: ['2027-02-01', '2027-02-02'],
      NW: null, RP: null, SL: ['2027-02-08', '2027-02-12'],
      SN: ['2027-02-08', '2027-02-19'], ST: ['2027-02-01', '2027-02-06'], SH: null,
      TH: ['2027-02-01', '2027-02-06'],
    },
  },
  {
    key: 'osterferien-2027',
    kind: 'osterferien',
    label: 'Osterferien 2027',
    dates: {
      BW: ['2027-03-30', '2027-04-03'], BY: ['2027-03-22', '2027-04-02'], BE: ['2027-03-22', '2027-04-02'],
      BB: ['2027-03-22', '2027-04-03'], HB: ['2027-03-22', '2027-04-03'], HH: ['2027-03-01', '2027-03-12'],
      HE: ['2027-03-22', '2027-04-02'], MV: ['2027-03-24', '2027-04-02'], NI: ['2027-03-22', '2027-04-03'],
      NW: ['2027-03-22', '2027-04-03'], RP: ['2027-03-22', '2027-04-02'], SL: ['2027-03-30', '2027-04-09'],
      SN: ['2027-03-26', '2027-04-02'], ST: ['2027-03-22', '2027-03-27'], SH: ['2027-03-30', '2027-04-10'],
      TH: ['2027-03-22', '2027-04-03'],
    },
  },
  {
    key: 'pfingstferien-2027',
    kind: 'pfingstferien',
    label: 'Pfingstferien 2027',
    dates: {
      BW: ['2027-05-18', '2027-05-29'], BY: ['2027-05-18', '2027-05-28'], BE: ['2027-05-18', '2027-05-19'],
      BB: ['2027-05-18', '2027-05-18'], HB: ['2027-05-18', '2027-05-18'], HH: ['2027-05-07', '2027-05-14'],
      HE: null, MV: ['2027-05-14', '2027-05-18'], NI: ['2027-05-18', '2027-05-18'],
      NW: ['2027-05-18', '2027-05-18'], RP: null, SL: null,
      SN: ['2027-05-15', '2027-05-18'], ST: ['2027-05-15', '2027-05-22'], SH: ['2027-05-07', '2027-05-07'],
      TH: ['2027-05-07', '2027-05-07'],
    },
  },
  {
    key: 'sommerferien-2027',
    kind: 'sommerferien',
    label: 'Sommerferien 2027',
    dates: {
      BW: ['2027-07-29', '2027-09-11'], BY: ['2027-08-02', '2027-09-13'], BE: ['2027-07-01', '2027-08-14'],
      BB: ['2027-07-01', '2027-08-14'], HB: ['2027-07-08', '2027-08-18'], HH: ['2027-07-01', '2027-08-11'],
      HE: ['2027-06-28', '2027-08-06'], MV: ['2027-07-05', '2027-08-14'], NI: ['2027-07-08', '2027-08-18'],
      NW: ['2027-07-19', '2027-08-31'], RP: ['2027-06-28', '2027-08-06'], SL: ['2027-06-28', '2027-08-06'],
      SN: ['2027-07-10', '2027-08-20'], ST: ['2027-07-10', '2027-08-20'], SH: ['2027-07-03', '2027-08-14'],
      TH: ['2027-07-10', '2027-08-20'],
    },
  },
  {
    key: 'herbstferien-2027',
    kind: 'herbstferien',
    label: 'Herbstferien 2027',
    dates: {
      BW: ['2027-11-02', '2027-11-06'], BY: ['2027-11-02', '2027-11-05'], BE: ['2027-10-11', '2027-10-23'],
      BB: ['2027-10-11', '2027-10-23'], HB: ['2027-10-18', '2027-10-30'], HH: ['2027-10-11', '2027-10-22'],
      HE: ['2027-10-04', '2027-10-16'], MV: ['2027-10-14', '2027-10-23'], NI: ['2027-10-16', '2027-10-30'],
      NW: ['2027-10-23', '2027-11-06'], RP: ['2027-10-04', '2027-10-15'], SL: ['2027-10-04', '2027-10-15'],
      SN: ['2027-10-11', '2027-10-23'], ST: ['2027-10-18', '2027-10-23'], SH: ['2027-10-11', '2027-10-23'],
      TH: ['2027-10-09', '2027-10-23'],
    },
  },
  {
    key: 'weihnachtsferien-2027',
    kind: 'weihnachtsferien',
    label: 'Weihnachtsferien 2027/28',
    dates: {
      BW: ['2027-12-23', '2028-01-08'], BY: ['2027-12-24', '2028-01-07'], BE: ['2027-12-22', '2027-12-31'],
      BB: ['2027-12-23', '2027-12-31'], HB: ['2027-12-23', '2028-01-08'], HH: ['2027-12-20', '2027-12-31'],
      HE: ['2027-12-23', '2028-01-11'], MV: ['2027-12-22', '2028-01-04'], NI: ['2027-12-23', '2028-01-08'],
      NW: ['2027-12-24', '2028-01-08'], RP: ['2027-12-23', '2028-01-07'], SL: ['2027-12-20', '2027-12-31'],
      SN: ['2027-12-23', '2028-01-01'], ST: ['2027-12-20', '2027-12-31'], SH: ['2027-12-23', '2028-01-08'],
      TH: ['2027-12-23', '2027-12-31'],
    },
  },
];

/** Ab so vielen Tagen lohnt eine eigene Seite mit Reisezielen (eine Woche Urlaub muss reinpassen). */
export const MIN_TRIP_DAYS = 5;

export interface StateHoliday {
  state: FederalState;
  period: HolidayPeriodDef;
  start: string;
  end: string;
  days: number;
  /** Reisemonate (YYYY-MM), die der Zeitraum berührt */
  months: string[];
  url: string;
}

const DAY_MS = 86400000;

function isoToUtc(iso: string): number {
  return Date.parse(`${iso}T00:00:00Z`);
}

export function daysBetweenInclusive(start: string, end: string): number {
  return Math.round((isoToUtc(end) - isoToUtc(start)) / DAY_MS) + 1;
}

export function monthsInRange(start: string, end: string): string[] {
  const out: string[] = [];
  let y = Number(start.slice(0, 4));
  let m = Number(start.slice(5, 7));
  const endKey = end.slice(0, 7);
  for (let i = 0; i < 24; i++) {
    const key = `${y}-${String(m).padStart(2, '0')}`;
    out.push(key);
    if (key === endKey) break;
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return out;
}

/** "23.12.2026" */
export function formatIsoDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

/** "23.12. – 06.01.2027" */
export function formatRange(start: string, end: string): string {
  if (start === end) return formatIsoDate(start);
  const [sy, sm, sd] = start.split('-');
  const sameYear = sy === end.slice(0, 4);
  return `${sd}.${sm}.${sameYear ? '' : sy} – ${formatIsoDate(end)}`;
}

const MONTH_NAMES = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

/** "2027-10" -> "Oktober 2027" */
export function formatMonth(key: string): string {
  const [y, m] = key.split('-');
  return `${MONTH_NAMES[Number(m) - 1]} ${y}`;
}

export function getStateBySlug(slug: string): FederalState | undefined {
  return FEDERAL_STATES.find((s) => s.slug === slug);
}

export function getPeriodByKey(key: string): HolidayPeriodDef | undefined {
  return HOLIDAY_PERIODS.find((p) => p.key === key);
}

export function getStateHoliday(state: FederalState, period: HolidayPeriodDef): StateHoliday | undefined {
  const range = period.dates[state.code];
  if (!range) return undefined;
  const [start, end] = range;
  return {
    state,
    period,
    start,
    end,
    days: daysBetweenInclusive(start, end),
    months: monthsInRange(start, end),
    url: `/ferien/${state.slug}/${period.key}/`,
  };
}

export function getStateHolidays(state: FederalState): StateHoliday[] {
  return HOLIDAY_PERIODS.map((p) => getStateHoliday(state, p)).filter((h): h is StateHoliday => Boolean(h));
}

/** Ferien, die heute oder später enden */
export function isUpcoming(h: { end: string }, todayIso: string): boolean {
  return h.end >= todayIso;
}

export function isTripHoliday(h: StateHoliday): boolean {
  return h.days >= MIN_TRIP_DAYS;
}

/** Alle Kombinationen Bundesland × Ferien, für die eine eigene Seite existiert */
export function getAllTripHolidayPages(): StateHoliday[] {
  const out: StateHoliday[] = [];
  for (const state of FEDERAL_STATES) {
    for (const h of getStateHolidays(state)) {
      if (isTripHoliday(h)) out.push(h);
    }
  }
  return out;
}

/** Tage bis zum Ferienbeginn (negativ = läuft schon) */
export function daysUntil(startIso: string, todayIso: string): number {
  return Math.round((isoToUtc(startIso) - isoToUtc(todayIso)) / DAY_MS);
}
