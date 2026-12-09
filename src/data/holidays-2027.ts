import type { DealCategory } from '@/types/deal';

export type BundeslandCode =
  | 'all'
  | 'BW'
  | 'BY'
  | 'BE'
  | 'BB'
  | 'HB'
  | 'HH'
  | 'HE'
  | 'MV'
  | 'NI'
  | 'NW'
  | 'RP'
  | 'SL'
  | 'SN'
  | 'ST'
  | 'SH'
  | 'TH';

export interface BundeslandInfo {
  code: BundeslandCode;
  name: string;
  shortName: string;
}

export const BUNDESLAENDER: BundeslandInfo[] = [
  { code: 'all', name: 'Alle / Bundeseinheitlich', shortName: 'Alle' },
  { code: 'BW', name: 'Baden-Württemberg', shortName: 'BW' },
  { code: 'BY', name: 'Bayern', shortName: 'BY' },
  { code: 'BE', name: 'Berlin', shortName: 'BE' },
  { code: 'BB', name: 'Brandenburg', shortName: 'BB' },
  { code: 'HB', name: 'Bremen', shortName: 'HB' },
  { code: 'HH', name: 'Hamburg', shortName: 'HH' },
  { code: 'HE', name: 'Hessen', shortName: 'HE' },
  { code: 'MV', name: 'Mecklenburg-Vorpommern', shortName: 'MV' },
  { code: 'NI', name: 'Niedersachsen', shortName: 'NI' },
  { code: 'NW', name: 'Nordrhein-Westfalen', shortName: 'NW' },
  { code: 'RP', name: 'Rheinland-Pfalz', shortName: 'RP' },
  { code: 'SL', name: 'Saarland', shortName: 'SL' },
  { code: 'SN', name: 'Sachsen', shortName: 'SN' },
  { code: 'ST', name: 'Sachsen-Anhalt', shortName: 'ST' },
  { code: 'SH', name: 'Schleswig-Holstein', shortName: 'SH' },
  { code: 'TH', name: 'Thüringen', shortName: 'TH' },
];

export interface Holiday2027 {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
  states: 'all' | Exclude<BundeslandCode, 'all'>[];
}

export const HOLIDAYS_2027: Holiday2027[] = [
  { id: 'neujahr-2027', date: '2027-01-01', name: 'Neujahr', states: 'all' },
  { id: 'heilige-drei-koenige-2027', date: '2027-01-06', name: 'Heilige Drei Könige', states: ['BW', 'BY', 'ST'] },
  { id: 'frauentag-2027', date: '2027-03-08', name: 'Internationaler Frauentag', states: ['BE', 'MV'] },
  { id: 'karfreitag-2027', date: '2027-03-26', name: 'Karfreitag', states: 'all' },
  { id: 'ostersonntag-2027', date: '2027-03-28', name: 'Ostersonntag', states: ['BB'] },
  { id: 'ostermontag-2027', date: '2027-03-29', name: 'Ostermontag', states: 'all' },
  { id: 'tag-der-arbeit-2027', date: '2027-05-01', name: 'Tag der Arbeit', states: 'all' },
  { id: 'christi-himmelfahrt-2027', date: '2027-05-06', name: 'Christi Himmelfahrt', states: 'all' },
  { id: 'pfingstsonntag-2027', date: '2027-05-16', name: 'Pfingstsonntag', states: ['BB'] },
  { id: 'pfingstmontag-2027', date: '2027-05-17', name: 'Pfingstmontag', states: 'all' },
  { id: 'fronleichnam-2027', date: '2027-05-27', name: 'Fronleichnam', states: ['BW', 'BY', 'HE', 'NW', 'RP', 'SL'] },
  { id: 'mariae-himmelfahrt-2027', date: '2027-08-15', name: 'Mariä Himmelfahrt', states: ['SL', 'BY'] },
  { id: 'weltkindertag-2027', date: '2027-09-20', name: 'Weltkindertag', states: ['TH'] },
  { id: 'tag-der-einheit-2027', date: '2027-10-03', name: 'Tag der Deutschen Einheit', states: 'all' },
  {
    id: 'reformationstag-2027',
    date: '2027-10-31',
    name: 'Reformationstag',
    states: ['BB', 'HB', 'HH', 'MV', 'NI', 'SN', 'ST', 'SH', 'TH'],
  },
  { id: 'allerheiligen-2027', date: '2027-11-01', name: 'Allerheiligen', states: ['BW', 'BY', 'NW', 'RP', 'SL'] },
  { id: 'buss-und-bettag-2027', date: '2027-11-17', name: 'Buß- und Bettag', states: ['SN'] },
  { id: 'weihnachten-1-2027', date: '2027-12-25', name: '1. Weihnachtstag', states: 'all' },
  { id: 'weihnachten-2-2027', date: '2027-12-26', name: '2. Weihnachtstag', states: 'all' },
  { id: 'neujahr-2028', date: '2028-01-01', name: 'Neujahr 2028', states: 'all' },
];

