import fs from 'node:fs';
import path from 'node:path';

const TRAVEL_PATH = path.resolve('src/data/travelData.json');
const EXPANSION_PATH = path.resolve('src/data/globalExpansion.json');
const SPECIALS_PATH = path.resolve('src/data/specialsLive.json');
const WORLD_OUT_PATH = path.resolve('src/data/worldCatalog.json');
const SQL_OUT_PATH = path.resolve('migrations/0002_seed_catalog.sql');

const travelData = JSON.parse(fs.readFileSync(TRAVEL_PATH, 'utf8'));
const expansionData = JSON.parse(fs.readFileSync(EXPANSION_PATH, 'utf8'));
const specialsData = JSON.parse(fs.readFileSync(SPECIALS_PATH, 'utf8'));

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

function buildClimateTable(baseTemp, isSouth = false, isTrop = false) {
  const months = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
  const curve = isTrop
    ? [0, 1, 2, 2, 1, 0, 0, 0, 0, 1, 1, 0]
    : isSouth
      ? [12, 12, 10, 6, 2, -2, -4, -3, 1, 5, 8, 11]
      : [-6, -4, 0, 4, 8, 12, 15, 15, 11, 6, 1, -4];

  return months.map((month, idx) => {
    const airTemp = Math.max(2, Math.round(baseTemp + curve[idx]));
    const waterTemp = airTemp >= 16 ? Math.min(29, Math.max(16, airTemp - 2)) : null;
    const sunHours = isTrop ? 8 : Math.max(3, Math.min(12, Math.round(6 + curve[idx] * 0.3)));
    const rainDays = isTrop ? (idx >= 5 && idx <= 9 ? 14 : 5) : Math.max(2, Math.round(10 - curve[idx] * 0.4));
    return { month, airTemp, waterTemp, sunHours, rainDays, recommended: airTemp >= 18 || (isTrop && rainDays <= 8) };
  });
}

