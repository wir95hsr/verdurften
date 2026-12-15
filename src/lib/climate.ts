/**
 * Phase 3: Klimanormalwerte für die Ziele des Preis-Radars, mit Quelle.
 *
 * Übernommen am 15.12.2026 aus den Klimatabellen der englischen Wikipedia, die jeweils
 * die genannte Wetterstation und den Wetterdienst angeben. Ziele ohne belastbare Quelle
 * (Kos, Marsa Alam) fehlen bewusst. Meerestemperaturen nur dort, wo eine Quelle genannt ist.
 *
 * Werte je Monat, Index 0 = Januar.
 */

type Twelve = [number, number, number, number, number, number, number, number, number, number, number, number];

export interface ClimateNormals {
  station: string;
  /** Wetterdienst und Zeitraum, wie in der Quelle angegeben */
  source: string;
  wikiUrl: string;
  maxTemp: Twelve;
  minTemp: Twelve;
  /** Regentage (≥ 1 mm, außer anders vermerkt) */
  rainDays?: Twelve;
  /** Niederschlag in mm, nur wenn keine Regentage vorliegen */
  rainMm?: Twelve;
  sunHours?: Twelve;
  rainNote?: string;
  seaTemp?: Twelve;
  seaSource?: string;
}

export const CLIMATE: Record<string, ClimateNormals> = {
  mallorca: {
    station: 'Palma de Mallorca (Hafen)',
    source: 'AEMET, Normalwerte 1991–2020',
    wikiUrl: 'https://en.wikipedia.org/wiki/Palma_de_Mallorca',
    maxTemp: [15.7, 15.7, 17.6, 19.7, 23.0, 27.0, 29.7, 30.2, 27.4, 24.0, 19.5, 16.8],
    minTemp: [8.5, 8.4, 9.9, 12.2, 15.5, 19.4, 22.4, 23.0, 20.1, 16.8, 12.4, 9.9],
    rainDays: [6.2, 5.9, 4.6, 4.7, 3.1, 1.9, 0.6, 1.8, 5.3, 6.3, 7.2, 5.9],
    sunHours: [167, 172, 217, 249, 298, 327, 353, 319, 234, 208, 162, 152],
    seaTemp: [14.4, 13.9, 14.1, 15.9, 18.9, 22.5, 24.9, 26.0, 25.0, 22.7, 19.7, 16.3],
    seaSource: 'seatemperature.org',
  },
  kanaren: {
    station: 'Gran Canaria, Flughafen',
    source: 'AEMET, Normalwerte 1991–2020 (Sonnenstunden: Las Palmas Stadt, 1981–2010)',
    wikiUrl: 'https://en.wikipedia.org/wiki/Las_Palmas',
    maxTemp: [21.1, 21.3, 22.2, 22.9, 24.0, 25.6, 27.2, 27.8, 27.2, 26.3, 24.3, 22.3],
    minTemp: [15.2, 15.3, 15.7, 16.6, 17.8, 19.5, 21.0, 21.9, 21.6, 20.3, 18.4, 16.5],
    rainDays: [5.7, 5.5, 4.1, 3.3, 1.4, 0.6, 0.1, 0.7, 2.2, 5.0, 7.0, 7.0],
    sunHours: [184, 191, 229, 228, 272, 284, 308, 300, 241, 220, 185, 179],
    rainNote: 'Regentage ab 0,1 mm',
    seaTemp: [20.0, 19.1, 19.1, 19.3, 20.0, 21.0, 21.8, 22.5, 23.4, 23.4, 22.1, 20.5],
    seaSource: 'seatemperature.org, Weather Atlas',
  },
  andalusien: {
    station: 'Málaga, Flughafen',
    source: 'AEMET, Normalwerte 1991–2020',
    wikiUrl: 'https://en.wikipedia.org/wiki/M%C3%A1laga',
    maxTemp: [17.2, 17.9, 19.7, 21.8, 24.7, 28.5, 31.0, 31.5, 28.4, 24.3, 20.2, 17.8],
    minTemp: [7.9, 8.4, 10.1, 11.9, 14.9, 18.6, 21.2, 22.0, 19.2, 15.4, 11.4, 9.1],
    rainDays: [5.4, 4.6, 5.1, 4.4, 3.2, 0.6, 0.0, 0.4, 2.3, 4.5, 5.4, 5.6],
    sunHours: [183, 189, 223, 249, 301, 336, 353, 322, 261, 220, 177, 161],
    seaTemp: [15.9, 15.6, 15.6, 16.8, 18.4, 21.0, 22.9, 23.5, 21.9, 20.5, 18.1, 16.5],
    seaSource: 'Weather Atlas',
  },
  kreta: {
    station: 'Heraklion, Flughafen',
    source: 'Normalwerte 1991–2020',
    wikiUrl: 'https://en.wikipedia.org/wiki/Heraklion',
    maxTemp: [15.2, 15.3, 16.8, 20.1, 24.3, 28.5, 30.3, 30.2, 27.5, 24.0, 20.1, 16.7],
    minTemp: [9.4, 9.2, 10.2, 12.8, 16.2, 20.3, 22.7, 22.9, 20.4, 17.5, 14.0, 11.0],
    rainDays: [10.1, 9.1, 6.9, 3.4, 1.9, 0.5, 0.1, 0.1, 1.3, 4.9, 6.0, 8.9],
  },
  rhodos: {
    station: 'Rhodos (Hafen)',
    source: 'Municipal Port Fund of South Dodecanese, Mittel 2019–2025; Sonnenstunden Flughafen Rhodos',
    wikiUrl: 'https://en.wikipedia.org/wiki/Rhodes_(city)',
    maxTemp: [16.1, 16.4, 17.3, 20.2, 23.9, 27.9, 30.9, 30.7, 28.6, 25.6, 21.9, 18.4],
    minTemp: [11.9, 12.2, 12.9, 15.7, 18.9, 22.4, 25.3, 26.0, 24.4, 21.3, 17.5, 14.2],
    rainMm: [114, 59, 45, 19, 7, 6, 0, 0, 14, 22, 89, 144],
    sunHours: [155, 187, 239, 269, 327, 375, 394, 364, 312, 265, 194, 154],
    seaTemp: [17.9, 17.0, 17.1, 17.6, 20.1, 23.4, 25.9, 27.2, 26.7, 23.8, 20.9, 18.8],
    seaSource: 'Weather Atlas',
  },
  'tuerkische-riviera': {
    station: 'Antalya',
    source: 'Türkischer Wetterdienst (MGM), Normalwerte 1991–2020',
    wikiUrl: 'https://en.wikipedia.org/wiki/Antalya',
    maxTemp: [15.0, 15.9, 18.4, 21.8, 26.4, 31.6, 34.9, 34.9, 31.7, 27.3, 21.6, 16.7],
    minTemp: [5.9, 6.5, 8.3, 11.3, 15.7, 20.1, 23.4, 23.7, 20.1, 15.9, 10.7, 7.5],
    rainDays: [11.5, 9.6, 7.6, 6.4, 5.0, 2.1, 0.7, 0.6, 1.9, 4.9, 7.1, 10.0],
    sunHours: [152, 161, 202, 231, 291, 330, 344, 326, 273, 233, 177, 146],
  },
  aegaeis: {
    station: 'Bodrum',
    source: 'NOAA, Normalwerte 1991–2020',
    wikiUrl: 'https://en.wikipedia.org/wiki/Bodrum',
    maxTemp: [15.5, 16.0, 18.3, 21.7, 26.6, 32.1, 35.2, 35.3, 31.2, 26.4, 21.2, 17.0],
    minTemp: [8.5, 8.8, 10.3, 13.1, 17.2, 21.6, 24.1, 24.4, 21.2, 17.5, 13.3, 10.1],
    rainDays: [10.3, 8.8, 6.6, 5.0, 2.8, 1.6, 1.0, 1.0, 2.1, 4.0, 6.1, 10.4],
    sunHours: [149, 149, 197, 233, 266, 300, 321, 316, 268, 224, 176, 140],
  },
  hurghada: {
    station: 'Hurghada, Flughafen',
    source: 'NOAA, Normalwerte 1991–2020 (Sonnenstunden 1961–1990)',
    wikiUrl: 'https://en.wikipedia.org/wiki/Hurghada',
    maxTemp: [22.2, 23.5, 26.2, 29.9, 33.7, 36.3, 37.4, 37.5, 35.3, 32.1, 27.8, 23.8],
    minTemp: [11.6, 12.4, 15.1, 18.7, 23.1, 26.1, 27.8, 28.0, 25.6, 22.2, 17.7, 13.4],
    rainDays: [0.3, 0.0, 0.2, 0.1, 0.0, 0.0, 0.0, 0.0, 0.0, 0.2, 0.1, 0.1],
    sunHours: [266, 278, 274, 286, 317, 348, 352, 322, 302, 275, 264, 247],
  },
  'sharm-el-sheikh': {
    station: 'Sharm El Sheikh, Flughafen',
    source: 'NOAA, Normalwerte 1991–2020',
    wikiUrl: 'https://en.wikipedia.org/wiki/Sharm_El_Sheikh',
    maxTemp: [22.2, 23.6, 26.4, 30.4, 34.7, 37.5, 38.3, 38.2, 36.1, 32.5, 27.8, 23.9],
    minTemp: [13.8, 14.6, 17.3, 20.6, 24.3, 27.0, 28.3, 28.8, 27.0, 24.1, 19.6, 15.6],
    rainDays: [0.2, 0.1, 0.1, 0.0, 0.1, 0.0, 0.0, 0.0, 0.0, 0.1, 0.1, 0.1],
    seaTemp: [23.3, 22.4, 22.6, 23.1, 24.6, 26.3, 28.3, 28.8, 27.9, 27.5, 25.6, 24.4],
    seaSource: 'seatemperature.org',
  },
  sardinien: {
    station: 'Cagliari-Elmas, Flughafen',
    source: 'NOAA, Normalwerte 1991–2020',
    wikiUrl: 'https://en.wikipedia.org/wiki/Cagliari',
    maxTemp: [14.7, 15.0, 17.5, 19.9, 24.1, 28.7, 31.7, 32.1, 28.1, 23.9, 19.0, 15.7],
    minTemp: [5.4, 5.1, 7.3, 9.7, 13.3, 17.3, 19.9, 20.5, 17.5, 13.9, 10.0, 6.8],
    rainDays: [6.5, 5.8, 5.7, 6.4, 4.2, 2.2, 0.6, 1.4, 4.2, 5.3, 8.3, 8.0],
    sunHours: [155, 166, 218, 223, 271, 312, 340, 314, 240, 199, 150, 141],
  },
  sizilien: {
    station: 'Palermo-Boccadifalco',
    source: 'Servizio Meteorologico (Aeronautica Militare), Normalwerte 1991–2020',
    wikiUrl: 'https://en.wikipedia.org/wiki/Palermo',
    maxTemp: [15.1, 15.3, 16.7, 19.8, 24.0, 28.1, 30.9, 31.4, 27.9, 24.3, 19.8, 16.3],
    minTemp: [9.2, 8.9, 10.1, 12.2, 15.8, 19.7, 22.5, 23.1, 20.5, 17.5, 13.6, 10.5],
    rainDays: [9.3, 8.8, 7.7, 6.4, 3.7, 1.6, 0.7, 1.8, 4.7, 7.8, 9.4, 10.1],
  },
  algarve: {
    station: 'Faro, Flughafen',
    source: 'IPMA, Normalwerte 1991–2020 (Sonnenstunden 1971–1995)',
    wikiUrl: 'https://en.wikipedia.org/wiki/Faro,_Portugal',
    maxTemp: [16.3, 17.0, 18.9, 20.7, 23.5, 26.8, 29.4, 29.2, 26.4, 23.3, 19.6, 17.1],
    minTemp: [8.3, 8.8, 10.8, 12.4, 15.0, 17.8, 19.6, 19.9, 18.3, 15.8, 11.9, 9.7],
    rainDays: [6.0, 5.4, 5.6, 5.3, 3.8, 0.8, 0.2, 0.2, 1.9, 6.0, 6.6, 7.0],
    sunHours: [182, 172, 243, 254, 305, 327, 361, 345, 279, 227, 192, 159],
  },
  madeira: {
    station: 'Funchal (Observatorium)',
    source: 'IPMA/Deutscher Wetterdienst, Normalwerte 1991–2020',
    wikiUrl: 'https://en.wikipedia.org/wiki/Funchal',
    maxTemp: [20.0, 19.9, 20.6, 21.0, 22.0, 23.7, 25.4, 26.8, 26.6, 25.2, 22.8, 21.0],
    minTemp: [14.3, 13.9, 14.3, 14.9, 16.2, 18.2, 19.7, 20.7, 20.4, 19.2, 17.0, 15.5],
    rainDays: [6.2, 5.5, 5.8, 4.7, 3.3, 1.0, 0.3, 0.4, 3.1, 7.0, 7.3, 8.6],
    sunHours: [161, 167, 198, 195, 209, 194, 233, 237, 211, 194, 166, 151],
  },
  dubai: {
    station: 'Dubai, Flughafen',
    source: 'NOAA, Normalwerte 1991–2020',
    wikiUrl: 'https://en.wikipedia.org/wiki/Climate_of_Dubai',
    maxTemp: [24.4, 26.1, 28.9, 33.7, 38.2, 40.0, 41.5, 41.9, 39.5, 35.9, 30.7, 26.5],
    minTemp: [15.3, 16.4, 18.6, 22.3, 26.1, 28.0, 31.2, 31.5, 28.9, 25.4, 21.1, 17.4],
    rainDays: [2.8, 2.4, 3.4, 1.5, 1.0, 0.0, 2.0, 0.0, 1.0, 2.0, 1.9, 3.4],
    sunHours: [253, 251, 288, 316, 350, 345, 340, 334, 308, 300, 268, 257],
    seaTemp: [20.8, 20.6, 22.3, 25.0, 28.5, 30.7, 32.2, 32.8, 31.9, 29.7, 27.1, 23.3],
    seaSource: 'seatemperature.org, Weather Atlas',
  },
  sonnenstrand: {
    station: 'Burgas',
    source: 'NOAA NCEI, Normalwerte 1991–2020 (Sonnenstunden 1953–2011)',
    wikiUrl: 'https://en.wikipedia.org/wiki/Burgas',
    maxTemp: [6.6, 8.8, 12.2, 16.2, 21.7, 26.5, 28.8, 28.8, 24.7, 19.2, 13.5, 8.1],
    minTemp: [-0.1, 0.9, 3.7, 7.8, 13.0, 17.3, 19.5, 19.6, 15.6, 11.1, 6.3, 1.7],
    rainDays: [6, 5, 7, 6, 7, 6, 5, 3, 5, 6, 5, 7],
    sunHours: [76, 110, 147, 207, 278, 302, 339, 323, 264, 185, 118, 63],
  },
};

