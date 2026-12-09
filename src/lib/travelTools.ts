import { countries, getAllSeoDestinations, regions, type Country, type SeoDestination } from './travel';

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

export const BUNDESLAENDER: { code: BundeslandCode; name: string }[] = [
  { code: 'all', name: 'Alle / Bundeseinheitlich' },
  { code: 'BW', name: 'Baden-Württemberg' },
  { code: 'BY', name: 'Bayern' },
  { code: 'BE', name: 'Berlin' },
  { code: 'BB', name: 'Brandenburg' },
  { code: 'HB', name: 'Bremen' },
  { code: 'HH', name: 'Hamburg' },
  { code: 'HE', name: 'Hessen' },
  { code: 'MV', name: 'Mecklenburg-Vorpommern' },
  { code: 'NI', name: 'Niedersachsen' },
  { code: 'NW', name: 'Nordrhein-Westfalen' },
  { code: 'RP', name: 'Rheinland-Pfalz' },
  { code: 'SL', name: 'Saarland' },
  { code: 'SN', name: 'Sachsen' },
  { code: 'ST', name: 'Sachsen-Anhalt' },
  { code: 'SH', name: 'Schleswig-Holstein' },
  { code: 'TH', name: 'Thüringen' },
];

export interface BridgeDayItem {
  id: string;
  year: 2027 | 2028;
  title: string;
  dateRangeLabel: string;
  startDate: string;
  endDate: string;
  vacationDays: number;
  freeDays: number;
  bridgeDates: string[];
  states: 'all' | Exclude<BundeslandCode, 'all'>[];
  days: { label: string; num: string; type: 'holiday' | 'bridge' | 'weekend' }[];
}