// 28 additional countries to reach ~70 countries across all continents
const EXTRA_WORLD_COUNTRIES = [
  { slug: 'irland', name: 'Irland', flag: '🇮🇪', subtitle: 'Grüne Insel, Dublin & Wild Atlantic Way', vibe: 'island', flightTime: '2 Std.', bestTime: 'Mai – September', avgTemp: '16 °C', currency: 'Euro (EUR)', startingPrice: 279, baseTemp: 11, continent: 'Europa', cities: [{ slug: 'dublin', name: 'Dublin', regionSlug: 'dublin-ostirland', regionName: 'Dublin & Ostirland' }, { slug: 'galway', name: 'Galway', regionSlug: 'wild-atlantic-way', regionName: 'Wild Atlantic Way' }] },
  { slug: 'belgien', name: 'Belgien', flag: '🇧🇪', subtitle: 'Brügge, Brüssel, Antwerpen & Nordsee', vibe: 'city', flightTime: '1 Std. / Bahn', bestTime: 'April – Oktober', avgTemp: '17 °C', currency: 'Euro (EUR)', startingPrice: 189, baseTemp: 12, continent: 'Europa', cities: [{ slug: 'bruessel', name: 'Brüssel', regionSlug: 'bruessel-flandern', regionName: 'Brüssel & Flandern' }, { slug: 'bruegge', name: 'Brügge', regionSlug: 'bruessel-flandern', regionName: 'Brüssel & Flandern' }] },
  { slug: 'daenemark', name: 'Dänemark', flag: '🇩🇰', subtitle: 'Kopenhagen, Nordsee-Dünen & Hygge', vibe: 'island', flightTime: '1,5 Std. / Auto', bestTime: 'Mai – September', avgTemp: '17 °C', currency: 'Dänische Krone (DKK)', startingPrice: 239, baseTemp: 10, continent: 'Europa', cities: [{ slug: 'kopenhagen', name: 'Kopenhagen', regionSlug: 'kopenhagen-seeland', regionName: 'Kopenhagen & Seeland' }, { slug: 'aarhus', name: 'Aarhus', regionSlug: 'juetland-nordsee', regionName: 'Jütland & Nordsee' }] },
  { slug: 'finnland', name: 'Finnland', flag: '🇫🇮', subtitle: 'Helsinki, Seenplatte & Lappland-Winter', vibe: 'mountain', flightTime: '2,5 Std.', bestTime: 'Juni – August / Dez – März', avgTemp: '14 °C', currency: 'Euro (EUR)', startingPrice: 329, baseTemp: 7, continent: 'Europa', cities: [{ slug: 'helsinki', name: 'Helsinki', regionSlug: 'helsinki-suedfinnland', regionName: 'Helsinki & Südfinnland' }, { slug: 'rovaniemi', name: 'Rovaniemi (Lappland)', regionSlug: 'lappland-polarlicht', regionName: 'Lappland' }] },
  { slug: 'estland', name: 'Estland', flag: '🇪🇪', subtitle: 'Mittelalterliches Tallinn & Ostsee', vibe: 'city', flightTime: '2 Std.', bestTime: 'Mai – September', avgTemp: '16 °C', currency: 'Euro (EUR)', startingPrice: 219, baseTemp: 8, continent: 'Europa', cities: [{ slug: 'tallinn', name: 'Tallinn', regionSlug: 'tallinn-nordestland', regionName: 'Tallinn & Ostseeküste' }] },
  { slug: 'lettland', name: 'Lettland', flag: '🇱🇻', subtitle: 'Jugendstil-Perle Riga & Jūrmala-Strand', vibe: 'city', flightTime: '2 Std.', bestTime: 'Mai – September', avgTemp: '17 °C', currency: 'Euro (EUR)', startingPrice: 199, baseTemp: 9, continent: 'Europa', cities: [{ slug: 'riga', name: 'Riga', regionSlug: 'riga-jurmala', regionName: 'Riga & Jūrmala' }] },
  { slug: 'litauen', name: 'Litauen', flag: '🇱🇹', subtitle: 'Vilnius, Kurische Nehrung & Ostsee', vibe: 'city', flightTime: '2 Std.', bestTime: 'Mai – September', avgTemp: '17 °C', currency: 'Euro (EUR)', startingPrice: 199, baseTemp: 9, continent: 'Europa', cities: [{ slug: 'vilnius', name: 'Vilnius', regionSlug: 'vilnius-kurische-nehrung', regionName: 'Vilnius & Kurische Nehrung' }] },
  { slug: 'rumaenien', name: 'Rumänien', flag: '🇷🇴', subtitle: 'Bukarest, Transsilvanien & Schwarzmeerküste', vibe: 'mountain', flightTime: '2,5 Std.', bestTime: 'Mai – Oktober', avgTemp: '20 °C', currency: 'Rumänischer Leu (RON)', startingPrice: 229, baseTemp: 13, continent: 'Europa', cities: [{ slug: 'bukarest', name: 'Bukarest', regionSlug: 'bukarest-transsilvanien', regionName: 'Bukarest & Transsilvanien' }, { slug: 'brasov', name: 'Brașov (Kronstadt)', regionSlug: 'bukarest-transsilvanien', regionName: 'Bukarest & Transsilvanien' }] },
  { slug: 'montenegro', name: 'Montenegro', flag: '🇲🇪', subtitle: 'Bucht von Kotor, Budva & Adria-Berge', vibe: 'mediterranean', flightTime: '2 Std.', bestTime: 'Mai – Oktober', avgTemp: '24 °C', currency: 'Euro (EUR)', startingPrice: 329, baseTemp: 18, continent: 'Europa', cities: [{ slug: 'kotor', name: 'Kotor', regionSlug: 'bucht-von-kotor-budva', regionName: 'Bucht von Kotor & Budva' }, { slug: 'budva', name: 'Budva', regionSlug: 'bucht-von-kotor-budva', regionName: 'Bucht von Kotor & Budva' }] },
  { slug: 'albanien', name: 'Albanien', flag: '🇦🇱', subtitle: 'Albanische Riviera, Ksamil & Geheimtipps', vibe: 'beach', flightTime: '2,5 Std.', bestTime: 'Mai – Oktober', avgTemp: '25 °C', currency: 'Albanischer Lek (ALL)', startingPrice: 289, baseTemp: 19, continent: 'Europa', cities: [{ slug: 'tirana', name: 'Tirana', regionSlug: 'albanische-riviera', regionName: 'Albanische Riviera & Tirana' }, { slug: 'saranda-ksamil', name: 'Saranda & Ksamil', regionSlug: 'albanische-riviera', regionName: 'Albanische Riviera & Tirana' }] },
  { slug: 'slowenien', name: 'Slowenien', flag: '🇸🇮', subtitle: 'Ljubljana, Bleder See & Adria', vibe: 'mountain', flightTime: '1,5 Std. / Auto', bestTime: 'Mai – Oktober', avgTemp: '20 °C', currency: 'Euro (EUR)', startingPrice: 239, baseTemp: 13, continent: 'Europa', cities: [{ slug: 'ljubljana', name: 'Ljubljana', regionSlug: 'ljubljana-bled', regionName: 'Ljubljana & Bleder See' }, { slug: 'bled', name: 'Bled', regionSlug: 'ljubljana-bled', regionName: 'Ljubljana & Bleder See' }] },
  { slug: 'slowakei', name: 'Slowakei', flag: '🇸🇰', subtitle: 'Bratislava, Donau & Hohe Tatra', vibe: 'city', flightTime: '1,5 Std.', bestTime: 'April – Oktober', avgTemp: '19 °C', currency: 'Euro (EUR)', startingPrice: 189, baseTemp: 12, continent: 'Europa', cities: [{ slug: 'bratislava', name: 'Bratislava', regionSlug: 'bratislava-tatra', regionName: 'Bratislava & Hohe Tatra' }] },
  { slug: 'suedkorea', name: 'Südkorea', flag: '🇰🇷', subtitle: 'Seoul, K-Culture, Paläste & Busan', vibe: 'city', flightTime: '11 Std.', bestTime: 'April – Juni & Sep – Nov', avgTemp: '18 °C', currency: 'Südkoreanischer Won (KRW)', startingPrice: 999, baseTemp: 15, continent: 'Asien', cities: [{ slug: 'seoul', name: 'Seoul', regionSlug: 'seoul-busan', regionName: 'Seoul & Busan' }, { slug: 'busan', name: 'Busan', regionSlug: 'seoul-busan', regionName: 'Seoul & Busan' }] },
  { slug: 'malaysia', name: 'Malaysia', flag: '🇲🇾', subtitle: 'Kuala Lumpur, Langkawi & Tropeninseln', vibe: 'tropical', flightTime: '12,5 Std.', bestTime: 'Ganzjährig', avgTemp: '30 °C', currency: 'Malaysischer Ringgit (MYR)', startingPrice: 879, baseTemp: 28, isTrop: true, continent: 'Asien', cities: [{ slug: 'kuala-lumpur', name: 'Kuala Lumpur', regionSlug: 'kuala-lumpur-langkawi', regionName: 'Kuala Lumpur & Langkawi' }, { slug: 'langkawi', name: 'Langkawi', regionSlug: 'kuala-lumpur-langkawi', regionName: 'Kuala Lumpur & Langkawi' }] },
  { slug: 'philippinen', name: 'Philippinen', flag: '🇵🇭', subtitle: 'Palawan, Boracay & 7.000 Trauminseln', vibe: 'tropical', flightTime: '14 Std.', bestTime: 'Dezember – Mai', avgTemp: '30 °C', currency: 'Philippinischer Peso (PHP)', startingPrice: 999, baseTemp: 28, isTrop: true, continent: 'Asien', cities: [{ slug: 'el-nido-palawan', name: 'El Nido (Palawan)', regionSlug: 'palawan-boracay', regionName: 'Palawan & Boracay' }, { slug: 'boracay', name: 'Boracay', regionSlug: 'palawan-boracay', regionName: 'Palawan & Boracay' }] },
  { slug: 'katar', name: 'Katar', flag: '🇶🇦', subtitle: 'Doha-Skyline, Wüstensafaris & Luxushotels', vibe: 'desert', flightTime: '6 Std.', bestTime: 'Oktober – April', avgTemp: '29 °C', currency: 'Katar-Riyal (QAR)', startingPrice: 699, baseTemp: 28, continent: 'Naher Osten', cities: [{ slug: 'doha', name: 'Doha', regionSlug: 'doha-katar', regionName: 'Doha & Wüste' }] },
  { slug: 'jordanien', name: 'Jordanien', flag: '🇯🇴', subtitle: 'Felsenstadt Petra, Wadi Rum & Totes Meer', vibe: 'desert', flightTime: '4,5 Std.', bestTime: 'März – Mai & Sep – Nov', avgTemp: '24 °C', currency: 'Jordanischer Dinar (JOD)', startingPrice: 649, baseTemp: 22, continent: 'Naher Osten', cities: [{ slug: 'amman', name: 'Amman', regionSlug: 'petra-wadi-rum', regionName: 'Petra, Wadi Rum & Aqaba' }, { slug: 'aqaba', name: 'Aqaba (Rotes Meer)', regionSlug: 'petra-wadi-rum', regionName: 'Petra, Wadi Rum & Aqaba' }] },
  { slug: 'argentinien', name: 'Argentinien', flag: '🇦🇷', subtitle: 'Buenos Aires, Patagonien & Iguazú', vibe: 'city', flightTime: '14 Std.', bestTime: 'Oktober – April', avgTemp: '21 °C', currency: 'Argentinischer Peso (ARS)', startingPrice: 1099, baseTemp: 18, isSouth: true, continent: 'Südamerika', cities: [{ slug: 'buenos-aires', name: 'Buenos Aires', regionSlug: 'buenos-aires-patagonien', regionName: 'Buenos Aires & Patagonien' }] },
  { slug: 'peru', name: 'Peru', flag: '🇵🇪', subtitle: 'Lima, Cusco & Inka-Weltwunder Machu Picchu', vibe: 'mountain', flightTime: '13 Std.', bestTime: 'Mai – Oktober', avgTemp: '20 °C', currency: 'Peruanischer Sol (PEN)', startingPrice: 1149, baseTemp: 18, isSouth: true, continent: 'Südamerika', cities: [{ slug: 'lima', name: 'Lima', regionSlug: 'lima-cusco-machu-picchu', regionName: 'Lima, Cusco & Machu Picchu' }, { slug: 'cusco', name: 'Cusco', regionSlug: 'lima-cusco-machu-picchu', regionName: 'Lima, Cusco & Machu Picchu' }] },
  { slug: 'kolumbien', name: 'Kolumbien', flag: '🇨🇴', subtitle: 'Cartagena, Medellín & Karibik', vibe: 'tropical', flightTime: '11,5 Std.', bestTime: 'Dezember – März', avgTemp: '27 °C', currency: 'Kolumbianischer Peso (COP)', startingPrice: 949, baseTemp: 26, isTrop: true, continent: 'Südamerika', cities: [{ slug: 'cartagena', name: 'Cartagena', regionSlug: 'cartagena-medellin', regionName: 'Cartagena & Medellín' }] },
  { slug: 'costa-rica', name: 'Costa Rica', flag: '🇨🇷', subtitle: 'Pura Vida, Regenwald, Vulkane & Pazifik', vibe: 'tropical', flightTime: '12 Std.', bestTime: 'Dezember – April', avgTemp: '28 °C', currency: 'Costa-Rica-Colón (CRC)', startingPrice: 1049, baseTemp: 26, isTrop: true, continent: 'Mittelamerika', cities: [{ slug: 'san-jose-cr', name: 'San José', regionSlug: 'guanacaste-arenal', regionName: 'Guanacaste & Arenal' }, { slug: 'tamarindo', name: 'Tamarindo', regionSlug: 'guanacaste-arenal', regionName: 'Guanacaste & Arenal' }] },
  { slug: 'jamaika', name: 'Jamaika', flag: '🇯🇲', subtitle: 'Montego Bay, Reggae & Karibikbuchten', vibe: 'tropical', flightTime: '10,5 Std.', bestTime: 'November – April', avgTemp: '29 °C', currency: 'Jamaika-Dollar (JMD)', startingPrice: 1099, baseTemp: 27, isTrop: true, continent: 'Karibik', cities: [{ slug: 'montego-bay', name: 'Montego Bay', regionSlug: 'montego-bay-negril', regionName: 'Montego Bay & Negril' }] },
  { slug: 'kenia', name: 'Kenia', flag: '🇰🇪', subtitle: 'Masai Mara Safari & Diani Beach', vibe: 'tropical', flightTime: '8,5 Std.', bestTime: 'Jan – März & Jul – Okt', avgTemp: '28 °C', currency: 'Kenia-Schilling (KES)', startingPrice: 999, baseTemp: 26, isTrop: true, continent: 'Afrika', cities: [{ slug: 'mombasa-diani-beach', name: 'Diani Beach (Mombasa)', regionSlug: 'diani-beach-safari', regionName: 'Diani Beach & Safari' }] },
  { slug: 'namibia', name: 'Namibia', flag: '🇳🇦', subtitle: 'Sossusvlei-Dünen, Etosha & Weite', vibe: 'desert', flightTime: '10 Std.', bestTime: 'Mai – Oktober', avgTemp: '24 °C', currency: 'Namibia-Dollar (NAD)', startingPrice: 1199, baseTemp: 22, isSouth: true, continent: 'Afrika', cities: [{ slug: 'windhoek', name: 'Windhoek', regionSlug: 'windhoek-sossusvlei', regionName: 'Windhoek & Sossusvlei' }] },
  { slug: 'seychellen', name: 'Seychellen', flag: '🇸🇨', subtitle: 'Granitfelsen, Mahé, Praslin & La Digue', vibe: 'tropical', flightTime: '9,5 Std.', bestTime: 'April – Oktober', avgTemp: '29 °C', currency: 'Seychellen-Rupie (SCR)', startingPrice: 1299, baseTemp: 27, isTrop: true, continent: 'Indischer Ozean', cities: [{ slug: 'mahe', name: 'Mahé', regionSlug: 'mahe-praslin', regionName: 'Mahé, Praslin & La Digue' }, { slug: 'praslin', name: 'Praslin', regionSlug: 'mahe-praslin', regionName: 'Mahé, Praslin & La Digue' }] },
  { slug: 'australien', name: 'Australien', flag: '🇦🇺', subtitle: 'Sydney, Great Barrier Reef & Outback', vibe: 'city', flightTime: '20 – 22 Std.', bestTime: 'September – Mai', avgTemp: '23 °C', currency: 'Australischer Dollar (AUD)', startingPrice: 1399, baseTemp: 20, isSouth: true, continent: 'Ozeanien', cities: [{ slug: 'sydney', name: 'Sydney', regionSlug: 'sydney-melbourne', regionName: 'Sydney & Melbourne' }, { slug: 'melbourne', name: 'Melbourne', regionSlug: 'sydney-melbourne', regionName: 'Sydney & Melbourne' }] },
  { slug: 'neuseeland', name: 'Neuseeland', flag: '🇳🇿', subtitle: 'Auckland, Fjorde & Herr-der-Ringe-Natur', vibe: 'mountain', flightTime: '23 Std.', bestTime: 'November – April', avgTemp: '18 °C', currency: 'Neuseeland-Dollar (NZD)', startingPrice: 1499, baseTemp: 15, isSouth: true, continent: 'Ozeanien', cities: [{ slug: 'auckland', name: 'Auckland', regionSlug: 'auckland-queenstown', regionName: 'Auckland & Queenstown' }, { slug: 'queenstown', name: 'Queenstown', regionSlug: 'auckland-queenstown', regionName: 'Auckland & Queenstown' }] },
];