export type CalendarDayType = 'holiday' | 'bridge' | 'weekend';

export interface BridgeCalendarDay {
  date: string; // YYYY-MM-DD
  weekdayShort: string;
  dayNumber: number;
  monthShort: string;
  type: CalendarDayType;
  label?: string;
}

export interface BridgeOpportunity {
  id: string;
  title: string;
  subtitle: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  dateRangeLabel: string;
  vacationDaysCount: number;
  totalFreeDays: number;
  leverageLabel: string;
  nights: number;
  bridgeDates: string[];
  bridgeDateLabels: string[];
  specialsFromDate: string; // DD.MM.YYYY
  specialsToDate: string; // DD.MM.YYYY
  recommendedCategories: DealCategory[];
  states: 'all' | Exclude<BundeslandCode, 'all'>[];
  days: BridgeCalendarDay[];
}

interface BridgeTemplate {
  id: string;
  title: string;
  subtitle: string;
  startDate: string;
  endDate: string;
  bridgeDates: string[];
  recommendedCategories: DealCategory[];
  states: 'all' | Exclude<BundeslandCode, 'all'>[];
}

const BRIDGE_TEMPLATES_2027: BridgeTemplate[] = [
  {
    id: 'neujahr-2027',
    title: 'Neujahr 2027',
    subtitle: 'Perfekter Jahresstart ohne oder mit wenig Urlaubstagen',
    startDate: '2027-01-01',
    endDate: '2027-01-03',
    bridgeDates: [],
    recommendedCategories: ['wellness', 'berge', 'staedtetrip'],
    states: 'all',
  },
  {
    id: 'heilige-drei-koenige-2027',
    title: 'Heilige Drei Könige',
    subtitle: 'Mit 2 Brückentagen in die Neujahrs-Auszeit starten',
    startDate: '2027-01-01',
    endDate: '2027-01-06',
    bridgeDates: ['2027-01-04', '2027-01-05'],
    recommendedCategories: ['berge', 'wellness', 'staedtetrip'],
    states: ['BW', 'BY', 'ST'],
  },
  {
    id: 'frauentag-2027',
    title: 'Internationaler Frauentag',
    subtitle: '4 Urlaubstage rund um den Feiertag für 9 Tage Auszeit',
    startDate: '2027-03-06',
    endDate: '2027-03-14',
    bridgeDates: ['2027-03-09', '2027-03-10', '2027-03-11', '2027-03-12'],
    recommendedCategories: ['strand', 'staedtetrip', 'wellness'],
    states: ['BE', 'MV'],
  },
  {
    id: 'ostern-2027',
    title: 'Ostern (Vor- oder Nachosterwoche)',
    subtitle: 'Mit 4 Urlaubstagen auf 10 freie Tage am Stück verdoppeln',
    startDate: '2027-03-26',
    endDate: '2027-04-04',
    bridgeDates: ['2027-03-30', '2027-03-31', '2027-04-01', '2027-04-02'],
    recommendedCategories: ['strand', 'staedtetrip', 'wellness'],
    states: 'all',
  },
  {
    id: 'christi-himmelfahrt-2027',
    title: 'Christi Himmelfahrt',
    subtitle: 'Der Klassiker: nur den Freitag nehmen und 4 Tage verreisen',
    startDate: '2027-05-06',
    endDate: '2027-05-09',
    bridgeDates: ['2027-05-07'],
    recommendedCategories: ['staedtetrip', 'wellness', 'strand'],
    states: 'all',
  },
  {
    id: 'pfingsten-2027',
    title: 'Pfingsten verlängern',
    subtitle: '4 Urlaubstage nach Pfingstmontag für 9 Tage Frühsommer',
    startDate: '2027-05-15',
    endDate: '2027-05-23',
    bridgeDates: ['2027-05-18', '2027-05-19', '2027-05-20', '2027-05-21'],
    recommendedCategories: ['strand', 'wellness', 'berge'],
    states: 'all',
  },
  {
    id: 'fronleichnam-2027',
    title: 'Fronleichnam',
    subtitle: '1 Brückentag am Freitag für ein langes Sonnen-Wochenende',
    startDate: '2027-05-27',
    endDate: '2027-05-30',
    bridgeDates: ['2027-05-28'],
    recommendedCategories: ['strand', 'staedtetrip', 'wellness'],
    states: ['BW', 'BY', 'HE', 'NW', 'RP', 'SL'],
  },
  {
    id: 'weltkindertag-2027',
    title: 'Weltkindertag',
    subtitle: '4 Urlaubstage nach dem Feiertag für 9 Tage Spätsommer',
    startDate: '2027-09-18',
    endDate: '2027-09-26',
    bridgeDates: ['2027-09-21', '2027-09-22', '2027-09-23', '2027-09-24'],
    recommendedCategories: ['strand', 'berge', 'wellness'],
    states: ['TH'],
  },
  {
    id: 'allerheiligen-2027',
    title: 'Allerheiligen-Woche',
    subtitle: 'Allerheiligen fällt auf Montag: 4 Urlaubstage → 9 Tage frei',
    startDate: '2027-10-30',
    endDate: '2027-11-07',
    bridgeDates: ['2027-11-02', '2027-11-03', '2027-11-04', '2027-11-05'],
    recommendedCategories: ['wellness', 'strand', 'staedtetrip'],
    states: ['BW', 'BY', 'NW', 'RP', 'SL'],
  },
  {
    id: 'buss-und-bettag-2027',
    title: 'Buß- und Bettag',
    subtitle: 'Mittwochs-Feiertag: mit 2 Urlaubstagen 5 Tage durchatmen',
    startDate: '2027-11-17',
    endDate: '2027-11-21',
    bridgeDates: ['2027-11-18', '2027-11-19'],
    recommendedCategories: ['wellness', 'staedtetrip', 'berge'],
    states: ['SN'],
  },
  {
    id: 'weihnachten-neujahr-2027',
    title: 'Weihnachten & Silvester',
    subtitle: 'Zwischen den Jahren: 5 Urlaubstage für 9 Tage über den Jahreswechsel',
    startDate: '2027-12-25',
    endDate: '2028-01-02',
    bridgeDates: ['2027-12-27', '2027-12-28', '2027-12-29', '2027-12-30', '2027-12-31'],
    recommendedCategories: ['wellness', 'berge', 'strand'],
    states: 'all',
  },
];