export function getClimate(slug: string): ClimateNormals | undefined {
  return CLIMATE[slug];
}

export const MONTH_SLUGS = ['januar', 'februar', 'maerz', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'dezember'];
export const MONTH_LABELS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

export type BeachVerdict = 'baden' | 'warm' | 'mild' | 'kuehl';

/** Grobe, nachvollziehbare Einordnung aus Tageshöchstwert und Meerestemperatur */
export function verdict(c: ClimateNormals, m: number): { key: BeachVerdict; label: string; text: string } {
  const max = c.maxTemp[m];
  const sea = c.seaTemp?.[m];
  if (max >= 26 && (sea === undefined || sea >= 22)) {
    return { key: 'baden', label: 'Badewetter', text: 'Sommerlich warm, ideal für Strandurlaub.' };
  }
  if (max >= 22) {
    return {
      key: 'warm',
      label: 'Warm',
      text: sea !== undefined && sea < 21 ? 'Angenehm warm an Land, das Meer ist noch frisch.' : 'Angenehm warm, gut für Strand und Ausflüge.',
    };
  }
  if (max >= 17) {
    return { key: 'mild', label: 'Mild', text: 'Mild und meist frühlingshaft, eher für Ausflüge und Wandern als zum Baden.' };
  }
  return { key: 'kuehl', label: 'Kühl', text: 'Kühl. Kein Badeurlaub, aber ruhige Nebensaison.' };
}