const EXTRA_SIGHTS = [
  { name: 'Sydney Opera House', citySlug: 'sydney', countrySlug: 'australien', regionSlug: 'sydney-melbourne', district: 'Bennelong Point', category: 'UNESCO & Architektur', duration: '1,5 Std.', bestTime: 'Sonnenuntergang am Hafen', priceFrom: 28, ticket: 'Führung oder Konzertticket vorab online buchen' },
  { name: 'Machu Picchu', citySlug: 'cusco', countrySlug: 'peru', regionSlug: 'lima-cusco-machu-picchu', district: 'Heiliges Tal / Aguas Calientes', category: 'Weltwunder & Inka-Stätte', duration: 'Halbtag / Tagestour', bestTime: 'Früh morgens (06:00 – 09:00 Uhr)', priceFrom: 55, ticket: 'Streng limitierte Circuits Monate im Voraus reservieren' },
  { name: 'Felsenstadt Petra', citySlug: 'amman', countrySlug: 'jordanien', regionSlug: 'petra-wadi-rum', district: 'Wadi Musa', category: 'Weltwunder & UNESCO', duration: 'Ganzer Tag', bestTime: '06:30 Uhr zur Öffnung', priceFrom: 65, ticket: 'Jordan Pass inkludiert Eintritt & Visum' },
  { name: 'Gyeongbokgung-Palast', citySlug: 'seoul', countrySlug: 'suedkorea', regionSlug: 'seoul-busan', district: 'Jongno-gu', category: 'Palast & Kultur', duration: '2 Std.', bestTime: 'Zur Wachablösung um 10:00 Uhr', priceFrom: 3, ticket: 'Sehr günstiger Eintritt direkt oder mit Discover Seoul Pass' },
  { name: 'Petronas Twin Towers', citySlug: 'kuala-lumpur', countrySlug: 'malaysia', regionSlug: 'kuala-lumpur-langkawi', district: 'KLCC', category: 'Skyline & Aussicht', duration: '1,5 Std.', bestTime: 'Später Nachmittag / Dämmerung', priceFrom: 22, ticket: 'Skybridge-Zeitslot vorab buchen' },
  { name: 'Cliffs of Moher', citySlug: 'galway', countrySlug: 'irland', regionSlug: 'wild-atlantic-way', district: 'County Clare', category: 'Naturwunder & Küste', duration: '2 – 3 Std.', bestTime: 'Vormittag oder später Nachmittag', priceFrom: 12, ticket: 'Online-Parking/Eintritt spart bis zu 30 %' },
  { name: 'Atomium Brüssel', citySlug: 'bruessel', countrySlug: 'belgien', regionSlug: 'bruessel-flandern', district: 'Heysel-Plateau', category: 'Wahrzeichen & Architektur', duration: '1,5 Std.', bestTime: 'Vormittag', priceFrom: 17, ticket: 'Online-Ticket vermeidet Warteschlangen' },
  { name: 'Nyhavn & Kleine Meerjungfrau', citySlug: 'kopenhagen', countrySlug: 'daenemark', regionSlug: 'kopenhagen-seeland', district: 'Zentrum / Langelinie', category: 'Hafen & Wahrzeichen', duration: '2 Std.', bestTime: 'Vormittags', priceFrom: 0, ticket: 'Frei zugänglich' },
  { name: 'Brandenburger Tor', citySlug: 'berlin', countrySlug: 'deutschland', regionSlug: 'bayerischer-wald-alpen', district: 'Berlin-Mitte', category: 'Wahrzeichen', duration: '45 Min.', bestTime: 'Morgens oder abends beleuchtet', priceFrom: 0, ticket: 'Frei zugänglich' },
  { name: 'Akropolis von Athen', citySlug: 'athen', countrySlug: 'griechenland', regionSlug: 'kreta', district: 'Makrigianni', category: 'Antike & UNESCO', duration: '2,5 – 3 Std.', bestTime: '08:00 Uhr morgens', priceFrom: 20, ticket: 'Zeitfenster-Ticket online vorab buchen' },
  { name: 'Kolosseum & Forum Romanum', citySlug: 'rom', countrySlug: 'italien', regionSlug: 'gardasee-adria', district: 'Centro Storico', category: 'Weltwunder & Antike', duration: '3 Std.', bestTime: '08:30 Uhr', priceFrom: 24, ticket: 'Unbedingt Wochen vorher personalisiertes Ticket buchen' },
  { name: 'Burj Khalifa (At the Top)', citySlug: 'dubai', countrySlug: 'vereinigte-arabische-emirate', regionSlug: 'dubai', district: 'Downtown Dubai', category: 'Wolkenkratzer & Aussicht', duration: '1,5 – 2 Std.', bestTime: 'Sonnenuntergang oder vormittags', priceFrom: 45, ticket: 'Prime-Hour-Tickets vorab reservieren' },
];