export const BRIDGE_OPPORTUNITIES: BridgeDayItem[] = [
  {
    id: 'himmelfahrt-2027',
    year: 2027,
    title: 'Christi Himmelfahrt',
    dateRangeLabel: '6. Mai – 9. Mai 2027',
    startDate: '2027-05-06',
    endDate: '2027-05-09',
    vacationDays: 1,
    freeDays: 4,
    bridgeDates: ['7. Mai'],
    states: 'all',
    days: [
      { label: 'Do', num: '06', type: 'holiday' },
      { label: 'Fr', num: '07', type: 'bridge' },
      { label: 'Sa', num: '08', type: 'weekend' },
      { label: 'So', num: '09', type: 'weekend' },
    ],
  },
  {
    id: 'ostern-2027',
    year: 2027,
    title: 'Ostern verlängern',
    dateRangeLabel: '26. März – 4. April 2027',
    startDate: '2027-03-26',
    endDate: '2027-04-04',
    vacationDays: 4,
    freeDays: 10,
    bridgeDates: ['30. Mär', '31. Mär', '1. Apr', '2. Apr'],
    states: 'all',
    days: [
      { label: 'Fr', num: '26', type: 'holiday' },
      { label: 'Sa', num: '27', type: 'weekend' },
      { label: 'So', num: '28', type: 'weekend' },
      { label: 'Mo', num: '29', type: 'holiday' },
      { label: 'Di', num: '30', type: 'bridge' },
      { label: 'Mi', num: '31', type: 'bridge' },
      { label: 'Do', num: '01', type: 'bridge' },
      { label: 'Fr', num: '02', type: 'bridge' },
      { label: 'Sa', num: '03', type: 'weekend' },
      { label: 'So', num: '04', type: 'weekend' },
    ],
  },
  {
    id: 'pfingsten-2027',
    year: 2027,
    title: 'Pfingsten',
    dateRangeLabel: '15. Mai – 23. Mai 2027',
    startDate: '2027-05-15',
    endDate: '2027-05-23',
    vacationDays: 4,
    freeDays: 9,
    bridgeDates: ['18. Mai', '19. Mai', '20. Mai', '21. Mai'],
    states: 'all',
    days: [
      { label: 'Sa', num: '15', type: 'weekend' },
      { label: 'So', num: '16', type: 'weekend' },
      { label: 'Mo', num: '17', type: 'holiday' },
      { label: 'Di', num: '18', type: 'bridge' },
      { label: 'Mi', num: '19', type: 'bridge' },
      { label: 'Do', num: '20', type: 'bridge' },
      { label: 'Fr', num: '21', type: 'bridge' },
      { label: 'Sa', num: '22', type: 'weekend' },
      { label: 'So', num: '23', type: 'weekend' },
    ],
  },
  {
    id: 'fronleichnam-2027',
    year: 2027,
    title: 'Fronleichnam',
    dateRangeLabel: '27. Mai – 30. Mai 2027',
    startDate: '2027-05-27',
    endDate: '2027-05-30',
    vacationDays: 1,
    freeDays: 4,
    bridgeDates: ['28. Mai'],
    states: ['BW', 'BY', 'HE', 'NW', 'RP', 'SL'],
    days: [
      { label: 'Do', num: '27', type: 'holiday' },
      { label: 'Fr', num: '28', type: 'bridge' },
      { label: 'Sa', num: '29', type: 'weekend' },
      { label: 'So', num: '30', type: 'weekend' },
    ],
  },
  {
    id: 'allerheiligen-2027',
    year: 2027,
    title: 'Allerheiligen-Woche',
    dateRangeLabel: '30. Okt – 7. Nov 2027',
    startDate: '2027-10-30',
    endDate: '2027-11-07',
    vacationDays: 4,
    freeDays: 9,
    bridgeDates: ['2. Nov', '3. Nov', '4. Nov', '5. Nov'],
    states: ['BW', 'BY', 'NW', 'RP', 'SL'],
    days: [
      { label: 'Sa', num: '30', type: 'weekend' },
      { label: 'So', num: '31', type: 'weekend' },
      { label: 'Mo', num: '01', type: 'holiday' },
      { label: 'Di', num: '02', type: 'bridge' },
      { label: 'Mi', num: '03', type: 'bridge' },
      { label: 'Do', num: '04', type: 'bridge' },
      { label: 'Fr', num: '05', type: 'bridge' },
      { label: 'Sa', num: '06', type: 'weekend' },
      { label: 'So', num: '07', type: 'weekend' },
    ],
  },
  {
    id: 'weihnachten-2027',
    year: 2027,
    title: 'Weihnachten & Neujahr',
    dateRangeLabel: '25. Dez 2027 – 2. Jan 2028',
    startDate: '2027-12-25',
    endDate: '2028-01-02',
    vacationDays: 5,
    freeDays: 9,
    bridgeDates: ['27. Dez', '28. Dez', '29. Dez', '30. Dez', '31. Dez'],
    states: 'all',
    days: [
      { label: 'Sa', num: '25', type: 'holiday' },
      { label: 'So', num: '26', type: 'holiday' },
      { label: 'Mo', num: '27', type: 'bridge' },
      { label: 'Di', num: '28', type: 'bridge' },
      { label: 'Mi', num: '29', type: 'bridge' },
      { label: 'Do', num: '30', type: 'bridge' },
      { label: 'Fr', num: '31', type: 'bridge' },
      { label: 'Sa', num: '01', type: 'holiday' },
      { label: 'So', num: '02', type: 'weekend' },
    ],
  },
  {
    id: 'tag-der-arbeit-2028',
    year: 2028,
    title: 'Tag der Arbeit 2028',
    dateRangeLabel: '29. Apr – 7. Mai 2028',
    startDate: '2028-04-29',
    endDate: '2028-05-07',
    vacationDays: 4,
    freeDays: 9,
    bridgeDates: ['2. Mai', '3. Mai', '4. Mai', '5. Mai'],
    states: 'all',
    days: [
      { label: 'Sa', num: '29', type: 'weekend' },
      { label: 'So', num: '30', type: 'weekend' },
      { label: 'Mo', num: '01', type: 'holiday' },
      { label: 'Di', num: '02', type: 'bridge' },
      { label: 'Mi', num: '03', type: 'bridge' },
      { label: 'Do', num: '04', type: 'bridge' },
      { label: 'Fr', num: '05', type: 'bridge' },
      { label: 'Sa', num: '06', type: 'weekend' },
      { label: 'So', num: '07', type: 'weekend' },
    ],
  },
  {
    id: 'himmelfahrt-2028',
    year: 2028,
    title: 'Christi Himmelfahrt 2028',
    dateRangeLabel: '25. Mai – 28. Mai 2028',
    startDate: '2028-05-25',
    endDate: '2028-05-28',
    vacationDays: 1,
    freeDays: 4,
    bridgeDates: ['26. Mai'],
    states: 'all',
    days: [
      { label: 'Do', num: '25', type: 'holiday' },
      { label: 'Fr', num: '26', type: 'bridge' },
      { label: 'Sa', num: '27', type: 'weekend' },
      { label: 'So', num: '28', type: 'weekend' },
    ],
  },
  {
    id: 'einheit-2028',
    year: 2028,
    title: 'Tag der Deutschen Einheit 2028',
    dateRangeLabel: '30. Sep – 3. Okt 2028',
    startDate: '2028-09-30',
    endDate: '2028-10-03',
    vacationDays: 1,
    freeDays: 4,
    bridgeDates: ['2. Okt'],
    states: 'all',
    days: [
      { label: 'Sa', num: '30', type: 'weekend' },
      { label: 'So', num: '01', type: 'weekend' },
      { label: 'Mo', num: '02', type: 'bridge' },
      { label: 'Di', num: '03', type: 'holiday' },
    ],
  },
];

