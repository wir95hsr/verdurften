import type { DealCategory, DealTimeframe, TravelDeal } from '@/types/deal';

export interface RawSpecialsOffer {
  offerId: string;
  slug: string;
  hotelName: string;
  regionName: string;
  countryName: string;
  vibe: DealCategory;
  timeframe: DealTimeframe;
  durationNights: number;
  boardLabel: string;
  thirdFact: string;
  priceAdultEur: number;
  strikePriceEur: number;
  imagePrimary: string;
  imageSecondaryA: string;
  imageSecondaryB: string;
  highlights: [string, string, string];
  honestNote: string;
  regionId: string;
  departures?: string;
}

const MOCK_SPECIALS_OFFERS: RawSpecialsOffer[] = [
  {
    offerId: '16777',
    slug: 'bikini-island-mountain-hotel-port-de-soller-mallorca',
    hotelName: 'Bikini Island & Mountain Hotel Port de Sóller',
    regionName: 'Mallorca',
    countryName: 'Spanien',
    vibe: 'strand',
    timeframe: 'naechster-monat',
    durationNights: 4,
    boardLabel: 'Frühstück',
    thirdFact: 'Direktflug inkl.',
    priceAdultEur: 469,
    strikePriceEur: 799,
    imagePrimary: '/images/mallorca.jpg',
    imageSecondaryA: '/images/sparten/pauschalreisen.jpg',
    imageSecondaryB: '/images/sparten/hotels.jpg',
    highlights: [
      'Adults-Only Designhotel oberhalb der Bucht von Port de Sóller mit Blick auf Tramuntana und Meer',
      'NENI-Restaurant, beheizter Außenpool und kostenfreie Leihräder inklusive',
      'Hin- & Rückflug ab Deutschland sowie Transfer bereits im Paket enthalten',
    ],
    honestNote: 'Die nachhaltige Touristensteuer der Balearen (ca. 3,30 € pro Person/Nacht) wird vor Ort im Hotel berechnet.',
    regionId: '133',
    departures: 'FRA,MUC,DUS,BER',
  },
  {
    offerId: '69748',
    slug: 'amara-dolce-vita-belek-tuerkische-riviera',
    hotelName: 'Ultra All-Inclusive Strandresort in Belek',
    regionName: 'Türkische Riviera',
    countryName: 'Türkei',
    vibe: 'strand',
    timeframe: 'ferien',
    durationNights: 7,
    boardLabel: 'All Inclusive',
    thirdFact: 'Privatstrand',
    priceAdultEur: 489,
    strikePriceEur: 840,
    imagePrimary: '/images/turkey.jpg',
    imageSecondaryA: '/images/sparten/last-minute.jpg',
    imageSecondaryB: '/images/sparten/pauschalreisen.jpg',
    highlights: [
      'Direkte Strandlage mit eigenem Steg, 6 Pools und großem Aquapark',
      '24h Ultra All Inclusive inklusive À-la-carte-Dinner und Markengetränken',
      'Zug-zum-Flug-Ticket und Flughafen-Transfer in Antalya inklusive',
    ],
    honestNote: 'In der Vorsaison (November bis März) haben einige Außenpools und Strandbars wetterabhängige Öffnungszeiten.',
    regionId: '149',
    departures: 'FRA,MUC,DUS,CGN,STR',
  },
  {
    offerId: '2751',
    slug: 'therme-alpen-wellness-chalet-tirol',
    hotelName: 'Panorama-Spa & Thermenhotel im Zillertal',
    regionName: 'Tirol',
    countryName: 'Österreich',
    vibe: 'wellness',
    timeframe: 'wochenende',
    durationNights: 3,
    boardLabel: 'Halbpension',
    thirdFact: 'Spa inkl.',
    priceAdultEur: 239,
    strikePriceEur: 399,
    imagePrimary: '/images/sparten/hotels.jpg',
    imageSecondaryA: '/images/sparten/ferienhaeuser.jpg',
    imageSecondaryB: '/images/sardinia.jpg',
    highlights: [
      '3.000 m² Wellnessbereich mit Infinity-Außenpool, Zirbensauna und Ruheräumen',
      'Verwöhnhalbpension mit alpinem Frühstücksbuffet, Nachmittagsjause & 5-Gänge-Abendmenü',
      'Kostenfreier Late Check-out bis 14:00 Uhr bei Verfügbarkeit am Abreisetag',
    ],
    honestNote: 'Eigenanreise per Auto oder Bahn – für Österreich wird auf Autobahnen eine Vignette benötigt; Ortstaxe ca. 2,50 €/Nacht.',
    regionId: '490',
  },
  {
    offerId: '7140',
    slug: 'crete-boutique-resort-elounda-kreta',
    hotelName: 'Cretan Malia & Elounda Beach Escape',
    regionName: 'Kreta',
    countryName: 'Griechenland',
    vibe: 'strand',
    timeframe: 'naechster-monat',
    durationNights: 7,
    boardLabel: 'Halbpension',
    thirdFact: 'Flug & Transfer',
    priceAdultEur: 549,
    strikePriceEur: 920,
    imagePrimary: '/images/crete.jpg',
    imageSecondaryA: '/images/rhodes.jpg',
    imageSecondaryB: '/images/sparten/pauschalreisen.jpg',
    highlights: [
      'Feinsandige Privatbucht mit kristallklarem Wasser und kostenfreien Sonnenliegen',
      'Authentische kretische Küche aus eigenem Bio-Anbau zum Frühstück & Abendessen',
      'Flug ab vielen deutschen Flughäfen und Hoteltransfer inklusive',
    ],
    honestNote: 'Griechenland erhebt eine Klimaresilienz-Abgabe (ca. 7–10 € pro Zimmer/Nacht), zahlbar direkt beim Check-in.',
    regionId: '46',
    departures: 'FRA,MUC,DUS,HAM',
  },
  {
    offerId: '125221',
    slug: 'ostsee-therme-strandhotel-usedom-ruegen',
    hotelName: 'Dünenhotel & Meerblick-Spa auf Rügen',
    regionName: 'Ostsee & Rügen',
    countryName: 'Deutschland',
    vibe: 'wellness',
    timeframe: 'wochenende',
    durationNights: 2,
    boardLabel: 'Frühstück',
    thirdFact: 'Spa inkl.',
    priceAdultEur: 179,
    strikePriceEur: 295,
    imagePrimary: '/images/sparten/ferienhaeuser.jpg',
    imageSecondaryA: '/images/sparten/hotels.jpg',
    imageSecondaryB: '/images/mallorca.jpg',
    highlights: [
      'Nur 80 Meter bis zum feinen Ostseestrand in Binz, direkt an der Promenade',
      'Eintritt in die hauseigene Saunalandschaft und den beheizten Innenpool inklusive',
      'Bequem ohne Flug per Auto oder ICE erreichbar',
    ],
    honestNote: 'Tiefgaragen-Stellplatz kostet 14 € pro Tag; Kurabgabe der Gemeinde Ostseebad Binz wird separat abgerechnet.',
    regionId: '100080',
  },
  {
    offerId: '103907',
    slug: 'lissabon-altstadt-boutique-staedtetrip',
    hotelName: 'Boutique-Hotel im Herzen von Lissabon (Baixa)',
    regionName: 'Lissabon',
    countryName: 'Portugal',
    vibe: 'staedtetrip',
    timeframe: 'wochenende',
    durationNights: 3,
    boardLabel: 'Frühstück',
    thirdFact: 'Flug inkl.',
    priceAdultEur: 245,
    strikePriceEur: 410,
    imagePrimary: '/images/sparten/fluege.jpg',
    imageSecondaryA: '/images/sparten/hotels.jpg',
    imageSecondaryB: '/images/tenerife.jpg',
    highlights: [
      'Zentrale Lage in der Baixa – Alfama, Tram 28 und Tejo-Ufer fußläufig erreichbar',
      'Rooftop-Terrasse mit Blick über die Dächer Lissabons und frische Pastéis de Nata zum Frühstück',
      'Direktflug ab Deutschland inkl. Handgepäck bereits im Reisepreis enthalten',
    ],
    honestNote: 'Aufgabegepäck ist je nach Airline optional zubuchbar; die City-Tax in Lissabon beträgt 4 € pro Person und Nacht.',
    regionId: '652',
    departures: 'FRA,MUC,BER,DUS',
  },
  {
    offerId: '6439',
    slug: 'hurghada-rotes-meer-korallenriff-all-inclusive',
    hotelName: 'Steigenberger & Red Sea Coral Resort',
    regionName: 'Hurghada',
    countryName: 'Ägypten',
    vibe: 'strand',
    timeframe: 'flexibel',
    durationNights: 7,
    boardLabel: 'All Inclusive',
    thirdFact: 'Hausriff',
    priceAdultEur: 459,
    strikePriceEur: 760,
    imagePrimary: '/images/egypt.jpg',
    imageSecondaryA: '/images/sparten/pauschalreisen.jpg',
    imageSecondaryB: '/images/sparten/last-minute.jpg',
    highlights: [
      'Ganzjährig über 24 °C Luft- und Wassertemperatur – ideal für Sonnenhungrige',
      'Direktes Hausriff zum Schnorcheln und beheizter Lagunenpool im Winter',
      'All Inclusive Verpflegung, Flug und Transfer inbegriffen',
    ],
    honestNote: 'Für Ägypten wird bei Einreise ein Touristenvisum benötigt (ca. 25 USD / 28 € am Flughafen-Schalter erhältlich).',
    regionId: '560',
    departures: 'FRA,MUC,DUS,LEJ,BER',
  },
  {
    offerId: '12010',
    slug: 'salzburger-land-berglodge-aktiv-wellness',
    hotelName: 'Alpin-Lodge & Wanderhotel am Hochkönig',
    regionName: 'Salzburger Land',
    countryName: 'Österreich',
    vibe: 'berge',
    timeframe: 'naechster-monat',
    durationNights: 4,
    boardLabel: 'Halbpension',
    thirdFact: 'Bergbahn inkl.',
    priceAdultEur: 329,
    strikePriceEur: 520,
    imagePrimary: '/images/sparten/ferienhaeuser.jpg',
    imageSecondaryA: '/images/sparten/hotels.jpg',
    imageSecondaryB: '/images/sparten/pauschalreisen.jpg',
    highlights: [
      'Direkt an Wanderwegen und Pisten mit kostenloser Gästekarte für lokale Bergbahnen',
      'Panoramasauna mit Blick auf das Hochkönig-Massiv nach dem Bergtag',
      'Halbpension mit regionalen Produkten aus dem Salzburger Land',
    ],
    honestNote: 'Eigene Anreise; kostenfreier Parkplatz direkt vor der Lodge verfügbar, E-Ladestation gegen Gebühr.',
    regionId: '492',
  },
  {
    offerId: '1083877',
    slug: 'costa-smeralda-sardinien-strandurlaub',
    hotelName: 'Bucht-Resort an der Costa Smeralda',
    regionName: 'Sardinien',
    countryName: 'Italien',
    vibe: 'strand',
    timeframe: 'ferien',
    durationNights: 7,
    boardLabel: 'Halbpension',
    thirdFact: 'Traumbucht',
    priceAdultEur: 629,
    strikePriceEur: 980,
    imagePrimary: '/images/sardinia.jpg',
    imageSecondaryA: '/images/mallorca.jpg',
    imageSecondaryB: '/images/sparten/pauschalreisen.jpg',
    highlights: [
      'Karibik-blaues Wasser und feiner weißer Sand in geschützter Bucht',
      'Italienische Küche auf hohem Niveau mit frisch gegrilltem Fisch und Pasta',
      'Flug ab Deutschland und Transfer nach Olbia enthalten',
    ],
    honestNote: 'Für Ausflüge ins Landesinnere oder zu versteckten Stränden empfiehlt sich ein Mietwagen ab Flughafen Olbia.',
    regionId: '83',
    departures: 'FRA,MUC,DUS,STR',
  },
  {
    offerId: '103621',
    slug: 'teneriffa-sued-vulkan-ocean-resort',
    hotelName: 'Atlantic Ocean Resort Costa Adeje',
    regionName: 'Teneriffa',
    countryName: 'Spanien',
    vibe: 'wellness',
    timeframe: 'flexibel',
    durationNights: 7,
    boardLabel: 'Frühstück',
    thirdFact: 'Infinity-Pool',
    priceAdultEur: 589,
    strikePriceEur: 899,
    imagePrimary: '/images/tenerife.jpg',
    imageSecondaryA: '/images/sparten/hotels.jpg',
    imageSecondaryB: '/images/sparten/pauschalreisen.jpg',
    highlights: [
      'Ewiger Frühling an der sonnigen Südwestküste mit Blick auf La Gomera',
      'Großzügiger Thalasso- & Spa-Bereich mit Meerwasserpools',
      'Direktflug nach Teneriffa Süd und Hoteltransfer inklusive',
    ],
    honestNote: 'Der Strand an der Costa Adeje besteht stellenweise aus dunklem Vulkansand – genau dafür liegen Badeschuhe bereit.',
    regionId: '135',
    departures: 'FRA,MUC,DUS,HAM,BER',
  },
  {
    offerId: '247181',
    slug: 'phuket-palmenstrand-luxury-escape-thailand',
    hotelName: 'Kata Beach Palm Resort & Spa',
    regionName: 'Phuket',
    countryName: 'Thailand',
    vibe: 'strand',
    timeframe: 'flexibel',
    durationNights: 10,
    boardLabel: 'Frühstück',
    thirdFact: 'Langstrecke inkl.',
    priceAdultEur: 1049,
    strikePriceEur: 1590,
    imagePrimary: '/images/thailand.jpg',
    imageSecondaryA: '/images/sparten/pauschalreisen.jpg',
    imageSecondaryB: '/images/sparten/fluege.jpg',
    highlights: [
      'Tropische Gartenanlage nur wenige Schritte vom breiten Sandstrand von Kata',
      'Inklusive Hin- & Rückflug, 20 kg Aufgabegepäck und Privattransfer auf Phuket',
      'Authentische Thai-Massagen im Garten-Pavillon zubuchbar',
    ],
    honestNote: 'Beste Reisezeit für Thailands Westküste ist November bis April; von Mai bis Oktober sind kurze Tropenschauer möglich.',
    regionId: '908',
    departures: 'FRA,MUC',
  },
  {
    offerId: '68571',
    slug: 'lindos-bay-rhodos-aegaeis-kurztrip',
    hotelName: 'Lindos Breeze & Acropolis View Hotel',
    regionName: 'Rhodos',
    countryName: 'Griechenland',
    vibe: 'staedtetrip',
    timeframe: 'naechster-monat',
    durationNights: 5,
    boardLabel: 'Halbpension',
    thirdFact: 'Flug inkl.',
    priceAdultEur: 439,
    strikePriceEur: 699,
    imagePrimary: '/images/rhodes.jpg',
    imageSecondaryA: '/images/crete.jpg',
    imageSecondaryB: '/images/sparten/hotels.jpg',
    highlights: [
      'Kombination aus Baden in der St.-Pauls-Bucht und weißgetünchter Altstadt von Lindos',
      'Nur 45 Minuten Transfer ab Flughafen Rhodos; Altstadt Rhodos-Stadt leicht erreichbar',
      'Halbpension mit griechischer Meze und Meerblick-Terrasse',
    ],
    honestNote: 'Die Altstadt von Lindos ist autofrei – die letzten 250 Meter zum Kofferabstellen werden per Hotel-Shuttle erledigt.',
    regionId: '59',
    departures: 'FRA,MUC,DUS,BER',
  },
  {
    offerId: '17913',
    slug: 'kaernten-see-und-berg-auszeit-oesterreich',
    hotelName: 'Berg- & See-Refugium am Wörthersee',
    regionName: 'Kärnten',
    countryName: 'Österreich',
    vibe: 'berge',
    timeframe: 'wochenende',
    durationNights: 3,
    boardLabel: 'Frühstück',
    thirdFact: 'Seezugang',
    priceAdultEur: 229,
    strikePriceEur: 360,
    imagePrimary: '/images/sparten/hotels.jpg',
    imageSecondaryA: '/images/sparten/ferienhaeuser.jpg',
    imageSecondaryB: '/images/sardinia.jpg',
    highlights: [
      'Eigener Badesteg am türkisblauen See plus Panorama-Wanderwege direkt hinter dem Haus',
      'Reichhaltiges Kärntner Bauernfrühstück auf der Seeterrasse',
      'Kärnten Card für über 100 Ausflugsziele in der Region inklusive',
    ],
    honestNote: 'Eigenanreise; Haustiere sind auf Anfrage gegen 18 €/Nacht (ohne Futter) willkommen.',
    regionId: '495',
  },
  {
    offerId: '83780',
    slug: 'barcelona-city-beach-wochenende-spanien',
    hotelName: 'Urban Design Hotel zwischen Rambla & Strand',
    regionName: 'Barcelona',
    countryName: 'Spanien',
    vibe: 'staedtetrip',
    timeframe: 'wochenende',
    durationNights: 3,
    boardLabel: 'Ohne Verpflegung',
    thirdFact: 'Flug inkl.',
    priceAdultEur: 235,
    strikePriceEur: 390,
    imagePrimary: '/images/sparten/fluege.jpg',
    imageSecondaryA: '/images/mallorca.jpg',
    imageSecondaryB: '/images/sparten/hotels.jpg',
    highlights: [
      'Metro-Station direkt um die Ecke: 10 Min. bis zur Sagrada Família oder zum Barceloneta-Strand',
      'Moderne Zimmer mit schnellem WLAN und begehbarer Regendusche',
      'Inklusive Hin- & Rückflug ab Deutschland',
    ],
    honestNote: 'Ohne Verpflegung – ideal, um die Markthalle La Boqueria und die Tapas-Bars im El Born zu entdecken.',
    regionId: '591',
    departures: 'FRA,MUC,DUS,BER,HAM',
  },
];