function mergeByKey(primary, extra, keyFn) {
  const seen = new Set(primary.map(keyFn));
  const out = [...primary];
  for (const item of extra) {
    const k = keyFn(item);
    if (!seen.has(k)) {
      seen.add(k);
      out.push(item);
    }
  }
  return out;
}

const countries = [...travelData.countries];
const regions = [...travelData.regions];
const cities = [...(travelData.cities || [])];
const hotels = [...travelData.hotels];
const excursions = [...(travelData.excursions || [])];
const sights = [...(expansionData.sights || [])];

const existingCountrySet = new Set(countries.map((c) => c.slug));
const existingRegionSet = new Set(regions.map((r) => r.slug));
const existingCitySet = new Set(cities.map((c) => `${c.regionSlug}::${c.slug}`));
const existingHotelSet = new Set(hotels.map((h) => h.slug));
const existingExcursionSet = new Set(excursions.map((e) => e.id));
const existingSightSet = new Set(sights.map((s) => s.slug));

for (const item of expansionData.countries || []) {
  if (!existingCountrySet.has(item.slug)) { existingCountrySet.add(item.slug); countries.push(item); }
}
for (const item of expansionData.regions || []) {
  if (!existingRegionSet.has(item.slug)) { existingRegionSet.add(item.slug); regions.push(item); }
}
for (const item of expansionData.cities || []) {
  const k = `${item.regionSlug}::${item.slug}`;
  if (!existingCitySet.has(k)) { existingCitySet.add(k); cities.push(item); }
}
for (const item of expansionData.hotels || []) {
  if (!existingHotelSet.has(item.slug)) { existingHotelSet.add(item.slug); hotels.push(item); }
}
for (const item of expansionData.excursions || []) {
  if (!existingExcursionSet.has(item.id)) { existingExcursionSet.add(item.id); excursions.push(item); }
}