export const MONTHS_META = [
  { slug: 'januar', name: 'Januar', short: 'Jan', index: 0 },
  { slug: 'februar', name: 'Februar', short: 'Feb', index: 1 },
  { slug: 'maerz', name: 'März', short: 'Mär', index: 2 },
  { slug: 'april', name: 'April', short: 'Apr', index: 3 },
  { slug: 'mai', name: 'Mai', short: 'Mai', index: 4 },
  { slug: 'juni', name: 'Juni', short: 'Jun', index: 5 },
  { slug: 'juli', name: 'Juli', short: 'Jul', index: 6 },
  { slug: 'august', name: 'August', short: 'Aug', index: 7 },
  { slug: 'september', name: 'September', short: 'Sep', index: 8 },
  { slug: 'oktober', name: 'Oktober', short: 'Okt', index: 9 },
  { slug: 'november', name: 'November', short: 'Nov', index: 10 },
  { slug: 'dezember', name: 'Dezember', short: 'Dez', index: 11 },
] as const;

export function parseFlightHours(flightTime: string): number {
  const matches = flightTime.match(/[\d,.]+/g);
  if (!matches || matches.length === 0) return 5;
  const nums = matches.map((m) => Number(m.replace(',', '.'))).filter((n) => !Number.isNaN(n) && n > 0);
  if (nums.length === 0) return 5;
  return nums[0];
}

export function getWarmDestinationsForMonth(monthIndex: number, minAirTemp = 20) {
  return countries
    .map((c) => {
      const row = c.climateTable?.[monthIndex];
      const airTemp = row?.airTemp ?? (Number.parseInt(c.avgTemp, 10) || 20);
      const waterTemp = row?.waterTemp ?? null;
      const sunHours = row?.sunHours ?? 7;
      const rainDays = row?.rainDays ?? 6;
      return {
        country: c,
        airTemp,
        waterTemp,
        sunHours,
        rainDays,
        flightHours: parseFlightHours(c.flightTime),
      };
    })
    .filter((item) => item.airTemp >= minAirTemp)
    .sort((a, b) => b.airTemp - a.airTemp || b.sunHours - a.sunHours);
}