const WEEKDAYS_SHORT = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'] as const;
const MONTHS_SHORT = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'] as const;
const MONTHS_LONG = [
  'Januar',
  'Februar',
  'März',
  'April',
  'Mai',
  'Juni',
  'Juli',
  'August',
  'September',
  'Oktober',
  'November',
  'Dezember',
] as const;

function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function toIsoDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function toSpecialsDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

function formatGermanShortDate(iso: string): string {
  const dt = parseIsoDate(iso);
  return `${dt.getUTCDate()}. ${MONTHS_SHORT[dt.getUTCMonth()]}`;
}

function formatDateRangeLabel(startIso: string, endIso: string): string {
  const start = parseIsoDate(startIso);
  const end = parseIsoDate(endIso);
  const startYear = start.getUTCFullYear();
  const endYear = end.getUTCFullYear();

  if (startYear === endYear) {
    return `${start.getUTCDate()}. ${MONTHS_LONG[start.getUTCMonth()]} – ${end.getUTCDate()}. ${MONTHS_LONG[end.getUTCMonth()]} ${endYear}`;
  }
  return `${start.getUTCDate()}. ${MONTHS_LONG[start.getUTCMonth()]} ${startYear} – ${end.getUTCDate()}. ${MONTHS_LONG[end.getUTCMonth()]} ${endYear}`;
}