for (const cSpec of EXTRA_WORLD_COUNTRIES) {
  const heroImage = IMAGE_BY_VIBE[cSpec.vibe] || '/images/mallorca.jpg';
  if (!existingCountrySet.has(cSpec.slug)) {
    existingCountrySet.add(cSpec.slug);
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
      seoDescription: `${cSpec.name} Urlaub ab ${cSpec.startingPrice} €: Regionen, Städte, Hotels, Sehenswürdigkeiten & Ausflüge in ${cSpec.name} entdecken.`,
      intro: `${cSpec.name} (${cSpec.continent}) begeistert Reisende mit ${cSpec.subtitle.toLowerCase()}. Entdecke die schönsten Regionen, Städte, Hotels und Erlebnisse vor Ort.`,
      seoGuide: `Die beste Reisezeit für ${cSpec.name} liegt zwischen ${cSpec.bestTime} bei durchschnittlich ${cSpec.avgTemp}. Die Flugzeit ab Deutschland beträgt ca. ${cSpec.flightTime}.`,
      climateTable: buildClimateTable(cSpec.baseTemp, Boolean(cSpec.isSouth), Boolean(cSpec.isTrop)),
      travelFacts: {
        entryVisa: 'Reisepass bzw. Personalausweis je nach Einreisebestimmung erforderlich.',
        currencyTipping: `Landeswährung: ${cSpec.currency}.`,
        powerSockets: 'Reiseadapter für weltweite Steckdosen empfohlen.',
        healthWater: 'Reiseapotheke & Auslandskrankenversicherung empfehlenswert.',
        rentalCarTip: 'Mietwagen und Transfers lassen sich bequem vorab hinzubuchen.',
      },
      highlights: [`Top-Städte & Regionen in ${cSpec.name}`, `Hotels ab ${cSpec.startingPrice} €`, `Erlebnisse & Sehenswürdigkeiten`],
      faqs: [
        { q: `Wann ist die beste Reisezeit für ${cSpec.name}?`, a: `Zwischen ${cSpec.bestTime} bei ca. ${cSpec.avgTemp}.` },
        { q: `Wie lange fliegt man nach ${cSpec.name}?`, a: `Die Flugzeit beträgt ca. ${cSpec.flightTime}.` },
      ],
    });
  }

  for (const citySpec of cSpec.cities) {
    if (!existingRegionSet.has(citySpec.regionSlug)) {
      existingRegionSet.add(citySpec.regionSlug);
      regions.push({
        slug: citySpec.regionSlug,
        countrySlug: cSpec.slug,
        name: citySpec.regionName,
        tagline: cSpec.subtitle,
        heroImage,
        avgTemp: cSpec.avgTemp,
        bestMonths: cSpec.bestTime,
        flightTime: cSpec.flightTime,
        idealFor: ['Städtereisen', 'Kultur & Genuss', 'Erholung'],
        seoTitle: `${citySpec.regionName} (${cSpec.name}) Urlaub & Hotels | www.verduften.de`,
        seoDescription: `${citySpec.regionName} in ${cSpec.name}: Top-Städte, Hotels, Sehenswürdigkeiten & Angebote ab ${cSpec.startingPrice} €.`,
        description: `${citySpec.regionName} in ${cSpec.name} verbindet Kultur, Landschaft und erstklassige Hotels.`,
        highlights: [cSpec.subtitle, `Flugzeit: ${cSpec.flightTime}`, `Hotels & Erlebnisse in ${citySpec.regionName}`],
        faqs: [{ q: `Wann lohnt sich ${citySpec.regionName}?`, a: `Am besten zwischen ${cSpec.bestTime}.` }],
      });
    }

    const cKey = `${citySpec.regionSlug}::${citySpec.slug}`;
    if (!existingCitySet.has(cKey)) {
      existingCitySet.add(cKey);
      cities.push({
        slug: citySpec.slug,
        name: citySpec.name,
        countrySlug: cSpec.slug,
        regionSlug: citySpec.regionSlug,
        tagline: `${citySpec.name} in ${cSpec.name} entdecken`,
        description: `${citySpec.name} (${cSpec.name}) bietet erstklassige Hotels, bekannte Sehenswürdigkeiten und spannende Stadterlebnisse.`,
        heroImage,
        airportTransfer: 'ca. 25 – 45 Min. vom Flughafen',
        beachType: cSpec.vibe === 'beach' || cSpec.vibe === 'tropical' ? 'Sandstrand & Küste' : 'Stadt & Kultur',
        priceLevel: 'Mittel – Gehoben',
        suitability: { familien: 82, paare: 91, aktiv: 88, nachtleben: 82 },
        bestFor: ['Städtereisen', 'Entdecker', 'Paare'],
        insiderTips: [`Sehenswürdigkeiten in ${citySpec.name} vorab online buchen.`, `Lokale Küche abseits der Hauptstraßen testen.`],
        seoTitle: `${citySpec.name} Urlaub & Hotels (${cSpec.name}) | www.verduften.de`,
        seoDescription: `${citySpec.name} (${cSpec.name}): Hotels, Sehenswürdigkeiten, Stadterlebnisse & Tipps vergleichen und buchen.`,
      });
    }

    const hSlug = `${citySpec.slug}-central-hotel`;
    if (!existingHotelSet.has(hSlug)) {
      existingHotelSet.add(hSlug);
      hotels.push({
        slug: hSlug,
        name: `Grand Hotel ${citySpec.name}`,
        stars: 4,
        rating: 9.0,
        reviewCount: 280,
        recommendationRate: 93,
        countrySlug: cSpec.slug,
        regionSlug: citySpec.regionSlug,
        location: `${citySpec.name}, ${citySpec.regionName}`,
        boardTypes: ['Frühstück', 'Halbpension'],
        priceFrom: cSpec.startingPrice + 60,
        originalPrice: Math.round((cSpec.startingPrice + 60) * 1.15),
        discountPercent: 13,
        image: heroImage,
        gallery: [heroImage, '/images/sparten/pauschalreisen.jpg'],
        tags: ['Zentrale Lage', 'Top-Bewertung', citySpec.name],
        beachDistance: 'Zentrale Lage',
        airportTransfer: 'ca. 30 Min.',
        description: `Modernes 4-Sterne-Hotel in bester Lage von ${citySpec.name} (${cSpec.name}).`,
        highlights: [`Zentrale Lage in ${citySpec.name}`, '4-Sterne-Komfort', 'Ideal für Städtetrips & Rundreisen'],
        amenities: ['WLAN inklusive', '24h Rezeption', 'Klimaanlage', 'Frühstücksrestaurant'],
        roomTypes: [{ name: 'Doppelzimmer Standard', size: '24 m²', guests: '2 Personen', priceFrom: cSpec.startingPrice + 60 }],
        ratingBreakdown: [{ label: 'Lage', score: 9.4 }, { label: 'Service', score: 9.0 }, { label: 'Zimmer', score: 8.9 }, { label: 'Sauberkeit', score: 9.2 }],
      });
    }

    const eId = `exp-${citySpec.slug}-highlights`;
    if (!existingExcursionSet.has(eId)) {
      existingExcursionSet.add(eId);
      excursions.push({
        id: eId,
        title: `${citySpec.name}: Stadtrundgang & Top-Highlights`,
        countrySlug: cSpec.slug,
        regionSlug: citySpec.regionSlug,
        citySlugs: [citySpec.slug],
        category: 'Kultur & Stadtführung',
        duration: '2,5 Stunden',
        bestTimeOfDay: 'Vormittag (10:00 Uhr)',
        priceFrom: 32,
        rating: 4.8,
        description: `Geführte Tour zu den bekanntesten Sehenswürdigkeiten von ${citySpec.name} (${cSpec.name}).`,
        provider: 'GetYourGuide / Viator',
        bookingUrl: `https://www.getyourguide.de/s/?q=${encodeURIComponent(citySpec.name)}`,
        image: heroImage,
      });
    }
  }
}

