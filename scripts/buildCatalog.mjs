/**
 * scripts/buildCatalog.mjs
 *
 * Baut die Hotel- und Angebotsbasis des Portals ausschließlich aus ECHTEN Hoteldaten
 * (src/data/specialsLive.json: Hotelname, Sterne, Weiterempfehlung, Bewertungen, Original-Hotelfoto, Preis p. P. inkl. Flug)
 * und schreibt sie in src/data/travelData.json (hotels, deals, Hero-Bilder).
 * Erfundene Hotels, Streichpreise und Dummy-Bilder entfallen vollständig.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'src', 'data', 'travelData.json');
const LIVE = path.join(ROOT, 'src', 'data', 'specialsLive.json');

const travel = JSON.parse(fs.readFileSync(DATA, 'utf-8'));
const live = JSON.parse(fs.readFileSync(LIVE, 'utf-8'));

const FALLBACK = '/images/sparten/pauschalreisen.jpg';

const slugify = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const KW = {
  bea: 'Direkt am Strand', ben: 'Strandnah', ado: 'Adults Only', chf: 'Familienfreundlich', wsl: 'Wasserrutschen',
  wel: 'Wellness & Spa', clb: 'Cluburlaub', pol: 'Poolanlage', spt: 'Sport & Aktiv', sws: 'Wassersport',
  fwi: 'WLAN', kcl: 'Kinderclub',
};
const PRIORITY = ['bea', 'ado', 'chf', 'wsl', 'wel', 'clb', 'kcl', 'ben', 'pol', 'spt', 'sws', 'fwi'];

const hotels = [];
const seen = new Set();
for (const h of live.hotels) {
  if (!h.picture_url) continue;
  const slug = `${slugify(h.hotel_name)}-${h.giata_id}`;
  if (seen.has(slug)) continue;
  seen.add(slug);

  const codes = (h.keywordList || []).map((k) => k.toLowerCase());
  const labels = PRIORITY.filter((c) => codes.includes(c)).map((c) => KW[c]);
  const amenities = [...new Set([...(h.keywords || []), ...labels])].filter(Boolean);
  const rating = h.hotel_rating > 0 ? Math.round((h.hotel_rating / 6) * 100) / 10 : 0;
  const board = h.board_name || 'Frühstück';
  const city = h.city_name || h.region_name;
  const beach = codes.includes('bea') ? 'Direkt am Strand' : codes.includes('ben') ? 'Strandnah' : 'Lage & Strandnähe in der Buchungsmaske';
  const stars = Number(h.hotel_category) || 3;

  hotels.push({
    slug,
    giataId: String(h.giata_id),
    name: h.hotel_name,
    stars,
    rating,
    reviewCount: h.hotel_num_ratings || 0,
    recommendationRate: h.hotel_recommendation || 0,
    countrySlug: h.countrySlug,
    regionSlug: h.regionSlug,
    cityName: city,
    location: `${city}, ${h.region_name}`,
    airportCode: h.destination_airport_code || '',
    boardTypes: [board],
    priceFrom: h.price_adult,
    nights: h.duration || 7,
    sampleTerm: h.from && h.to ? `${h.from} – ${h.to}` : '',
    image: h.picture_url,
    gallery: [h.picture_url],
    tags: labels.slice(0, 4),
    beachDistance: beach,
    airportTransfer: h.destination_airport_code ? `Zielflughafen ${h.destination_airport_code}` : 'Zielflughafen laut Buchungsmaske',
    description: `Das ${h.hotel_name} (${stars}-Sterne) liegt in ${city} (${h.region_name}, ${h.country_name}). Verpflegung: ${board}${h.lodging_name ? `, Zimmerart: ${h.lodging_name}` : ''}. ${
      h.hotel_recommendation > 0
        ? `${h.hotel_recommendation} % der Gäste empfehlen das Hotel weiter (HolidayCheck${h.hotel_num_ratings ? `, ${h.hotel_num_ratings} Bewertungen` : ''}). `
        : ''
    }Wähle in der Buchungsmaske deinen Wunschtermin, Abflughafen und die Zimmerkategorie und buche direkt online.`,
    highlights: (labels.length ? labels : ['Pauschalreise inkl. Flug']).slice(0, 6),
    amenities: amenities.slice(0, 14),
    roomTypes: [{ name: h.lodging_name || 'Doppelzimmer', size: '', guests: '2 Erwachsene', priceFrom: h.price_adult }],
    ratingBreakdown: [],
  });
}

// Hero-Bilder: echte Hotelfotos der jeweiligen Destination (beste Weiterempfehlung zuerst)
const bestOf = (list) =>
  [...list].sort((a, b) => b.recommendationRate - a.recommendationRate || b.stars - a.stars || b.reviewCount - a.reviewCount)[0];

for (const c of travel.countries) {
  const pool = hotels.filter((h) => h.countrySlug === c.slug);
  c.heroImage = pool.length ? bestOf(pool.filter((h) => h.recommendationRate >= 85 && h.stars >= 4).length ? pool.filter((h) => h.recommendationRate >= 85 && h.stars >= 4) : pool).image : FALLBACK;
  const prices = pool.map((h) => h.priceFrom);
  if (prices.length) c.startingPrice = Math.min(...prices);
}
for (const r of travel.regions) {
  const pool = hotels.filter((h) => h.regionSlug === r.slug);
  const good = pool.filter((h) => h.recommendationRate >= 85 && h.stars >= 4);
  const country = travel.countries.find((c) => c.slug === r.countrySlug);
  r.heroImage = pool.length ? bestOf(good.length ? good : pool).image : country?.heroImage || FALLBACK;
}
for (const city of travel.cities || []) {
  const region = travel.regions.find((r) => r.slug === city.regionSlug);
  const token = city.name.toLowerCase().split(/[ (&]/)[0];
  const pool = hotels.filter((h) => h.regionSlug === city.regionSlug && (h.cityName.toLowerCase().includes(token) || token.includes(h.cityName.toLowerCase())));
  city.heroImage = pool.length ? bestOf(pool).image : region?.heroImage || FALLBACK;
}
for (const e of travel.excursions || []) {
  const region = travel.regions.find((r) => r.slug === e.regionSlug);
  e.image = region?.heroImage || FALLBACK;
}

// Angebote: reale Tagespreise der besten Hotels, ohne Streichpreise
const pickPool = hotels
  .filter((h) => h.recommendationRate >= 80 && h.stars >= 3.5)
  .sort((a, b) => a.priceFrom - b.priceFrom);
const used = new Set();
const dealHotels = [];
// Diversifizieren: pro Region max. 2
const perRegion = {};
for (const h of pickPool) {
  perRegion[h.regionSlug] = perRegion[h.regionSlug] || 0;
  if (perRegion[h.regionSlug] >= 2) continue;
  perRegion[h.regionSlug]++;
  dealHotels.push(h);
  if (dealHotels.length >= 40) break;
}
const categoryOf = (h) => {
  const t = h.tags.join(' ');
  if (/Adults Only/.test(t)) return 'Adults Only';
  if (/Familien|Wasserrutschen|Kinderclub/.test(t)) return 'Familienurlaub';
  if (h.boardTypes[0].toLowerCase().includes('all inclusive')) return 'All Inclusive';
  if (h.stars >= 5) return 'Luxus-Deal';
  if (h.priceFrom >= 900) return 'Fernreise';
  if (h.priceFrom <= 420) return 'Last Minute';
  return 'Pauschalreise';
};
const deals = dealHotels.map((h, idx) => {
  const region = travel.regions.find((r) => r.slug === h.regionSlug);
  const board = h.boardTypes[0];
  return {
    slug: `${slugify(region?.name || h.regionSlug)}-${h.slug}`,
    title: `${h.name} (${h.stars}★) in ${h.cityName}, ${region?.name ?? ''}: ${h.nights} Tage ab ${h.priceFrom} € p. P.`,
    shortTitle: `${region?.name ?? h.cityName} ${h.stars}★ ${board} ab ${h.priceFrom} €`,
    subtitle: `Pauschalreise inkl. Flug im ${h.name}${h.recommendationRate ? ` – ${h.recommendationRate} % Weiterempfehlung (HolidayCheck)` : ''}`,
    badge: idx < 3 ? 'Top-Angebot' : 'Tagesaktuell',
    hotScore: Math.min(99, Math.max(60, h.recommendationRate - idx)),
    category: categoryOf(h),
    countrySlug: h.countrySlug,
    regionSlug: h.regionSlug,
    hotelSlug: h.slug,
    price: h.priceFrom,
    originalPrice: h.priceFrom,
    discountPercent: 0,
    nights: h.nights,
    board,
    flightIncluded: true,
    transferIncluded: false,
    railAndFly: false,
    departureAirports: [],
    travelWindow: h.sampleTerm ? `Beispieltermin ${h.sampleTerm}` : 'Termine in der Buchungsmaske',
    validUntil: 'Tagesaktueller Preis – Verfügbarkeit in der Buchungsmaske prüfen',
    publishedAgo: 'Tagesaktuell',
    featured: idx < 6,
    image: h.image,
    highlights: [
      `${h.nights} Tage im ${h.name} (${h.stars}★)`,
      `Verpflegung: ${board}`,
      ...(h.recommendationRate ? [`${h.recommendationRate} % Weiterempfehlung`] : []),
      'Hin- und Rückflug ab Deutschland (Pauschalreise)',
    ],
    includedItems: [
      `${h.nights} Übernachtungen (${h.roomTypes[0].name})`,
      `Verpflegung: ${board}`,
      'Hin- und Rückflug ab/bis Deutschland',
    ],
    exampleDates: h.sampleTerm ? [{ date: h.sampleTerm, airport: 'Abflughafen wählbar', price: h.priceFrom, tag: 'Beispieltermin' }] : [],
    editorTip: `Wähle in der Buchungsmaske deinen Abflughafen und Wunschtermin – die tagesaktuelle Verfügbarkeit und der Endpreis werden direkt angezeigt.`,
  };
});

travel.hotels = hotels;
travel.deals = deals;
travel.site = {
  name: 'verduften.de',
  url: 'https://www.verduften.de',
  tagline: 'Dein Online-Reiseportal – Reisen direkt online buchen',
  description: `Pauschalreisen, Last Minute, Hotels, Flüge, Kreuzfahrten, Ferienhäuser & Mietwagen direkt online buchen – ${hotels.length} Hotels in 15 Ländern und 45 Urlaubsregionen auf www.verduften.de.`,
  trustStats: { checkedDaily: 'Tagesaktuelle Preise', rating: '', subscribers: '', avgSavings: '' },
};
fs.writeFileSync(DATA, JSON.stringify(travel, null, 2), 'utf-8');

const byCountry = {};
for (const h of hotels) byCountry[h.countrySlug] = (byCountry[h.countrySlug] || 0) + 1;
console.log(`✅ ${hotels.length} echte Hotels, ${deals.length} Angebote, ${Object.keys(byCountry).length}/15 Länder mit Hotels`);
console.log(byCountry);
console.log('Regionen ohne Hotels:', travel.regions.filter((r) => !hotels.some((h) => h.regionSlug === r.slug)).map((r) => r.slug).join(', '));
console.log('Hero ohne Hotelfoto (Fallback):', [...travel.countries, ...travel.regions].filter((x) => x.heroImage === FALLBACK).map((x) => x.slug).join(', '));