function getHolidayMapForState(state: BundeslandCode): Map<string, Holiday2027> {
  const map = new Map<string, Holiday2027>();
  for (const holiday of HOLIDAYS_2027) {
    if (holiday.states === 'all' || (state !== 'all' && holiday.states.includes(state))) {
      map.set(holiday.date, holiday);
    }
  }
  return map;
}

export function getBridgeOpportunitiesForState(state: BundeslandCode): BridgeOpportunity[] {
  const holidayMap = getHolidayMapForState(state);

  return BRIDGE_TEMPLATES_2027.filter((tpl) => {
    if (tpl.states === 'all') return true;
    if (state === 'all') return false;
    return tpl.states.includes(state);
  }).map((tpl) => {
    const bridgeSet = new Set(tpl.bridgeDates);
    const days: BridgeCalendarDay[] = [];
    const cursor = parseIsoDate(tpl.startDate);
    const end = parseIsoDate(tpl.endDate);

    while (cursor.getTime() <= end.getTime()) {
      const iso = toIsoDate(cursor);
      const weekday = cursor.getUTCDay();
      const holiday = holidayMap.get(iso);

      let type: CalendarDayType = 'weekend';
      let label: string | undefined;

      if (holiday) {
        type = 'holiday';
        label = holiday.name;
      } else if (bridgeSet.has(iso)) {
        type = 'bridge';
        label = 'Urlaubstag';
      } else if (weekday === 0 || weekday === 6) {
        type = 'weekend';
        label = 'Wochenende';
      }

      days.push({
        date: iso,
        weekdayShort: WEEKDAYS_SHORT[weekday],
        dayNumber: cursor.getUTCDate(),
        monthShort: MONTHS_SHORT[cursor.getUTCMonth()],
        type,
        label,
      });

      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }

    const totalFreeDays = days.length;
    const vacationDaysCount = tpl.bridgeDates.length;
    const leverageLabel =
      vacationDaysCount === 0
        ? `0 Urlaubstage → ${totalFreeDays} Tage frei`
        : vacationDaysCount === 1
          ? `1 Urlaubstag einsetzen → ${totalFreeDays} Tage frei`
          : `${vacationDaysCount} Urlaubstage → ${totalFreeDays} Tage frei`;

    return {
      id: tpl.id,
      title: tpl.title,
      subtitle: tpl.subtitle,
      startDate: tpl.startDate,
      endDate: tpl.endDate,
      dateRangeLabel: formatDateRangeLabel(tpl.startDate, tpl.endDate),
      vacationDaysCount,
      totalFreeDays,
      leverageLabel,
      nights: Math.max(2, totalFreeDays - 1),
      bridgeDates: tpl.bridgeDates,
      bridgeDateLabels: tpl.bridgeDates.map(formatGermanShortDate),
      specialsFromDate: toSpecialsDate(tpl.startDate),
      specialsToDate: toSpecialsDate(tpl.endDate),
      recommendedCategories: tpl.recommendedCategories,
      states: tpl.states,
      days,
    };
  });
}

export function getBundeslandInfo(code?: string | null): BundeslandInfo {
  const normalized = (code || '').toUpperCase();
  return BUNDESLAENDER.find((b) => b.code === normalized) ?? BUNDESLAENDER[0];
}