// Import real GIATA hotels from specialsLive.json if not already present
let importedSpecialsCount = 0;
for (const sHotel of specialsData.hotels || []) {
  const giataId = String(sHotel.giata_id || '').trim();
  const hSlug = `${slugify(sHotel.hotel_name)}-${giataId}`;
  const cSlug = sHotel.countrySlug;
  const rSlug = sHotel.regionSlug;
  if (!giataId || !cSlug || !rSlug || !existingCountrySet.has(cSlug) || !existingRegionSet.has(rSlug)) continue;
  if (existingHotelSet.has(hSlug)) continue;
  existingHotelSet.add(hSlug);
  importedSpecialsCount++;
  const priceFrom = Math.max(99, Math.round(Number(sHotel.price_adult) || 399));
  const stars = Math.max(1, Math.min(5, Math.round(Number(sHotel.hotel_category) || 4)));
  const rec = Math.round(Number(sHotel.hotel_recommendation) || 88);
  hotels.push({
    slug: hSlug,
    name: String(sHotel.hotel_name || 'Hotel'),
    stars,
    rating: Number(((rec / 100) * 10).toFixed(1)) || 8.8,
    reviewCount: Number(sHotel.hotel_num_ratings) || 140,
    recommendationRate: rec,
    countrySlug: cSlug,
    regionSlug: rSlug,
    location: sHotel.city_name ? `${sHotel.city_name}, ${sHotel.region_name}` : String(sHotel.region_name || rSlug),
    boardTypes: [String(sHotel.board_name || 'Frühstück')],
    priceFrom,
    originalPrice: Math.round(priceFrom * 1.15),
    discountPercent: 13,
    image: String(sHotel.picture_url || '').startsWith('http') ? String(sHotel.picture_url).replace(/(&|\?)size=\d+/i, '$1size=600') : '/images/mallorca.jpg',
    gallery: ['/images/mallorca.jpg'],
    tags: Array.isArray(sHotel.keywords) && sHotel.keywords.length > 0 ? sHotel.keywords.slice(0, 3) : ['Live-Angebot', sHotel.region_name || rSlug],
    beachDistance: 'Strand- / Ortsnähe',
    airportTransfer: 'Transfer zubuchbar',
    description: `${sHotel.hotel_name} (${stars}★) in ${sHotel.city_name || sHotel.region_name} mit ${rec}% Weiterempfehlung.`,
    highlights: [`${rec}% Weiterempfehlung`, `${sHotel.board_name || 'Frühstück'}`, `GIATA-ID ${giataId}`],
    amenities: ['WLAN', 'Klimaanlage', 'Rezeption'],
    roomTypes: [{ name: String(sHotel.lodging_name || 'Doppelzimmer'), size: '25 m²', guests: '2 Personen', priceFrom }],
    ratingBreakdown: [{ label: 'Gesamt', score: 9.0 }, { label: 'Lage', score: 9.1 }, { label: 'Service', score: 8.9 }, { label: 'Preis/Leistung', score: 9.0 }],
  });
}

