import fs from 'node:fs';
import path from 'node:path';

const EXISTING_DATA_PATH = path.resolve('src/data/travelData.json');
const OUTPUT_PATH = path.resolve('src/data/globalExpansion.json');

const existing = JSON.parse(fs.readFileSync(EXISTING_DATA_PATH, 'utf8'));
const existingCountrySlugs = new Set(existing.countries.map((c) => c.slug));
const existingRegionSlugs = new Set(existing.regions.map((r) => r.slug));
const existingCitySlugs = new Set((existing.cities || []).map((c) => `${c.regionSlug}::${c.slug}`));
const existingHotelSlugs = new Set(existing.hotels.map((h) => h.slug));

function slugify(input) {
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

const IMAGE_BY_VIBE = {
  city: '/images/sardinia.jpg',
  beach: '/images/mallorca.jpg',
  island: '/images/tenerife.jpg',
  tropical: '/images/thailand.jpg',
  desert: '/images/egypt.jpg',
  mountain: '/images/crete.jpg',
  mediterranean: '/images/rhodes.jpg',
  orient: '/images/turkey.jpg',
};

function buildClimateTable(baseTemp, isSouthernHemisphere = false, isTropical = false) {
  const months = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  const northCurve = [-6, -4, 0, 4, 8, 12, 15, 15, 11, 6, 1, -4];
  const southCurve = [12, 12, 10, 6, 2, -2, -4, -3, 1, 5, 8, 11];
  const tropCurve = [0, 1, 2, 2, 1, 0, 0, 0, 0, 1, 1, 0];
  const curve = isTropical ? tropCurve : isSouthernHemisphere ? southCurve : northCurve;

  return months.map((month, idx) => {
    const airTemp = Math.max(2, Math.round(baseTemp + curve[idx]));
    const waterTemp = airTemp >= 16 ? Math.min(29, Math.max(16, airTemp - 2)) : null;
    const sunHours = isTropical ? 8 : Math.max(3, Math.min(12, Math.round(6 + curve[idx] * 0.3)));
    const rainDays = isTropical ? (idx >= 5 && idx <= 9 ? 14 : 5) : Math.max(2, Math.round(10 - curve[idx] * 0.4));
    return {
      month,
      airTemp,
      waterTemp,
      sunHours,
      rainDays,
      recommended: airTemp >= 18 || (isTropical && rainDays <= 8),
    };
  });
}

// 24 New Countries worldwide
const NEW_COUNTRIES_SPEC = [
  {
    slug: 'frankreich',
    name: 'Frankreich',
    flag: '🇫🇷',
    subtitle: 'Metropolen, Côte d’Azur & Savoir-vivre',
    vibe: 'city',
    flightTime: '1,5 – 2 Std.',
    bestTime: 'April – Oktober',
    avgTemp: '21 °C',
    currency: 'Euro (EUR)',
    startingPrice: 289,
    baseTemp: 15,
    regions: [
      {
        slug: 'paris-ile-de-france',
        name: 'Paris & Île-de-France',
        tagline: 'Weltstadt an der Seine, Kunst & Kulinarik',
        cities: [
          { slug: 'paris', name: 'Paris', beachType: 'Stadt & Seine-Ufer', priceLevel: 'Gehoben', transfer: 'ca. 35 Min. ab CDG/ORY' },
          { slug: 'versailles', name: 'Versailles', beachType: 'Schlosspark & Kultur', priceLevel: 'Gehoben', transfer: 'ca. 45 Min. ab ORY' },
        ],
      },
      {
        slug: 'cote-d-azur',
        name: 'Côte d’Azur',
        tagline: 'Azurreiches Mittelmeer, Nizza & Saint-Tropez',
        cities: [
          { slug: 'nizza', name: 'Nizza', beachType: 'Kies- & Promenade des Anglais', priceLevel: 'Mittel – Gehoben', transfer: 'ca. 15 Min. ab NCE' },
          { slug: 'cannes', name: 'Cannes', beachType: 'Feiner Sandstrand', priceLevel: 'Gehoben', transfer: 'ca. 30 Min. ab NCE' },
        ],
      },
    ],
  },
  {
    slug: 'grossbritannien',
    name: 'Großbritannien',
    flag: '🇬🇧',
    subtitle: 'Königliches London, schottische Highlands & Kultur',
    vibe: 'city',
    flightTime: '1,5 – 2 Std.',
    bestTime: 'Mai – September',
    avgTemp: '17 °C',
    currency: 'Britisches Pfund (GBP)',
    startingPrice: 269,
    baseTemp: 12,
    regions: [
      {
        slug: 'london-suedengland',
        name: 'London & Südengland',
        tagline: 'Themse-Metropole, Musicals & royale Geschichte',
        cities: [
          { slug: 'london', name: 'London', beachType: 'Metropole & Themse', priceLevel: 'Gehoben', transfer: 'ca. 35 Min. ab LHR/LGW' },
          { slug: 'brighton', name: 'Brighton', beachType: 'Kiesstrand & Pier', priceLevel: 'Mittel', transfer: 'ca. 50 Min. ab LGW' },
        ],
      },
      {
        slug: 'schottland',
        name: 'Schottland & Edinburgh',
        tagline: 'Historische Burgen, Lochs & Highlands',
        cities: [
          { slug: 'edinburgh', name: 'Edinburgh', beachType: 'Altstadt & Küste', priceLevel: 'Mittel – Gehoben', transfer: 'ca. 25 Min. ab EDI' },
          { slug: 'glasgow', name: 'Glasgow', beachType: 'Kultur- & Designstadt', priceLevel: 'Mittel', transfer: 'ca. 20 Min. ab GLA' },
        ],
      },
    ],
  },
  {
    slug: 'niederlande',
    name: 'Niederlande',
    flag: '🇳🇱',
    subtitle: 'Grachten, Nordseestrände & kurze Anreise',
    vibe: 'city',
    flightTime: '1 Std. / Bahn',
    bestTime: 'April – September',
    avgTemp: '18 °C',
    currency: 'Euro (EUR)',
    startingPrice: 219,
    baseTemp: 13,
    regions: [
      {
        slug: 'amsterdam-nordholland',
        name: 'Amsterdam & Nordholland',
        tagline: 'Grachten, Museen & Nordseedünen',
        cities: [
          { slug: 'amsterdam', name: 'Amsterdam', beachType: 'Grachten & Altstadt', priceLevel: 'Mittel – Gehoben', transfer: 'ca. 20 Min. ab AMS' },
          { slug: 'zandvoort', name: 'Zandvoort', beachType: 'Breiter Nordsee-Sandstrand', priceLevel: 'Mittel', transfer: 'ca. 30 Min. ab AMS' },
        ],
      },
      {
        slug: 'rotterdam-zeeland',
        name: 'Rotterdam & Zeeland',
        tagline: 'Moderne Architektur & weite Strände',
        cities: [
          { slug: 'rotterdam', name: 'Rotterdam', beachType: 'Hafenmetropole', priceLevel: 'Mittel', transfer: 'ca. 30 Min. ab RTM/AMS' },
          { slug: 'den-haag', name: 'Den Haag & Scheveningen', beachType: 'Langer Sandstrand', priceLevel: 'Mittel', transfer: 'ca. 35 Min. ab AMS' },
        ],
      },
    ],
  },
  {
    slug: 'schweiz',
    name: 'Schweiz',
    flag: '🇨🇭',
    subtitle: 'Alpengipfel, glasklare Seen & Panoramazüge',
    vibe: 'mountain',
    flightTime: '1 Std. / Bahn',
    bestTime: 'Ganzjährig',
    avgTemp: '16 °C',
    currency: 'Schweizer Franken (CHF)',
    startingPrice: 349,
    baseTemp: 11,
    regions: [
      {
        slug: 'zuerich-genf',
        name: 'Zürich & Genfersee',
        tagline: 'Lebensqualität am Wasser mit Alpenblick',
        cities: [
          { slug: 'zuerich', name: 'Zürich', beachType: 'Zürichsee & Altstadt', priceLevel: 'Gehoben', transfer: 'ca. 15 Min. ab ZRH' },
          { slug: 'genf', name: 'Genf', beachType: 'Genfersee-Promenade', priceLevel: 'Gehoben', transfer: 'ca. 15 Min. ab GVA' },
        ],
      },
      {
        slug: 'berner-oberland-wallis',
        name: 'Berner Oberland & Wallis',
        tagline: 'Zermatt, Interlaken & ewiges Eis',
        cities: [
          { slug: 'interlaken', name: 'Interlaken', beachType: 'Bergseen & Alpen', priceLevel: 'Gehoben', transfer: 'ca. 90 Min. ab ZRH/BRN' },
          { slug: 'zermatt', name: 'Zermatt', beachType: 'Autofreies Matterhorn-Dorf', priceLevel: 'Luxus', transfer: 'ca. 150 Min. ab ZRH/GVA' },
        ],
      },
    ],
  },
  {
    slug: 'tschechien',
    name: 'Tschechien',
    flag: '🇨🇿',
    subtitle: 'Goldene Stadt Prag, Burgen & Bäderdreieck',
    vibe: 'city',
    flightTime: '1 Std. / Bahn',
    bestTime: 'April – Oktober',
    avgTemp: '18 °C',
    currency: 'Tschechische Krone (CZK)',
    startingPrice: 189,
    baseTemp: 12,
    regions: [
      {
        slug: 'prag-mittelboehmen',
        name: 'Prag & Mittelböhmen',
        tagline: 'Karlsbrücke, Prager Burg & böhmische Gastfreundschaft',
        cities: [
          { slug: 'prag', name: 'Prag', beachType: 'Moldau & Altstadt', priceLevel: 'Günstig – Mittel', transfer: 'ca. 25 Min. ab PRG' },
          { slug: 'karlsbad', name: 'Karlsbad', beachType: 'Kurort & Wellness', priceLevel: 'Mittel', transfer: 'ca. 90 Min. ab PRG' },
        ],
      },
    ],
  },
  {
    slug: 'ungarn',
    name: 'Ungarn',
    flag: '🇭🇺',
    subtitle: 'Thermalbäder in Budapest & Balaton-Sommer',
    vibe: 'city',
    flightTime: '1,5 Std.',
    bestTime: 'April – Oktober',
    avgTemp: '20 °C',
    currency: 'Forint (HUF)',
    startingPrice: 199,
    baseTemp: 13,
    regions: [
      {
        slug: 'budapest-donau',
        name: 'Budapest & Donauknie',
        tagline: 'Parlament, Jugendstil-Thermen & Ruin-Bars',
        cities: [
          { slug: 'budapest', name: 'Budapest', beachType: 'Donau & Thermalbäder', priceLevel: 'Günstig – Mittel', transfer: 'ca. 30 Min. ab BUD' },
          { slug: 'siofok-balaton', name: 'Siófok (Balaton)', beachType: 'Süßwasser-Seeufer', priceLevel: 'Günstig', transfer: 'ca. 80 Min. ab BUD' },
        ],
      },
    ],
  },
  {
    slug: 'polen',
    name: 'Polen',
    flag: '🇵🇱',
    subtitle: 'Ostseeküste, Königstadt Krakau & Städtetrips',
    vibe: 'city',
    flightTime: '1,5 Std.',
    bestTime: 'Mai – September',
    avgTemp: '18 °C',
    currency: 'Złoty (PLN)',
    startingPrice: 179,
    baseTemp: 11,
    regions: [
      {
        slug: 'krakau-kleinpolen',
        name: 'Krakau & Kleinpolen',
        tagline: 'Mittelalterlicher Marktplatz & Tatra-Ausläufer',
        cities: [
          { slug: 'krakau', name: 'Krakau', beachType: 'Historische Altstadt', priceLevel: 'Günstig', transfer: 'ca. 25 Min. ab KRK' },
          { slug: 'danzig', name: 'Danzig & Ostsee', beachType: 'Ostsee-Sandstrand', priceLevel: 'Günstig – Mittel', transfer: 'ca. 25 Min. ab GDN' },
        ],
      },
    ],
  },
  {
    slug: 'schweden',
    name: 'Schweden',
    flag: '🇸🇪',
    subtitle: 'Schärengärten, Designhauptstadt Stockholm & Natur',
    vibe: 'island',
    flightTime: '2 Std.',
    bestTime: 'Mai – September',
    avgTemp: '17 °C',
    currency: 'Schwedische Krone (SEK)',
    startingPrice: 299,
    baseTemp: 9,
    regions: [
      {
        slug: 'stockholm-schaeren',
        name: 'Stockholm & Schärengarten',
        tagline: '14 Inseln, Gamla Stan & nordisches Design',
        cities: [
          { slug: 'stockholm', name: 'Stockholm', beachType: 'Schären & Wasserstadt', priceLevel: 'Mittel – Gehoben', transfer: 'ca. 35 Min. ab ARN' },
          { slug: 'goeteborg', name: 'Göteborg', beachType: 'Westküste & Schären', priceLevel: 'Mittel', transfer: 'ca. 25 Min. ab GOT' },
        ],
      },
    ],
  },
  {
    slug: 'norwegen',
    name: 'Norwegen',
    flag: '🇳🇴',
    subtitle: 'Majestätische Fjorde, Nordlichter & Oslo',
    vibe: 'mountain',
    flightTime: '2 – 3 Std.',
    bestTime: 'Mai – September / Winter Polarlicht',
    avgTemp: '15 °C',
    currency: 'Norwegische Krone (NOK)',
    startingPrice: 379,
    baseTemp: 8,
    regions: [
      {
        slug: 'oslo-fjordnorwegen',
        name: 'Oslo & Fjordnorwegen',
        tagline: 'Spektakuläre Fjorde, Bergen & moderne Architektur',
        cities: [
          { slug: 'oslo', name: 'Oslo', beachType: 'Oslofjord & Kultur', priceLevel: 'Gehoben', transfer: 'ca. 25 Min. ab OSL' },
          { slug: 'bergen', name: 'Bergen', beachType: 'Tor zu den Fjorden', priceLevel: 'Gehoben', transfer: 'ca. 25 Min. ab BGO' },
        ],
      },
    ],
  },
  {
    slug: 'island',
    name: 'Island',
    flag: '🇮🇸',
    subtitle: 'Geysire, Wasserfälle, heiße Quellen & Polarlichter',
    vibe: 'mountain',
    flightTime: '3,5 Std.',
    bestTime: 'Ganzjährig',
    avgTemp: '11 °C',
    currency: 'Isländische Krone (ISK)',
    startingPrice: 449,
    baseTemp: 6,
    regions: [
      {
        slug: 'reykjavik-suedisland',
        name: 'Reykjavík & Golden Circle',
        tagline: 'Feuer & Eis, Blaue Lagune & Vulkankrater',
        cities: [
          { slug: 'reykjavik', name: 'Reykjavík', beachType: 'Nordatlantik & Geothermie', priceLevel: 'Gehoben', transfer: 'ca. 45 Min. ab KEF' },
          { slug: 'vik', name: 'Vík í Mýrdal', beachType: 'Schwarzer Vulkanstrand', priceLevel: 'Gehoben', transfer: 'ca. 160 Min. ab KEF' },
        ],
      },
    ],
  },
  {
    slug: 'zypern',
    name: 'Zypern',
    flag: '🇨🇾',
    subtitle: '340 Sonnentage, türkise Buchten & Antike',
    vibe: 'mediterranean',
    flightTime: '3,5 – 4 Std.',
    bestTime: 'April – November',
    avgTemp: '27 °C',
    currency: 'Euro (EUR)',
    startingPrice: 399,
    baseTemp: 21,
    regions: [
      {
        slug: 'paphos-ayia-napa',
        name: 'Paphos & Ayia Napa',
        tagline: 'Traumstrände im Osten, Kultur im Westen',
        cities: [
          { slug: 'ayia-napa', name: 'Ayia Napa', beachType: 'Weißer Feinsand (Nissi Beach)', priceLevel: 'Mittel', transfer: 'ca. 45 Min. ab LCA' },
          { slug: 'paphos', name: 'Paphos', beachType: 'Buchten & Antike Stätten', priceLevel: 'Mittel', transfer: 'ca. 20 Min. ab PFO' },
        ],
      },
    ],
  },
  {
    slug: 'malta',
    name: 'Malta',
    flag: '🇲🇹',
    subtitle: 'Rittergeschichte, Blaue Lagune & Mittelmeersonne',
    vibe: 'mediterranean',
    flightTime: '2,5 Std.',
    bestTime: 'April – November',
    avgTemp: '24 °C',
    currency: 'Euro (EUR)',
    startingPrice: 319,
    baseTemp: 20,
    regions: [
      {
        slug: 'valletta-st-julians',
        name: 'Valletta, St. Julian’s & Gozo',
        tagline: 'UNESCO-Hauptstadt, Felsenbuchten & Inselhopping',
        cities: [
          { slug: 'valletta', name: 'Valletta', beachType: 'Hafenstadt & Felsenbuchten', priceLevel: 'Mittel', transfer: 'ca. 15 Min. ab MLA' },
          { slug: 'st-julians', name: 'St. Julian’s', beachType: 'Bucht & Promenade', priceLevel: 'Mittel', transfer: 'ca. 20 Min. ab MLA' },
        ],
      },
    ],
  },
  {
    slug: 'japan',
    name: 'Japan',
    flag: '🇯🇵',
    subtitle: 'Tokio-Skyline, Kyoto-Tempel & Kirschblüte',
    vibe: 'city',
    flightTime: '11 – 13 Std.',
    bestTime: 'März – Mai & Okt – Nov',
    avgTemp: '19 °C',
    currency: 'Japanischer Yen (JPY)',
    startingPrice: 1099,
    baseTemp: 16,
    regions: [
      {
        slug: 'tokio-kanto',
        name: 'Tokio & Kanto',
        tagline: 'Neon-Metropole, Schreine & Mount Fuji',
        cities: [
          { slug: 'tokio', name: 'Tokio', beachType: 'Weltmetropole', priceLevel: 'Mittel – Gehoben', transfer: 'ca. 45 Min. ab HND/NRT' },
        ],
      },
      {
        slug: 'kyoto-osaka-kansai',
        name: 'Kyoto & Osaka (Kansai)',
        tagline: 'Traditionelle Geisha-Viertel, Tempel & Streetfood',
        cities: [
          { slug: 'kyoto', name: 'Kyoto', beachType: 'Tempel- & Kulturstadt', priceLevel: 'Mittel – Gehoben', transfer: 'ca. 75 Min. ab KIX' },
          { slug: 'osaka', name: 'Osaka', beachType: 'Kulinarik-Metropole', priceLevel: 'Mittel', transfer: 'ca. 45 Min. ab KIX' },
        ],
      },
    ],
  },
  {
    slug: 'indonesien',
    name: 'Indonesien (Bali)',
    flag: '🇮🇩',
    subtitle: 'Reisterrassen in Ubud, Traumstrände & Tempel',
    vibe: 'tropical',
    flightTime: '15 – 17 Std.',
    bestTime: 'Mai – Oktober',
    avgTemp: '29 °C',
    currency: 'Indonesische Rupiah (IDR)',
    startingPrice: 899,
    baseTemp: 27,
    isTropical: true,
    regions: [
      {
        slug: 'bali-sued-ubud',
        name: 'Bali (Ubud, Seminyak & Nusa Dua)',
        tagline: 'Insel der Götter zwischen Dschungel & Ozean',
        cities: [
          { slug: 'ubud', name: 'Ubud', beachType: 'Dschungel & Reisterrassen', priceLevel: 'Günstig – Mittel', transfer: 'ca. 75 Min. ab DPS' },
          { slug: 'seminyak', name: 'Seminyak', beachType: 'Langer Surfer-Sandstrand', priceLevel: 'Mittel – Gehoben', transfer: 'ca. 30 Min. ab DPS' },
        ],
      },
    ],
  },
  {
    slug: 'vietnam',
    name: 'Vietnam',
    flag: '🇻🇳',
    subtitle: 'Halong-Bucht, Hoi An Laternen & Tropeninsel Phu Quoc',
    vibe: 'tropical',
    flightTime: '11 – 13 Std.',
    bestTime: 'Dezember – April',
    avgTemp: '28 °C',
    currency: 'Vietnamesischer Dong (VND)',
    startingPrice: 849,
    baseTemp: 26,
    isTropical: true,
    regions: [
      {
        slug: 'hanoi-halong-phu-quoc',
        name: 'Hanoi, Hoi An & Phu Quoc',
        tagline: 'Kultur im Norden, Traumstrände im Süden',
        cities: [
          { slug: 'hanoi', name: 'Hanoi', beachType: 'Altstadt & Seen', priceLevel: 'Günstig', transfer: 'ca. 40 Min. ab HAN' },
          { slug: 'phu-quoc', name: 'Phu Quoc', beachType: 'Weißer Palmenstrand', priceLevel: 'Günstig – Mittel', transfer: 'ca. 20 Min. ab PQC' },
        ],
      },
    ],
  },
  {
    slug: 'singapur',
    name: 'Singapur',
    flag: '🇸🇬',
    subtitle: 'Gärten der Zukunft, Marina Bay & Stopover-Traum',
    vibe: 'city',
    flightTime: '12 Std.',
    bestTime: 'Ganzjährig',
    avgTemp: '30 °C',
    currency: 'Singapur-Dollar (SGD)',
    startingPrice: 949,
    baseTemp: 28,
    isTropical: true,
    regions: [
      {
        slug: 'singapur-stadtstaat',
        name: 'Singapur & Sentosa',
        tagline: 'Futuristische Skyline, Hawker-Food & Tropengärten',
        cities: [
          { slug: 'singapur-city', name: 'Singapur', beachType: 'Stadtstaat & Sentosa Beach', priceLevel: 'Gehoben', transfer: 'ca. 25 Min. ab SIN' },
        ],
      },
    ],
  },
  {
    slug: 'sri-lanka',
    name: 'Sri Lanka',
    flag: '🇱🇰',
    subtitle: 'Teehochland, Safaris & endlose Palmenstrände',
    vibe: 'tropical',
    flightTime: '10 – 11 Std.',
    bestTime: 'Dezember – April',
    avgTemp: '29 °C',
    currency: 'Sri-Lanka-Rupie (LKR)',
    startingPrice: 879,
    baseTemp: 27,
    isTropical: true,
    regions: [
      {
        slug: 'suedwestkueste-galle',
        name: 'Südwestküste & Galle',
        tagline: 'Koloniales Galle Fort, Walbeobachtung & Strandresorts',
        cities: [
          { slug: 'colombo', name: 'Colombo', beachType: 'Küstenmetropole', priceLevel: 'Günstig – Mittel', transfer: 'ca. 40 Min. ab CMB' },
          { slug: 'galle', name: 'Galle & Unawatuna', beachType: 'Palmenbucht & Sandstrand', priceLevel: 'Günstig – Mittel', transfer: 'ca. 110 Min. ab CMB' },
        ],
      },
    ],
  },
  {
    slug: 'mauritius',
    name: 'Mauritius',
    flag: '🇲🇺',
    subtitle: 'Türkise Lagunen, Korallenriffe & Luxusresorts',
    vibe: 'tropical',
    flightTime: '11 Std.',
    bestTime: 'Mai – Dezember',
    avgTemp: '26 °C',
    currency: 'Mauritius-Rupie (MUR)',
    startingPrice: 1149,
    baseTemp: 25,
    isSouthernHemisphere: true,
    regions: [
      {
        slug: 'grand-baie-le-morne',
        name: 'Grand Baie & Le Morne',
        tagline: 'Puderzuckerstrände im Indischen Ozean',
        cities: [
          { slug: 'grand-baie', name: 'Grand Baie', beachType: 'Türkise Lagune', priceLevel: 'Gehoben', transfer: 'ca. 60 Min. ab MRU' },
          { slug: 'le-morne', name: 'Le Morne', beachType: 'Traumstrand am UNESCO-Berg', priceLevel: 'Luxus', transfer: 'ca. 55 Min. ab MRU' },
        ],
      },
    ],
  },
  {
    slug: 'usa',
    name: 'USA',
    flag: '🇺🇸',
    subtitle: 'New York, Florida-Strände & Westküsten-Metropolen',
    vibe: 'city',
    flightTime: '8 – 11 Std.',
    bestTime: 'April – Oktober',
    avgTemp: '22 °C',
    currency: 'US-Dollar (USD)',
    startingPrice: 799,
    baseTemp: 17,
    regions: [
      {
        slug: 'new-york-ostkueste',
        name: 'New York & Ostküste',
        tagline: 'Manhattan, Broadway & Freiheitsstatue',
        cities: [
          { slug: 'new-york', name: 'New York City', beachType: 'Weltmetropole', priceLevel: 'Gehoben', transfer: 'ca. 45 Min. ab JFK/EWR' },
          { slug: 'miami', name: 'Miami Beach', beachType: 'Langer Atlantik-Sandstrand', priceLevel: 'Gehoben', transfer: 'ca. 25 Min. ab MIA' },
        ],
      },
      {
        slug: 'kalifornien-westkueste',
        name: 'Kalifornien & Las Vegas',
        tagline: 'Los Angeles, San Francisco & Glitzermetropole',
        cities: [
          { slug: 'los-angeles', name: 'Los Angeles', beachType: 'Santa Monica & Venice Beach', priceLevel: 'Gehoben', transfer: 'ca. 30 Min. ab LAX' },
          { slug: 'las-vegas', name: 'Las Vegas', beachType: 'Wüstenmetropole & Shows', priceLevel: 'Mittel – Gehoben', transfer: 'ca. 15 Min. ab LAS' },
        ],
      },
    ],
  },
  {
    slug: 'kanada',
    name: 'Kanada',
    flag: '🇨🇦',
    subtitle: 'Rocky Mountains, Vancouver & Niagarafälle',
    vibe: 'mountain',
    flightTime: '8 – 10 Std.',
    bestTime: 'Mai – Oktober',
    avgTemp: '16 °C',
    currency: 'Kanadischer Dollar (CAD)',
    startingPrice: 849,
    baseTemp: 10,
    regions: [
      {
        slug: 'vancouver-toronto',
        name: 'Vancouver & Toronto',
        tagline: 'Pazifik-Metropole, Rockies & Ostküsten-Flair',
        cities: [
          { slug: 'vancouver', name: 'Vancouver', beachType: 'Pazifik & Küstengebirge', priceLevel: 'Gehoben', transfer: 'ca. 25 Min. ab YVR' },
          { slug: 'toronto', name: 'Toronto', beachType: 'Ontariosee & CN Tower', priceLevel: 'Mittel – Gehoben', transfer: 'ca. 30 Min. ab YYZ' },
        ],
      },
    ],
  },
  {
    slug: 'mexiko',
    name: 'Mexiko',
    flag: '🇲🇽',
    subtitle: 'Karibikstrände an der Riviera Maya & Maya-Pyramiden',
    vibe: 'tropical',
    flightTime: '11 – 12 Std.',
    bestTime: 'November – April',
    avgTemp: '29 °C',
    currency: 'Mexikanischer Peso (MXN)',
    startingPrice: 999,
    baseTemp: 27,
    isTropical: true,
    regions: [
      {
        slug: 'riviera-maya-cancun',
        name: 'Cancún & Riviera Maya',
        tagline: 'All-Inclusive-Karibik, Cenoten & Chichén Itzá',
        cities: [
          { slug: 'cancun', name: 'Cancún', beachType: 'Schneeweißer Karibikstrand', priceLevel: 'Mittel – Gehoben', transfer: 'ca. 25 Min. ab CUN' },
          { slug: 'tulum', name: 'Tulum', beachType: 'Boutique-Strand & Ruinen', priceLevel: 'Gehoben', transfer: 'ca. 90 Min. ab CUN' },
        ],
      },
    ],
  },
  {
    slug: 'kuba',
    name: 'Kuba',
    flag: '🇨🇺',
    subtitle: 'Oldtimer in Havanna & All-Inclusive in Varadero',
    vibe: 'tropical',
    flightTime: '10 – 11 Std.',
    bestTime: 'November – April',
    avgTemp: '28 °C',
    currency: 'Kubanischer Peso (CUP)',
    startingPrice: 929,
    baseTemp: 26,
    isTropical: true,
    regions: [
      {
        slug: 'havanna-varadero',
        name: 'Havanna & Varadero',
        tagline: 'Salsa, Kolonialarchitektur & 20 km Karibikstrand',
        cities: [
          { slug: 'havanna', name: 'Havanna', beachType: 'Historische Altstadt', priceLevel: 'Mittel', transfer: 'ca. 30 Min. ab HAV' },
          { slug: 'varadero', name: 'Varadero', beachType: '20 km weißer Sandstrand', priceLevel: 'Mittel', transfer: 'ca. 30 Min. ab VRA' },
        ],
      },
    ],
  },
  {
    slug: 'brasilien',
    name: 'Brasilien',
    flag: '🇧🇷',
    subtitle: 'Copacabana, Zuckerhut & Lebensfreude pur',
    vibe: 'tropical',
    flightTime: '11 – 12 Std.',
    bestTime: 'Mai – Oktober / Karneval',
    avgTemp: '27 °C',
    currency: 'Brasilianischer Real (BRL)',
    startingPrice: 989,
    baseTemp: 25,
    isSouthernHemisphere: true,
    regions: [
      {
        slug: 'rio-de-janeiro-kueste',
        name: 'Rio de Janeiro',
        tagline: 'Copacabana, Ipanema & Christusstatue',
        cities: [
          { slug: 'rio-de-janeiro', name: 'Rio de Janeiro', beachType: 'Copacabana & Ipanema', priceLevel: 'Mittel', transfer: 'ca. 35 Min. ab GIG' },
        ],
      },
    ],
  },
  {
    slug: 'suedafrika',
    name: 'Südafrika',
    flag: '🇿🇦',
    subtitle: 'Kapstadt am Tafelberg, Weingüter & Big-Five-Safaris',
    vibe: 'island',
    flightTime: '11 – 12 Std.',
    bestTime: 'Oktober – April',
    avgTemp: '22 °C',
    currency: 'Südafrikanischer Rand (ZAR)',
    startingPrice: 999,
    baseTemp: 19,
    isSouthernHemisphere: true,
    regions: [
      {
        slug: 'kapstadt-garden-route',
        name: 'Kapstadt & Garden Route',
        tagline: 'Tafelberg, Kap der Guten Hoffnung & Pinguine',
        cities: [
          { slug: 'kapstadt', name: 'Kapstadt', beachType: 'Camps Bay & Atlantikküste', priceLevel: 'Mittel', transfer: 'ca. 25 Min. ab CPT' },
        ],
      },
    ],
  },
  {
    slug: 'marokko',
    name: 'Marokko',
    flag: '🇲🇦',
    subtitle: 'Souks von Marrakesch & Atlantikstrände in Agadir',
    vibe: 'desert',
    flightTime: '4 Std.',
    bestTime: 'März – Juni & Sep – Nov',
    avgTemp: '25 °C',
    currency: 'Marokkanischer Dirham (MAD)',
    startingPrice: 349,
    baseTemp: 21,
    regions: [
      {
        slug: 'marrakesch-agadir',
        name: 'Marrakesch & Agadir',
        tagline: 'Orient aus 1001 Nacht & ganzjähriger Strandurlaub',
        cities: [
          { slug: 'marrakesch', name: 'Marrakesch', beachType: 'Medina & Atlasblick', priceLevel: 'Günstig – Mittel', transfer: 'ca. 15 Min. ab RAK' },
          { slug: 'agadir', name: 'Agadir', beachType: '9 km Atlantik-Sandstrand', priceLevel: 'Günstig – Mittel', transfer: 'ca. 30 Min. ab AGA' },
        ],
      },
    ],
  },
  {
    slug: 'tansania',
    name: 'Tansania & Sansibar',
    flag: '🇹🇿',
    subtitle: 'Gewürzinsel Sansibar & Serengeti-Safari',
    vibe: 'tropical',
    flightTime: '9 – 10 Std.',
    bestTime: 'Juni – Oktober & Dez – Feb',
    avgTemp: '29 °C',
    currency: 'Tansania-Schilling (TZS)',
    startingPrice: 1099,
    baseTemp: 27,
    isSouthernHemisphere: true,
    regions: [
      {
        slug: 'sansibar-indischer-ozean',
        name: 'Sansibar',
        tagline: 'Puderzuckerstrände Nungwi & Stone Town',
        cities: [
          { slug: 'sansibar-stadt', name: 'Sansibar (Nungwi & Stone Town)', beachType: 'Korallenweißer Indischer Ozean', priceLevel: 'Mittel – Gehoben', transfer: 'ca. 60 Min. ab ZNZ' },
        ],
      },
    ],
  },
  {
    slug: 'oman',
    name: 'Oman',
    flag: '🇴🇲',
    subtitle: 'Märchenhafte Wadis, Wüste & Luxusresorts in Maskat',
    vibe: 'desert',
    flightTime: '6,5 – 7 Std.',
    bestTime: 'Oktober – April',
    avgTemp: '28 °C',
    currency: 'Omanischer Rial (OMR)',
    startingPrice: 799,
    baseTemp: 27,
    regions: [
      {
        slug: 'maskat-salalah',
        name: 'Maskat & Salalah',
        tagline: 'Authentischer Orient, Fjorde & Traumstrände',
        cities: [
          { slug: 'maskat', name: 'Maskat', beachType: 'Buchten am Golf von Oman', priceLevel: 'Gehoben', transfer: 'ca. 25 Min. ab MCT' },
          { slug: 'salalah', name: 'Salalah', beachType: 'Endloser Palmen-Sandstrand', priceLevel: 'Gehoben', transfer: 'ca. 20 Min. ab SLL' },
        ],
      },
    ],
  },
];

// Additional major cities in EXISTING countries/regions that don't yet have them
const EXTRA_CITIES_IN_EXISTING = [
  { countrySlug: 'spanien', regionSlug: 'andalusien', slug: 'sevilla', name: 'Sevilla', beachType: 'Kulturmetropole & Alcázar', priceLevel: 'Mittel', transfer: 'ca. 20 Min. ab SVQ' },
  { countrySlug: 'spanien', regionSlug: 'mallorca', slug: 'palma-de-mallorca', name: 'Palma de Mallorca', beachType: 'Stadtstrand & Kathedrale', priceLevel: 'Mittel – Gehoben', transfer: 'ca. 15 Min. ab PMI' },
  { countrySlug: 'italien', regionSlug: 'gardasee-adria', slug: 'venedig', name: 'Venedig', beachType: 'Lagunenstadt & Lido', priceLevel: 'Gehoben', transfer: 'ca. 25 Min. ab VCE' },
  { countrySlug: 'portugal', regionSlug: 'lissabon-kueste', slug: 'lissabon', name: 'Lissabon', beachType: 'Metropole & Atlantik', priceLevel: 'Mittel', transfer: 'ca. 20 Min. ab LIS' },
  { countrySlug: 'tuerkei', regionSlug: 'aegaeis', slug: 'izmir', name: 'Izmir', beachType: 'Ägäis-Metropole', priceLevel: 'Günstig – Mittel', transfer: 'ca. 25 Min. ab ADB' },
  { countrySlug: 'deutschland', regionSlug: 'ostsee-ruegen', slug: 'luebeck-travemuende', name: 'Lübeck & Travemünde', beachType: 'Ostsee-Sandstrand', priceLevel: 'Mittel', transfer: 'ca. 60 Min. ab HAM' },
];

// Curated top sights worldwide
const CURATED_SIGHTS = [
  { name: 'Eiffelturm', citySlug: 'paris', countrySlug: 'frankreich', regionSlug: 'paris-ile-de-france', district: 'Champ de Mars (7. Arrondissement)', category: 'Wahrzeichen & Aussicht', duration: '2 – 3 Std.', bestTime: 'Früh morgens oder zum Sonnenuntergang', priceFrom: 29, ticket: 'Online-Zeitfenster vorab buchen' },
  { name: 'Louvre Museum', citySlug: 'paris', countrySlug: 'frankreich', regionSlug: 'paris-ile-de-france', district: '1. Arrondissement', category: 'Museum & Kunst', duration: '3 – 4 Std.', bestTime: 'Mittwoch- oder Freitagabend', priceFrom: 22, ticket: 'Zeitfenster-Ticket zwingend erforderlich' },
  { name: 'Schloss Versailles', citySlug: 'versailles', countrySlug: 'frankreich', regionSlug: 'paris-ile-de-france', district: 'Versailles', category: 'Schloss & UNESCO', duration: '4 – 5 Std.', bestTime: 'Dienstag bis Donnerstag ab 09:00 Uhr', priceFrom: 24, ticket: 'Passport-Ticket inkl. Gärten empfohlen' },
  { name: 'Promenade des Anglais', citySlug: 'nizza', countrySlug: 'frankreich', regionSlug: 'cote-d-azur', district: 'Zentrum / Küste', category: 'Promenade & Meer', duration: '1,5 – 2 Std.', bestTime: 'Später Nachmittag / Golden Hour', priceFrom: 0, ticket: 'Frei zugänglich' },
  { name: 'Tower of London', citySlug: 'london', countrySlug: 'grossbritannien', regionSlug: 'london-suedengland', district: 'Tower Hill', category: 'Historische Festung', duration: '2,5 – 3 Std.', bestTime: 'Direkt zur Öffnung um 09:00 Uhr', priceFrom: 38, ticket: 'Skip-the-Line Online-Ticket spart bis zu 60 Min.' },
  { name: 'London Eye', citySlug: 'london', countrySlug: 'grossbritannien', regionSlug: 'london-suedengland', district: 'South Bank', category: 'Aussicht & Wahrzeichen', duration: '45 Min.', bestTime: 'Dämmerung', priceFrom: 35, ticket: 'Fast-Track-Ticket für Hauptsaison ratsam' },
  { name: 'Edinburgh Castle', citySlug: 'edinburgh', countrySlug: 'grossbritannien', regionSlug: 'schottland', district: 'Old Town / Castle Rock', category: 'Burg & Geschichte', duration: '2 – 3 Std.', bestTime: 'Vormittag', priceFrom: 24, ticket: 'Online-Vorverkauf dringend empfohlen' },
  { name: 'Rijksmuseum', citySlug: 'amsterdam', countrySlug: 'niederlande', regionSlug: 'amsterdam-nordholland', district: 'Museumplein', category: 'Museum & Kunst', duration: '2,5 – 3 Std.', bestTime: '09:00 Uhr oder ab 15:30 Uhr', priceFrom: 23, ticket: 'Online-Zeitfenster erforderlich' },
  { name: 'Anne-Frank-Haus', citySlug: 'amsterdam', countrySlug: 'niederlande', regionSlug: 'amsterdam-nordholland', district: 'Prinsengracht', category: 'Geschichte & Museum', duration: '1,5 Std.', bestTime: 'Abends', priceFrom: 16, ticket: 'Ausschließlich online mit festem Zeitslot' },
  { name: 'Matterhorn Glacier Paradise', citySlug: 'zermatt', countrySlug: 'schweiz', regionSlug: 'berner-oberland-wallis', district: 'Zermatt / Klein Matterhorn', category: 'Alpen-Panorama', duration: '3 – 4 Std.', bestTime: 'Klarer Vormittag', priceFrom: 95, ticket: 'Bergbahnticket vorab oder mit Swiss Travel Pass' },
  { name: 'Prager Burg (Pražský hrad)', citySlug: 'prag', countrySlug: 'tschechien', regionSlug: 'prag-mittelboehmen', district: 'Hradschin', category: 'Burg & UNESCO', duration: '3 Std.', bestTime: 'Vor 10:00 Uhr', priceFrom: 18, ticket: 'Burgareal frei, Innenräume mit Kombiticket' },
  { name: 'Karlsbrücke', citySlug: 'prag', countrySlug: 'tschechien', regionSlug: 'prag-mittelboehmen', district: 'Altstadt / Kleinseite', category: 'Wahrzeichen', duration: '45 Min.', bestTime: 'Sonnenaufgang (06:30–08:00 Uhr)', priceFrom: 0, ticket: 'Frei zugänglich' },
  { name: 'Ungarisches Parlamentsgebäude', citySlug: 'budapest', countrySlug: 'ungarn', regionSlug: 'budapest-donau', district: 'Kossuth Lajos tér', category: 'Architektur & Wahrzeichen', duration: '1,5 Std.', bestTime: 'Vormittag / abends beleuchtet', priceFrom: 16, ticket: 'EU-Bürger erhalten ermäßigte Führungstickets' },
  { name: 'Széchenyi-Heilbad', citySlug: 'budapest', countrySlug: 'ungarn', regionSlug: 'budapest-donau', district: 'Stadtwäldchen', category: 'Thermalbad & Wellness', duration: '3 – 4 Std.', bestTime: 'Früh morgens unter der Woche', priceFrom: 28, ticket: 'Online-Fast-Track inkl. Kabine' },
  { name: 'Wawel-Schloss & Kathedrale', citySlug: 'krakau', countrySlug: 'polen', regionSlug: 'krakau-kleinpolen', district: 'Altstadt / Weichsel', category: 'Schloss & Geschichte', duration: '2,5 Std.', bestTime: 'Vormittag', priceFrom: 15, ticket: 'Burghof frei, Ausstellungen mit Zeitkarte' },
  { name: 'Vasa-Museum', citySlug: 'stockholm', countrySlug: 'schweden', regionSlug: 'stockholm-schaeren', district: 'Djurgården', category: 'Museum & Schifffahrt', duration: '2 Std.', bestTime: 'Direkt um 10:00 Uhr', priceFrom: 19, ticket: 'Online-Ticket empfohlen' },
  { name: 'Vigeland-Skulpturenpark', citySlug: 'oslo', countrySlug: 'norwegen', regionSlug: 'oslo-fjordnorwegen', district: 'Frogner', category: 'Park & Kunst', duration: '1,5 Std.', bestTime: 'Nachmittag', priceFrom: 0, ticket: '24/7 frei zugänglich' },
  { name: 'Blaue Lagune', citySlug: 'reykjavik', countrySlug: 'island', regionSlug: 'reykjavik-suedisland', district: 'Grindavík / Reykjanes', category: 'Geothermie & Wellness', duration: '3 Std.', bestTime: '08:00 Uhr oder abends', priceFrom: 75, ticket: 'Wochen vorher online reservieren' },
  { name: 'Fushimi Inari-Taisha', citySlug: 'kyoto', countrySlug: 'japan', regionSlug: 'kyoto-osaka-kansai', district: 'Fushimi', category: 'Schrein & Kultur', duration: '2 Std.', bestTime: 'Vor 07:30 Uhr morgens', priceFrom: 0, ticket: 'Rund um die Uhr frei zugänglich' },
  { name: 'Senso-ji Tempel', citySlug: 'tokio', countrySlug: 'japan', regionSlug: 'tokio-kanto', district: 'Asakusa', category: 'Tempel & Tradition', duration: '1,5 – 2 Std.', bestTime: 'Morgens oder abends', priceFrom: 0, ticket: 'Frei zugänglich' },
  { name: 'Reisterrassen von Tegallalang', citySlug: 'ubud', countrySlug: 'indonesien', regionSlug: 'bali-sued-ubud', district: 'Tegallalang (bei Ubud)', category: 'Natur & UNESCO', duration: '2 Std.', bestTime: '07:30 – 09:30 Uhr', priceFrom: 5, ticket: 'Kleiner Eintritt vor Ort' },
  { name: 'Gardens by the Bay', citySlug: 'singapur-city', countrySlug: 'singapur', regionSlug: 'singapur-stadtstaat', district: 'Marina Bay', category: 'Natur & Architektur', duration: '2,5 – 3 Std.', bestTime: '17:00 – 20:30 Uhr (Lichtshow)', priceFrom: 25, ticket: 'Außenbereich frei, Cloud Forest mit Ticket' },
  { name: 'Freiheitsstatue & Ellis Island', citySlug: 'new-york', countrySlug: 'usa', regionSlug: 'new-york-ostkueste', district: 'New York Harbor', category: 'Wahrzeichen & UNESCO', duration: '3,5 – 4 Std.', bestTime: 'Erste Fähre um 09:00 Uhr', priceFrom: 25, ticket: 'Nur über offizielle Statue City Cruises / Kombi-Pass' },
  { name: 'Central Park', citySlug: 'new-york', countrySlug: 'usa', regionSlug: 'new-york-ostkueste', district: 'Midtown / Upper Manhattan', category: 'Park & Freizeit', duration: '2 – 3 Std.', bestTime: 'Vormittag oder Nachmittag', priceFrom: 0, ticket: 'Frei zugänglich' },
  { name: 'Chichén Itzá (von Cancún/Tulum)', citySlug: 'cancun', countrySlug: 'mexiko', regionSlug: 'riviera-maya-cancun', district: 'Yucatán', category: 'Maya-Stätte & Weltwunder', duration: 'Tagestour', bestTime: '08:00 Uhr vor der Mittagshitze', priceFrom: 49, ticket: 'Kombitour mit Cenote-Bad empfohlen' },
  { name: 'Tafelberg (Table Mountain)', citySlug: 'kapstadt', countrySlug: 'suedafrika', regionSlug: 'kapstadt-garden-route', district: 'Cape Town', category: 'Naturwunder & Seilbahn', duration: '2,5 – 3 Std.', bestTime: 'Bei klarem Himmel früh morgens', priceFrom: 24, ticket: 'Wetterflexibles Online-Ticket buchen' },
  { name: 'Christusstatue (Cristo Redentor)', citySlug: 'rio-de-janeiro', countrySlug: 'brasilien', regionSlug: 'rio-de-janeiro-kueste', district: 'Corcovado / Tijuca', category: 'Weltwunder & Aussicht', duration: '2 – 3 Std.', bestTime: '08:00 Uhr morgens', priceFrom: 22, ticket: 'Zahnradbahn-Ticket vorab buchen' },
  { name: 'Djemaa el-Fna & Medina', citySlug: 'marrakesch', countrySlug: 'marokko', regionSlug: 'marrakesch-agadir', district: 'Altstadt (Medina)', category: 'UNESCO & Orient', duration: '2 – 3 Std.', bestTime: 'Zum Sonnenuntergang', priceFrom: 0, ticket: 'Frei zugänglich' },
  { name: 'Kathedrale La Seu', citySlug: 'palma-de-mallorca', countrySlug: 'spanien', regionSlug: 'mallorca', district: 'Altstadt Palma', category: 'Kathedrale & Wahrzeichen', duration: '1,5 Std.', bestTime: 'Vormittag (Lichtspiel durch Rosette)', priceFrom: 10, ticket: 'Skip-the-Line Online-Ticket' },
  { name: 'Alcázar von Sevilla', citySlug: 'sevilla', countrySlug: 'spanien', regionSlug: 'andalusien', district: 'Santa Cruz', category: 'Palast & UNESCO', duration: '2 – 2,5 Std.', bestTime: '09:30 Uhr', priceFrom: 19, ticket: 'Wochen vorher online buchen' },
  { name: 'Markusdom & Markusplatz', citySlug: 'venedig', countrySlug: 'italien', regionSlug: 'gardasee-adria', district: 'San Marco', category: 'Wahrzeichen & UNESCO', duration: '1,5 – 2 Std.', bestTime: 'Früh morgens oder abends', priceFrom: 18, ticket: 'Skip-the-Line für Markusdom ratsam' },
  { name: 'Torre de Belém', citySlug: 'lissabon', countrySlug: 'portugal', regionSlug: 'lissabon-kueste', district: 'Belém', category: 'UNESCO & Wahrzeichen', duration: '1 Std.', bestTime: 'Vormittag', priceFrom: 12, ticket: 'Mit Lisboa Card oft inklusive' },
];

const countries = [];
const regions = [];
const cities = [];
const hotels = [];
const excursions = [];

for (const cSpec of NEW_COUNTRIES_SPEC) {
  if (!existingCountrySlugs.has(cSpec.slug)) {
    const heroImage = IMAGE_BY_VIBE[cSpec.vibe] || '/images/mallorca.jpg';
    countries.push({
      slug: cSpec.slug,
      name: cSpec.name,
      flag: cSpec.flag,
      subtitle: cSpec.subtitle,
      heroImage,
      flightTime: cSpec.flightTime,
      bestTime: cSpec.bestTime,
      avgTemp: cSpec.avgTemp,
      currency: cSpec.currency,
      startingPrice: cSpec.startingPrice,
      seoTitle: `Urlaub in ${cSpec.name} buchen — Hotels, Städte & Tipps | www.verduften.de`,
      seoDescription: `${cSpec.name} Urlaub ab ${cSpec.startingPrice} €: Die schönsten Regionen, Städte, Hotels, Sehenswürdigkeiten & Ausflüge in ${cSpec.name} entdecken.`,
      intro: `${cSpec.name} begeistert Reisende mit ${cSpec.subtitle.toLowerCase()}. Ob Städtetrip, Strandurlaub oder Rundreise – hier findest du alle Top-Regionen, handverlesene Hotels, Sehenswürdigkeiten und direkte Angebote.`,
      seoGuide: `${cSpec.name} zählt zu den beliebtesten Reisezielen weltweit. Die beste Reisezeit liegt zwischen ${cSpec.bestTime}, bei durchschnittlich ${cSpec.avgTemp}. Flüge ab Deutschland dauern rund ${cSpec.flightTime}.`,
      climateTable: buildClimateTable(cSpec.baseTemp, Boolean(cSpec.isSouthernHemisphere), Boolean(cSpec.isTropical)),
      travelFacts: {
        entryVisa: 'Reisepass bzw. Personalausweis je nach Zielregion erforderlich (mind. 6 Monate Gültigkeit bei Fernreisen).',
        currencyTipping: `Landeswährung: ${cSpec.currency}. Kartenzahlung ist in Städten und Hotels weit verbreitet.`,
        powerSockets: 'Je nach Region ggf. Reiseadapter empfohlen.',
        healthWater: 'Reiseapotheke & ggf. Auslandskrankenversicherung empfehlenswert.',
        rentalCarTip: 'Mietwagen und Transfers lassen sich bequem vorab dazubuchen.',
      },
      highlights: [
        `Top-Städte & Urlaubsorte in ${cSpec.name}`,
        `Handverlesene Hotels ab ${cSpec.startingPrice} €`,
        `Sehenswürdigkeiten & Erlebnisse vor Ort`,
      ],
      faqs: [
        {
          q: `Wann ist die beste Reisezeit für ${cSpec.name}?`,
          a: `Die optimale Reisezeit für ${cSpec.name} liegt zwischen ${cSpec.bestTime} bei rund ${cSpec.avgTemp} Durchschnittstemperatur.`,
        },
        {
          q: `Wie lange dauert der Flug nach ${cSpec.name}?`,
          a: `Die Flugzeit ab Deutschland nach ${cSpec.name} beträgt ca. ${cSpec.flightTime}.`,
        },
        {
          q: `Was kostet ein Urlaub in ${cSpec.name}?`,
          a: `Reiseangebote und Hotels in ${cSpec.name} starten auf verduften.de bereits ab ${cSpec.startingPrice} € pro Person.`,
        },
      ],
    });
  }

  for (const rSpec of cSpec.regions) {
    const heroImage = IMAGE_BY_VIBE[cSpec.vibe] || '/images/mallorca.jpg';
    if (!existingRegionSlugs.has(rSpec.slug)) {
      regions.push({
        slug: rSpec.slug,
        countrySlug: cSpec.slug,
        name: rSpec.name,
        tagline: rSpec.tagline,
        heroImage,
        avgTemp: cSpec.avgTemp,
        bestMonths: cSpec.bestTime,
        flightTime: cSpec.flightTime,
        idealFor: ['Städtereisen', 'Kultur & Genuss', 'Erholung'],
        seoTitle: `${rSpec.name} (${cSpec.name}) Urlaub & Hotels | www.verduften.de`,
        seoDescription: `${rSpec.name} in ${cSpec.name}: ${rSpec.tagline}. Top-Städte, Hotels, Sehenswürdigkeiten & aktuelle Reiseangebote ab ${cSpec.startingPrice} €.`,
        description: `${rSpec.name} gehört zu den faszinierendsten Regionen in ${cSpec.name}. ${rSpec.tagline} – perfekt für abwechslungsreiche Urlaubstage zwischen Kultur, Kulinarik und Entspannung.`,
        highlights: [
          rSpec.tagline,
          `Direkte Flugverbindungen (${cSpec.flightTime})`,
          `Handverlesene Hotels & Erlebnisse in ${rSpec.name}`,
        ],
        faqs: [
          {
            q: `Welche Orte in ${rSpec.name} sind besonders empfehlenswert?`,
            a: `Zu den Top-Zielen in ${rSpec.name} zählen ${rSpec.cities.map((ci) => ci.name).join(' und ')}.`,
          },
          {
            q: `Wann lohnt sich eine Reise nach ${rSpec.name}?`,
            a: `Besonders angenehm ist ${rSpec.name} zwischen ${cSpec.bestTime}.`,
          },
        ],
      });
    }

    for (const citySpec of rSpec.cities) {
      const key = `${rSpec.slug}::${citySpec.slug}`;
      if (!existingCitySlugs.has(key)) {
        cities.push({
          slug: citySpec.slug,
          name: citySpec.name,
          countrySlug: cSpec.slug,
          regionSlug: rSpec.slug,
          tagline: `${citySpec.name} entdecken: ${citySpec.beachType} in ${rSpec.name}`,
          description: `${citySpec.name} in ${rSpec.name} (${cSpec.name}) verbindet authentisches Flair mit erstklassigen Hotels, bekannten Sehenswürdigkeiten und vielseitigen Stadterlebnissen. Ob Kurztrip oder Haupturlaub – hier findest du passende Angebote.`,
          heroImage,
          airportTransfer: citySpec.transfer,
          beachType: citySpec.beachType,
          priceLevel: citySpec.priceLevel,
          suitability: {
            familien: 82,
            paare: 92,
            aktiv: 88,
            nachtleben: 84,
          },
          bestFor: ['Städtereisen', 'Kultur & Genuss', 'Paare & Entdecker'],
          insiderTips: [
            `Beliebte Sehenswürdigkeiten in ${citySpec.name} früh morgens besuchen.`,
            `Lokale Spezialitäten abseits der Hauptboulevards probieren.`,
            `Flughafentransfer (${citySpec.transfer}) vorab einplanen.`,
          ],
          seoTitle: `${citySpec.name} Urlaub & Hotels (${cSpec.name}) | www.verduften.de`,
          seoDescription: `${citySpec.name} (${rSpec.name}): Hotels, Sehenswürdigkeiten, Stadterlebnisse & Tipps für deine Reise nach ${cSpec.name}.`,
        });
      }

      // 2 curated hotels per city
      const hotelConfigs = [
        { suffix: 'grand-hotel', titlePrefix: 'Grand Hotel', stars: 5, rating: 9.2, priceOffset: 160, boardTypes: ['Frühstück', 'Halbpension'] },
        { suffix: 'boutique-suites', titlePrefix: 'Boutique Suites', stars: 4, rating: 8.9, priceOffset: 40, boardTypes: ['Ohne Verpflegung', 'Frühstück'] },
      ];

      for (const hCfg of hotelConfigs) {
        const hotelSlug = `${citySpec.slug}-${hCfg.suffix}`;
        if (!existingHotelSlugs.has(hotelSlug)) {
          existingHotelSlugs.add(hotelSlug);
          const priceFrom = cSpec.startingPrice + hCfg.priceOffset;
          hotels.push({
            slug: hotelSlug,
            name: `${hCfg.titlePrefix} ${citySpec.name}`,
            stars: hCfg.stars,
            rating: hCfg.rating,
            reviewCount: 240 + (citySpec.name.length * 17) % 450,
            recommendationRate: hCfg.stars === 5 ? 95 : 91,
            countrySlug: cSpec.slug,
            regionSlug: rSpec.slug,
            location: `${citySpec.name} Zentrum, ${rSpec.name}`,
            boardTypes: hCfg.boardTypes,
            priceFrom,
            originalPrice: Math.round(priceFrom * 1.18),
            discountPercent: 15,
            image: heroImage,
            gallery: [heroImage, '/images/sparten/pauschalreisen.jpg'],
            tags: ['Zentrale Lage', 'Top-Bewertung', citySpec.name],
            beachDistance: citySpec.beachType,
            airportTransfer: citySpec.transfer,
            description: `Das ${hCfg.stars}-Sterne ${hCfg.titlePrefix} ${citySpec.name} überzeugt mit bester Lage in ${citySpec.name}, modernem Komfort und kurzen Wegen zu den wichtigsten Sehenswürdigkeiten und Restaurants in ${rSpec.name}.`,
            highlights: [
              `Zentrale Lage in ${citySpec.name}`,
              `${hCfg.stars}-Sterne-Komfort & Highspeed-WLAN`,
              `Kurze Wege zu Sehenswürdigkeiten & Erlebnissen`,
            ],
            amenities: ['WLAN inklusive', '24h Rezeption', 'Klimaanlage', 'Concierge-Service', 'Frühstücksrestaurant'],
            roomTypes: [
              { name: 'Komfort-Doppelzimmer', size: '24 m²', guests: '2 Personen', priceFrom },
              { name: 'Superior Zimmer', size: '30 m²', guests: '2–3 Personen', priceFrom: priceFrom + 65 },
            ],
            ratingBreakdown: [
              { label: 'Lage', score: 9.5 },
              { label: 'Service', score: hCfg.rating },
              { label: 'Zimmer', score: hCfg.rating - 0.1 },
              { label: 'Sauberkeit', score: 9.3 },
            ],
          });
        }
      }

      // 2 curated city experiences per city
      const cityExcursions = [
        {
          id: `exp-${citySpec.slug}-stadtfuehrung`,
          title: `${citySpec.name}: Altstadt-Highlights & Insider-Tour`,
          category: 'Kultur & Stadtführung',
          duration: '2,5 Stunden',
          bestTimeOfDay: 'Vormittag (10:00 Uhr)',
          priceFrom: 29,
          rating: 4.8,
          description: `Entdecke die bekanntesten Sehenswürdigkeiten und versteckten Gassen von ${citySpec.name} mit einem erfahrenen lokalen Guide – ideal für den perfekten Überblick am ersten Urlaubstag.`,
        },
        {
          id: `exp-${citySpec.slug}-kulinarik`,
          title: `${citySpec.name}: Kulinarische Genusstour & lokale Spezialitäten`,
          category: 'Kulinarik & Genuss',
          duration: '3 Stunden',
          bestTimeOfDay: 'Später Nachmittag (16:30 Uhr)',
          priceFrom: 49,
          rating: 4.9,
          description: `Koste dich durch authentische Märkte, kleine Manufakturen und beliebte Lokale in ${citySpec.name} und lerne die kulinarische Seite von ${cSpec.name} kennen.`,
        },
      ];

      for (const exc of cityExcursions) {
        excursions.push({
          ...exc,
          countrySlug: cSpec.slug,
          regionSlug: rSpec.slug,
          citySlugs: [citySpec.slug],
          provider: 'GetYourGuide / Viator',
          bookingUrl: `https://www.getyourguide.de/s/?q=${encodeURIComponent(citySpec.name)}`,
          image: heroImage,
        });
      }
    }
  }
}

// Add extra cities in existing countries
for (const extra of EXTRA_CITIES_IN_EXISTING) {
  const key = `${extra.regionSlug}::${extra.slug}`;
  if (!existingCitySlugs.has(key)) {
    const heroImage = '/images/mallorca.jpg';
    cities.push({
      slug: extra.slug,
      name: extra.name,
      countrySlug: extra.countrySlug,
      regionSlug: extra.regionSlug,
      tagline: `${extra.name} entdecken: ${extra.beachType}`,
      description: `${extra.name} bietet ideale Bedingungen für abwechslungsreiche Urlaubstage zwischen Kultur, Kulinarik und Entspannung – inklusive erstklassiger Hotels und Sehenswürdigkeiten.`,
      heroImage,
      airportTransfer: extra.transfer,
      beachType: extra.beachType,
      priceLevel: extra.priceLevel,
      suitability: { familien: 84, paare: 92, aktiv: 88, nachtleben: 82 },
      bestFor: ['Städtereisen', 'Kultur & Genuss', 'Kurzurlaub'],
      insiderTips: [
        `Top-Sehenswürdigkeiten in ${extra.name} vorab online buchen.`,
        `Frühe Morgenstunden für beliebte Fotospots nutzen.`,
      ],
      seoTitle: `${extra.name} Urlaub, Hotels & Sehenswürdigkeiten | www.verduften.de`,
      seoDescription: `${extra.name}: Hotels, Sehenswürdigkeiten, Ausflüge & Tipps direkt vergleichen und buchen auf www.verduften.de.`,
    });
  }
}

// Build Sights array
const sights = CURATED_SIGHTS.map((s) => ({
  slug: slugify(s.name),
  name: s.name,
  countrySlug: s.countrySlug,
  regionSlug: s.regionSlug,
  citySlug: s.citySlug,
  category: s.category,
  district: s.district,
  visitDuration: s.duration,
  bestTime: s.bestTime,
  ticketInfo: s.ticket,
  priceFrom: s.priceFrom,
  image: '/images/sardinia.jpg',
  description: `${s.name} gehört zu den wichtigsten Sehenswürdigkeiten in ${s.district} und zieht jedes Jahr Millionen Besucher aus aller Welt an. Mit der richtigen Planung zu Besuchszeit und Ticketkauf erlebst du das Highlight entspannt und ohne lange Wartezeiten.`,
  highlights: [
    `Kategorie: ${s.category}`,
    `Empfohlene Dauer: ${s.duration}`,
    `Beste Besuchszeit: ${s.bestTime}`,
  ],
  insiderTips: [
    s.ticket,
    `Beste Tageszeit: ${s.bestTime}.`,
    `Lässt sich ideal mit einer geführten Tour oder benachbarten Highlights in ${s.district} kombinieren.`,
  ],
  faqs: [
    {
      q: `Wann ist die beste Zeit für einen Besuch von ${s.name}?`,
      a: `Am ruhigsten und eindrucksvollsten ist ein Besuch von ${s.name} ${s.bestTime.toLowerCase()}.`,
    },
    {
      q: `Wie viel Zeit sollte man für ${s.name} einplanen?`,
      a: `Für ${s.name} empfiehlt sich eine Besuchsdauer von etwa ${s.duration}.`,
    },
    {
      q: `Muss man Tickets für ${s.name} vorab buchen?`,
      a: s.ticket,
    },
  ],
}));

const output = {
  countries,
  regions,
  cities,
  hotels,
  excursions,
  sights,
};

fs.writeFileSync(OUTPUT_PATH, JSON.stringify(output, null, 2), 'utf8');
console.log('Generated src/data/globalExpansion.json:', {
  countries: countries.length,
  regions: regions.length,
  cities: cities.length,
  hotels: hotels.length,
  excursions: excursions.length,
  sights: sights.length,
});