export const CURATED_COMPARISONS = [
  { slug: 'mallorca-vs-kreta', leftSlug: 'mallorca', rightSlug: 'kreta', title: 'Mallorca vs. Kreta' },
  { slug: 'hurghada-vs-sharm-el-sheikh', leftSlug: 'hurghada', rightSlug: 'sharm-el-sheikh', title: 'Hurghada vs. Sharm el-Sheikh' },
  { slug: 'thailand-vs-indonesien', leftSlug: 'thailand', rightSlug: 'indonesien', title: 'Thailand vs. Bali (Indonesien)' },
  { slug: 'spanien-vs-griechenland', leftSlug: 'spanien', rightSlug: 'griechenland', title: 'Spanien vs. Griechenland' },
  { slug: 'tuerkei-vs-aegypten', leftSlug: 'tuerkei', rightSlug: 'aegypten', title: 'Türkei vs. Ägypten' },
  { slug: 'dubai-vs-katar', leftSlug: 'dubai', rightSlug: 'katar', title: 'Dubai vs. Katar' },
  { slug: 'kanaren-vs-madeira', leftSlug: 'kanaren', rightSlug: 'madeira', title: 'Kanaren vs. Madeira' },
  { slug: 'malediven-vs-mauritius', leftSlug: 'malediven', rightSlug: 'mauritius', title: 'Malediven vs. Mauritius' },
] as const;

export function getComparableTargets(): SeoDestination[] {
  return getAllSeoDestinations();
}

export function resolveComparisonTarget(slug: string): {
  name: string;
  slug: string;
  flag: string;
  heroImage: string;
  avgTemp: string;
  bestTime: string;
  flightTime: string;
  startingPrice: number;
  currency: string;
  url: string;
  countrySlug: string;
  regionSlug?: string;
} | undefined {
  const c = countries.find((x) => x.slug === slug);
  if (c) {
    return {
      name: c.name,
      slug: c.slug,
      flag: c.flag,
      heroImage: c.heroImage,
      avgTemp: c.avgTemp,
      bestTime: c.bestTime,
      flightTime: c.flightTime,
      startingPrice: c.startingPrice,
      currency: c.currency,
      url: `/urlaub/${c.slug}/`,
      countrySlug: c.slug,
    };
  }
  const r = regions.find((x) => x.slug === slug);
  if (r) {
    const parent = countries.find((x) => x.slug === r.countrySlug);
    return {
      name: r.name,
      slug: r.slug,
      flag: parent?.flag ?? '🌍',
      heroImage: r.heroImage,
      avgTemp: r.avgTemp,
      bestTime: r.bestMonths,
      flightTime: r.flightTime,
      startingPrice: parent?.startingPrice ?? 349,
      currency: parent?.currency ?? 'Euro (EUR)',
      url: `/urlaub/${r.countrySlug}/${r.slug}/`,
      countrySlug: r.countrySlug,
      regionSlug: r.slug,
    };
  }
  return undefined;
}

export interface SchoolHolidayEntry {
  stateCode: Exclude<BundeslandCode, 'all'>;
  stateName: string;
  ostern: string;
  pfingsten: string;
  sommer: string;
  herbst: string;
  weihnachten: string;
}