for (const s of EXTRA_SIGHTS) {
  const slug = slugify(s.name);
  if (existingSightSet.has(slug)) continue;
  existingSightSet.add(slug);
  sights.push({
    slug,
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
    description: `${s.name} zählt zu den bekanntesten Sehenswürdigkeiten in ${s.district}.`,
    highlights: [`Kategorie: ${s.category}`, `Dauer: ${s.duration}`, `Beste Zeit: ${s.bestTime}`],
    insiderTips: [s.ticket, `Beste Besuchszeit: ${s.bestTime}.`],
    faqs: [
      { q: `Wann sollte man ${s.name} besuchen?`, a: s.bestTime },
      { q: `Braucht man vorab ein Ticket für ${s.name}?`, a: s.ticket },
    ],
  });
}

// Write compact worldCatalog.json (only additions beyond travelData.json)
const extraCountries = countries.slice(travelData.countries.length);
const extraRegions = regions.slice(travelData.regions.length);
const extraCities = cities.slice((travelData.cities || []).length);
const extraHotels = hotels.slice(travelData.hotels.length);
const extraExcursions = excursions.slice((travelData.excursions || []).length);

fs.writeFileSync(
  WORLD_OUT_PATH,
  JSON.stringify({ countries: extraCountries, regions: extraRegions, cities: extraCities, hotels: extraHotels, excursions: extraExcursions, sights }, null, 2),
  'utf8',
);