function mapRawOfferToTravelDeal(raw: RawSpecialsOffer): TravelDeal {
  const discountPercent = Math.max(
    5,
    Math.round(((raw.strikePriceEur - raw.priceAdultEur) / raw.strikePriceEur) * 100),
  );
  const query = new URLSearchParams({
    regionId: raw.regionId,
    giataId: raw.offerId,
    duration: `${raw.durationNights}-${raw.durationNights}`,
    adults: '2',
  });
  if (raw.departures) {
    query.set('departures', raw.departures);
  }

  return {
    id: `spl-${raw.offerId}`,
    slug: raw.slug,
    title: raw.hotelName,
    destination: raw.regionName,
    country: raw.countryName,
    category: raw.vibe,
    timeframe: raw.timeframe,
    nights: raw.durationNights,
    boardType: raw.boardLabel,
    pricePerPerson: raw.priceAdultEur,
    originalPrice: raw.strikePriceEur,
    discountPercent,
    heroImage: raw.imagePrimary,
    galleryImages: [raw.imageSecondaryA, raw.imageSecondaryB],
    highlights: raw.highlights,
    goodToKnow: raw.honestNote,
    specialsOfferId: raw.offerId,
    specialsDeepLink: `https://b2b.specials.de/index/jump/119/2780/993296/?${query.toString()}`,
    thirdFact: raw.thirdFact,
  };
}

/**
 * Zentrale Datenquelle für alle Reisedeals.
 * Kann später nahtlos durch einen Live-API-/XML-/CSV-Feed oder Supabase-Sync ersetzt werden.
 */
async function fetchRawSpecialsOffers(): Promise<RawSpecialsOffer[]> {
  return MOCK_SPECIALS_OFFERS;
}

export async function getAllDeals(): Promise<TravelDeal[]> {
  const rawOffers = await fetchRawSpecialsOffers();
  return rawOffers.map(mapRawOfferToTravelDeal);
}

export async function getDealBySlug(slug: string): Promise<TravelDeal | undefined> {
  const deals = await getAllDeals();
  return deals.find((d) => d.slug === slug);
}

export async function getAllDealSlugs(): Promise<string[]> {
  const deals = await getAllDeals();
  return deals.map((d) => d.slug);
}