export const SCHOOL_HOLIDAYS_2027: SchoolHolidayEntry[] = [
  { stateCode: 'BW', stateName: 'Baden-Württemberg', ostern: '22.03. – 02.04.2027', pfingsten: '18.05. – 29.05.2027', sommer: '29.07. – 11.09.2027', herbst: '02.11. – 06.11.2027', weihnachten: '23.12.2027 – 08.01.2028' },
  { stateCode: 'BY', stateName: 'Bayern', ostern: '22.03. – 02.04.2027', pfingsten: '18.05. – 29.05.2027', sommer: '02.08. – 13.09.2027', herbst: '02.11. – 05.11.2027', weihnachten: '24.12.2027 – 07.01.2028' },
  { stateCode: 'BE', stateName: 'Berlin', ostern: '22.03. – 02.04.2027', pfingsten: '18.05.2027', sommer: '01.07. – 14.08.2027', herbst: '11.10. – 23.10.2027', weihnachten: '23.12.2027 – 04.01.2028' },
  { stateCode: 'BB', stateName: 'Brandenburg', ostern: '22.03. – 02.04.2027', pfingsten: '18.05.2027', sommer: '01.07. – 14.08.2027', herbst: '11.10. – 23.10.2027', weihnachten: '23.12.2027 – 04.01.2028' },
  { stateCode: 'HB', stateName: 'Bremen', ostern: '22.03. – 03.04.2027', pfingsten: '18.05.2027', sommer: '08.07. – 18.08.2027', herbst: '18.10. – 30.10.2027', weihnachten: '23.12.2027 – 08.01.2028' },
  { stateCode: 'HH', stateName: 'Hamburg', ostern: '01.03. – 12.03.2027', pfingsten: '18.05. – 21.05.2027', sommer: '08.07. – 18.08.2027', herbst: '18.10. – 29.10.2027', weihnachten: '23.12.2027 – 07.01.2028' },
  { stateCode: 'HE', stateName: 'Hessen', ostern: '22.03. – 03.04.2027', pfingsten: '—', sommer: '28.06. – 06.08.2027', herbst: '04.10. – 16.10.2027', weihnachten: '23.12.2027 – 11.01.2028' },
  { stateCode: 'MV', stateName: 'Mecklenburg-Vorpommern', ostern: '22.03. – 31.03.2027', pfingsten: '14.05. – 18.05.2027', sommer: '05.07. – 14.08.2027', herbst: '18.10. – 23.10.2027', weihnachten: '23.12.2027 – 04.01.2028' },
  { stateCode: 'NI', stateName: 'Niedersachsen', ostern: '22.03. – 03.04.2027', pfingsten: '18.05.2027', sommer: '08.07. – 18.08.2027', herbst: '18.10. – 30.10.2027', weihnachten: '23.12.2027 – 08.01.2028' },
  { stateCode: 'NW', stateName: 'Nordrhein-Westfalen', ostern: '22.03. – 03.04.2027', pfingsten: '18.05.2027', sommer: '19.07. – 31.08.2027', herbst: '18.10. – 30.10.2027', weihnachten: '23.12.2027 – 07.01.2028' },
  { stateCode: 'RP', stateName: 'Rheinland-Pfalz', ostern: '22.03. – 02.04.2027', pfingsten: '—', sommer: '28.06. – 06.08.2027', herbst: '04.10. – 15.10.2027', weihnachten: '23.12.2027 – 07.01.2028' },
  { stateCode: 'SL', stateName: 'Saarland', ostern: '22.03. – 02.04.2027', pfingsten: '—', sommer: '28.06. – 06.08.2027', herbst: '04.10. – 15.10.2027', weihnachten: '23.12.2027 – 07.01.2028' },
  { stateCode: 'SN', stateName: 'Sachsen', ostern: '26.03. – 02.04.2027', pfingsten: '14.05. – 18.05.2027', sommer: '12.07. – 20.08.2027', herbst: '11.10. – 23.10.2027', weihnachten: '23.12.2027 – 04.01.2028' },
  { stateCode: 'ST', stateName: 'Sachsen-Anhalt', ostern: '22.03. – 03.04.2027', pfingsten: '15.05. – 22.05.2027', sommer: '12.07. – 21.08.2027', herbst: '18.10. – 30.10.2027', weihnachten: '23.12.2027 – 05.01.2028' },
  { stateCode: 'SH', stateName: 'Schleswig-Holstein', ostern: '30.03. – 10.04.2027', pfingsten: '07.05.2027', sommer: '12.07. – 21.08.2027', herbst: '18.10. – 30.10.2027', weihnachten: '23.12.2027 – 08.01.2028' },
  { stateCode: 'TH', stateName: 'Thüringen', ostern: '22.03. – 03.04.2027', pfingsten: '15.05. – 18.05.2027', sommer: '12.07. – 20.08.2027', herbst: '11.10. – 23.10.2027', weihnachten: '23.12.2027 – 04.01.2028' },
];