function sqlEsc(val) {
  return `'${String(val ?? '').replace(/'/g, "''")}'`;
}

const sqlLines = [];
for (const c of countries) {
  sqlLines.push(`INSERT OR IGNORE INTO countries (slug, name, continent, flag, starting_price, data) VALUES (${sqlEsc(c.slug)}, ${sqlEsc(c.name)}, 'Weltweit', ${sqlEsc(c.flag)}, ${Number(c.startingPrice) || 299}, ${sqlEsc(JSON.stringify(c))});`);
}
for (const r of regions) {
  sqlLines.push(`INSERT OR IGNORE INTO regions (slug, country_slug, name, data) VALUES (${sqlEsc(r.slug)}, ${sqlEsc(r.countrySlug)}, ${sqlEsc(r.name)}, ${sqlEsc(JSON.stringify(r))});`);
}
for (const ci of cities) {
  sqlLines.push(`INSERT OR IGNORE INTO cities (id, slug, country_slug, region_slug, name, data) VALUES (${sqlEsc(`${ci.regionSlug}::${ci.slug}`)}, ${sqlEsc(ci.slug)}, ${sqlEsc(ci.countrySlug)}, ${sqlEsc(ci.regionSlug)}, ${sqlEsc(ci.name)}, ${sqlEsc(JSON.stringify(ci))});`);
}
for (const h of hotels) {
  sqlLines.push(`INSERT OR IGNORE INTO hotels (slug, country_slug, region_slug, city_slug, name, rating, price_from, data) VALUES (${sqlEsc(h.slug)}, ${sqlEsc(h.countrySlug)}, ${sqlEsc(h.regionSlug)}, '', ${sqlEsc(h.name)}, ${Number(h.rating) || 8.5}, ${Number(h.priceFrom) || 299}, ${sqlEsc(JSON.stringify(h))});`);
}
for (const e of excursions) {
  sqlLines.push(`INSERT OR IGNORE INTO excursions (id, country_slug, region_slug, city_slug, title, price_from, data) VALUES (${sqlEsc(e.id)}, ${sqlEsc(e.countrySlug)}, ${sqlEsc(e.regionSlug)}, ${sqlEsc((e.citySlugs && e.citySlugs[0]) || '')}, ${sqlEsc(e.title)}, ${Number(e.priceFrom) || 29}, ${sqlEsc(JSON.stringify(e))});`);
}
for (const s of sights) {
  sqlLines.push(`INSERT OR IGNORE INTO sights (slug, country_slug, region_slug, city_slug, name, price_from, data) VALUES (${sqlEsc(s.slug)}, ${sqlEsc(s.countrySlug)}, ${sqlEsc(s.regionSlug)}, ${sqlEsc(s.citySlug)}, ${sqlEsc(s.name)}, ${Number(s.priceFrom) || 0}, ${sqlEsc(JSON.stringify(s))});`);
}

fs.writeFileSync(SQL_OUT_PATH, sqlLines.join('\n') + '\n', 'utf8');

console.log('World Catalog Totals:', {
  countries: countries.length,
  regions: regions.length,
  cities: cities.length,
  hotels: hotels.length,
  importedSpecialsHotels: importedSpecialsCount,
  excursions: excursions.length,
  sights: sights.length,
  sqlStatements: sqlLines.length,
});
