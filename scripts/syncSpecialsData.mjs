/**
 * scripts/syncSpecialsData.mjs
 *
 * Synchronisiert echte Live-Reisedaten von der Specials.de / Ypsilon.Net API:
 * - https://api.specials.de/package/searchDestination.jsonp (alle Länder & Regionen mit regionId + minPriceAdult)
 * - https://api.specials.de/package/searchOffers.jsonp?regionId=<CODE>&adults=2&duration=7-7 (echte Hotels, GIATA-IDs, HolidayCheck-%, Bilder & Live-Preise)
 *
 * Speichert das normalisierte Ergebnis in src/data/specialsLive.json und verknüpft es
 * mit unseren redaktionellen Klimatabellen, Ausflügen, Reiseinfos & SEO-Slugs aus travelData.json.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(ROOT, 'src', 'data', 'specialsLive.json');
const TRAVEL_DATA_PATH = path.join(ROOT, 'src', 'data', 'travelData.json');

const DESTINATIONS_URL = 'https://api.specials.de/package/searchDestination.jsonp';
const OFFERS_BASE_URL = 'https://api.specials.de/package/searchOffers.jsonp';

// Top-38 Urlaubsregionen (inkl. aller Top-25 Klassiker + Abdeckung aller 15 Portal-Länder)
const TARGET_REGIONS = [
  { regionId: '133', countrySlug: 'spanien', regionSlug: 'mallorca', label: 'Mallorca' },
  { regionId: '127', countrySlug: 'spanien', regionSlug: 'kanaren', label: 'Fuerteventura' },
  { regionId: '128', countrySlug: 'spanien', regionSlug: 'kanaren', label: 'Gran Canaria' },
  { regionId: '135', countrySlug: 'spanien', regionSlug: 'kanaren', label: 'Teneriffa' },
  { regionId: '132', countrySlug: 'spanien', regionSlug: 'kanaren', label: 'Lanzarote' },
  { regionId: '591', countrySlug: 'spanien', regionSlug: 'andalusien', label: 'Andalusien' },
  { regionId: '46', countrySlug: 'griechenland', regionSlug: 'kreta', label: 'Kreta' },
  { regionId: '59', countrySlug: 'griechenland', regionSlug: 'rhodos', label: 'Rhodos' },
  { regionId: '45', countrySlug: 'griechenland', regionSlug: 'kos', label: 'Kos' },
  { regionId: '149', countrySlug: 'tuerkei', regionSlug: 'tuerkische-riviera', label: 'Türkische Riviera' },
  { regionId: '144', countrySlug: 'tuerkei', regionSlug: 'aegaeis', label: 'Türkische Ägäis' },
  { regionId: '560', countrySlug: 'aegypten', regionSlug: 'hurghada', label: 'Hurghada' },
  { regionId: '1032', countrySlug: 'aegypten', regionSlug: 'marsa-alam', label: 'Marsa Alam' },
  { regionId: '561', countrySlug: 'aegypten', regionSlug: 'sharm-el-sheikh', label: 'Sharm El Sheikh' },
  { regionId: '83', countrySlug: 'italien', regionSlug: 'sardinien', label: 'Sardinien' },
  { regionId: '84', countrySlug: 'italien', regionSlug: 'sizilien', label: 'Sizilien' },
  { regionId: '79', countrySlug: 'italien', regionSlug: 'gardasee-adria', label: 'Gardasee' },
  { regionId: '109', countrySlug: 'portugal', regionSlug: 'algarve', label: 'Algarve' },
  { regionId: '112', countrySlug: 'portugal', regionSlug: 'madeira', label: 'Madeira' },
  { regionId: '652', countrySlug: 'portugal', regionSlug: 'lissabon-kueste', label: 'Lissabon & Küste' },
  { regionId: '908', countrySlug: 'thailand', regionSlug: 'phuket', label: 'Phuket' },
  { regionId: '934', countrySlug: 'thailand', regionSlug: 'khao-lak', label: 'Khao Lak' },
  { regionId: '1119', countrySlug: 'thailand', regionSlug: 'koh-samui', label: 'Koh Samui' },
  { regionId: '100', countrySlug: 'malediven', regionSlug: 'nord-male-atoll', label: 'Malediven' },
  { regionId: '19', countrySlug: 'dominikanische-republik', regionSlug: 'punta-cana', label: 'Punta Cana' },
  { regionId: '18', countrySlug: 'dominikanische-republik', regionSlug: 'puerto-plata', label: 'Puerto Plata' },
  { regionId: '1108', countrySlug: 'kroatien', regionSlug: 'istrien', label: 'Istrien' },
  { regionId: '100469', countrySlug: 'kroatien', regionSlug: 'dalmatien', label: 'Dalmatien' },
  { regionId: '100434', countrySlug: 'kroatien', regionSlug: 'kvarner-bucht', label: 'Kvarner Bucht' },
  { regionId: '490', countrySlug: 'oesterreich', regionSlug: 'tirol', label: 'Tirol' },
  { regionId: '492', countrySlug: 'oesterreich', regionSlug: 'salzburger-land', label: 'Salzburger Land' },
  { regionId: '495', countrySlug: 'oesterreich', regionSlug: 'kaernten', label: 'Kärnten' },
  { regionId: '100080', countrySlug: 'deutschland', regionSlug: 'ostsee-ruegen', label: 'Ostsee & Rügen' },
  { regionId: '160', countrySlug: 'vereinigte-arabische-emirate', regionSlug: 'dubai', label: 'Dubai' },
  { regionId: '604', countrySlug: 'vereinigte-arabische-emirate', regionSlug: 'abu-dhabi', label: 'Abu Dhabi' },
  { regionId: '608', countrySlug: 'vereinigte-arabische-emirate', regionSlug: 'ras-al-khaimah', label: 'Ras al-Khaimah' },
  { regionId: '150', countrySlug: 'tunesien', regionSlug: 'djerba', label: 'Djerba' },
  { regionId: '819', countrySlug: 'tunesien', regionSlug: 'hammamet', label: 'Hammamet' },
  { regionId: '100137', countrySlug: 'bulgarien', regionSlug: 'sonnenstrand', label: 'Sonnenstrand' },
  { regionId: '100138', countrySlug: 'bulgarien', regionSlug: 'goldstrand', label: 'Goldstrand' },
];

// Mapping unserer 15 Portal-Länder auf die primären Specials.de countryId / regionIds
const COUNTRY_TO_SPECIALS = {
  spanien: { countryId: '100000', primaryRegionIds: ['133', '127', '128', '135', '132', '591'] },
  griechenland: { countryId: '100002', primaryRegionIds: ['46', '59', '45'] },
  tuerkei: { countryId: '724', primaryRegionIds: ['149', '144'] },
  aegypten: { countryId: '651', primaryRegionIds: ['560', '1032', '561'] },
  italien: { countryId: '100007', primaryRegionIds: ['83', '84', '79'] },
  portugal: { countryId: '725', primaryRegionIds: ['109', '112', '652'] },
  thailand: { countryId: '100220', primaryRegionIds: ['908', '934', '1119'] },
  malediven: { countryId: '100016', primaryRegionIds: ['100'] },
  'dominikanische-republik': { countryId: '710', primaryRegionIds: ['19', '18'] },
  kroatien: { countryId: '100023', primaryRegionIds: ['1108', '100469', '100434'] },
  oesterreich: { countryId: '572', primaryRegionIds: ['490', '492', '495'] },
  deutschland: { countryId: '100003', primaryRegionIds: ['100080'] },
  'vereinigte-arabische-emirate': { countryId: '650', primaryRegionIds: ['160', '604', '608'] },
  tunesien: { countryId: '100008', primaryRegionIds: ['150', '819'] },
  bulgarien: { countryId: '743', primaryRegionIds: ['100137', '100138'] },
};

// Mapping unserer 45 Portal-Regionen auf echte Specials.de regionId-Codes
const REGION_SLUG_TO_SPECIALS_ID = {
  mallorca: '133',
  kanaren: '127', // Fuerteventura/Kanaren (zusätzlich countryId 851 für alle Kanaren)
  andalusien: '591',
  kreta: '46',
  rhodos: '59',
  kos: '45',
  'tuerkische-riviera': '149',
  aegaeis: '144',
  'side-alanya': '149',
  hurghada: '560',
  'marsa-alam': '1032',
  'sharm-el-sheikh': '561',
  sardinien: '83',
  sizilien: '84',
  'gardasee-adria': '79',
  algarve: '109',
  madeira: '112',
  'lissabon-kueste': '652',
  phuket: '908',
  'khao-lak': '934',
  'koh-samui': '1119',
  'nord-male-atoll': '100',
  'sued-ari-atoll': '100',
  'baa-atoll': '100',
  'punta-cana': '19',
  bayahibe: '20',
  'puerto-plata': '18',
  istrien: '1108',
  dalmatien: '100469',
  'kvarner-bucht': '100434',
  tirol: '490',
  'salzburger-land': '492',
  kaernten: '495',
  'ostsee-ruegen': '100080',
  'nordsee-sylt': '100447',
  'bayerischer-wald-alpen': '100068',
  dubai: '160',
  'abu-dhabi': '604',
  'ras-al-khaimah': '608',
  djerba: '150',
  hammamet: '819',
  'mahdia-sousse': '151',
  sonnenstrand: '100137',
  goldstrand: '100138',
  'obzor-nessebar': '100137',
};

function stripJsonp(rawText) {
  const trimmed = String(rawText || '').trim();
  const stripped = trimmed
    .replace(/^[a-zA-Z0-9_$.]*\s*\(/, '')
    .replace(/\)\s*;?\s*$/, '');
  return JSON.parse(stripped);
}

function upgradePictureUrl(url) {
  if (!url || typeof url !== 'string') return '';
  return url
    .replace(/([?&])size=(?:150|180|200|240|300)\b/gi, '$1size=600')
    .replace(/^http:\/\//i, 'https://');
}

function toNum(val, fallback = 0) {
  const n = Number(String(val ?? '').replace(',', '.'));
  return Number.isFinite(n) ? n : fallback;
}

function slugify(str) {
  return String(str || '')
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

async function fetchJsonp(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'verduften.de-sync/1.0 (+https://www.verduften.de)',
      Accept: '*/*',
    },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  const text = await res.text();
  return stripJsonp(text);
}

async function mapWithConcurrency(items, limit, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const i = cursor++;
      results[i] = await worker(items[i], i);
    }
  }

  const runners = Array.from({ length: Math.min(limit, items.length) }, () => next());
  await Promise.all(runners);
  return results;
}

async function main() {
  console.log('1) Lade Live-Destinationen von api.specials.de/package/searchDestination.jsonp ...');
  const destPayload = await fetchJsonp(DESTINATIONS_URL);
  const rawCountries = Array.isArray(destPayload?.data) ? destPayload.data : [];

  const liveDestinations = rawCountries.map((c) => {
    const seenRegions = new Set();
    const regions = [];
    for (const r of c.regions || []) {
      const code = String(r.code ?? '').trim();
      if (!code || seenRegions.has(code)) continue;
      seenRegions.add(code);
      regions.push({
        regionId: code,
        name: String(r.name || '').trim(),
        dlc: String(r.dlc || '').trim(),
        minPriceAdult: toNum(r.minPriceAdult, 0),
        minPriceTotal: toNum(r.minPriceTotal, 0),
        airTemperature: r.airTemperature ? toNum(r.airTemperature, null) : null,
        waterTemperature: r.waterTemperature ? toNum(r.waterTemperature, null) : null,
        distance: r.distance ? toNum(r.distance, null) : null,
        flyingTime: r.flyingTime ? toNum(r.flyingTime, null) : null,
      });
    }
    return {
      countryId: String(c.code ?? '').trim(),
      name: String(c.name || '').trim(),
      minPriceAdult: toNum(c.minPriceAdult, 0),
      minPriceTotal: toNum(c.minPriceTotal, 0),
      regions,
    };
  });

  // Lookup map by regionId
  const regionMetaById = new Map();
  for (const dest of liveDestinations) {
    for (const r of dest.regions) {
      regionMetaById.set(r.regionId, { ...r, countryId: dest.countryId, countryGroupName: dest.name });
    }
  }

  console.log(`   -> ${liveDestinations.length} Zielgebiete und ${regionMetaById.size} Regionen geladen.`);
  console.log(`2) Lade Live-Hotelangebote für ${TARGET_REGIONS.length} Top-Regionen ...`);

  const hotelByGiata = new Map();
  const cityCodeLookup = {};
  const syncedRegionSummaries = [];

  await mapWithConcurrency(TARGET_REGIONS, 6, async (target) => {
    const url = `${OFFERS_BASE_URL}?regionId=${encodeURIComponent(target.regionId)}&adults=2&duration=7-7`;
    try {
      const payload = await fetchJsonp(url);
      const offers = Array.isArray(payload?.data?.offers) ? payload.data.offers : [];
      const citiesObj = payload?.data?.cities || {};

      // Speichere echte cityId-Codes für direkte Orts-IBE-Vorbelegung
      for (const [cityCode, cityName] of Object.entries(citiesObj)) {
        const key = slugify(cityName);
        if (key && !cityCodeLookup[key]) {
          cityCodeLookup[key] = {
            cityId: String(cityCode),
            cityName: String(cityName),
            regionId: target.regionId,
            regionSlug: target.regionSlug,
            countrySlug: target.countrySlug,
          };
        }
      }

      let addedForRegion = 0;
      let minRegionPrice = Infinity;

      for (const offer of offers) {
        const giataId = String(offer.giata_id || '').trim();
        const hotelName = String(offer.hotel_name || '').trim();
        const priceAdult = toNum(offer.price_adult, 0);
        const priceTotal = toNum(offer.price_total, priceAdult * 2);
        if (!giataId || !hotelName || priceAdult <= 0) continue;

        if (priceAdult < minRegionPrice) minRegionPrice = priceAdult;

        const pictureUrl = upgradePictureUrl(offer.picture_url);
        const category = toNum(offer.hotel_category, 4);
        const recommendation = toNum(offer.hotel_recommendation, 0);
        const rating = toNum(offer.hotel_rating, 0);
        const numRatings = toNum(offer.hotel_num_ratings, 0);
        const keywordList = Array.isArray(offer.keywordList)
          ? offer.keywordList.map((k) => String(k).toLowerCase())
          : [];
        const keywords = Array.isArray(offer.keywords)
          ? offer.keywords.map((k) => String(k))
          : [];

        const record = {
          giata_id: giataId,
          hotel_name: hotelName,
          hotel_category: category,
          hotel_recommendation: recommendation,
          hotel_rating: rating,
          hotel_num_ratings: numRatings,
          country_id: String(offer.super_region_code || regionMetaById.get(target.regionId)?.countryId || ''),
          country_code: String(offer.country_code || ''),
          country_name: String(offer.country_name || ''),
          region_id: String(offer.region_code || target.regionId),
          region_name: String(offer.region_name || target.label),
          city_id: String(offer.city_code || ''),
          city_name: String(offer.city_name || ''),
          destination_airport_code: String(offer.destination_airport_code || ''),
          picture_url: pictureUrl,
          price_adult: priceAdult,
          price_total: priceTotal,
          duration: toNum(offer.duration, 7),
          board_name: String(offer.board_name || 'Frühstück'),
          board_code: String(offer.board_code || ''),
          lodging_name: String(offer.lodging_name || 'Doppelzimmer'),
          touroperator_code: String(offer.touroperator_code || ''),
          available_touroperators: Array.isArray(offer.available_touroperator)
            ? offer.available_touroperator.slice(0, 8)
            : [],
          from: String(offer.from || ''),
          to: String(offer.to || ''),
          keywordList,
          keywords,
          // Verknüpfung zu unseren redaktionellen Portal-Slugs
          countrySlug: target.countrySlug,
          regionSlug: target.regionSlug,
        };

        // Dedupliziere nach giata_id und behalte das günstigste Angebot
        const existing = hotelByGiata.get(giataId);
        if (!existing || record.price_adult < existing.price_adult) {
          hotelByGiata.set(giataId, record);
          addedForRegion++;
        }
      }

      syncedRegionSummaries.push({
        regionId: target.regionId,
        label: target.label,
        countrySlug: target.countrySlug,
        regionSlug: target.regionSlug,
        offersFetched: offers.length,
        uniqueHotels: addedForRegion,
        minPriceAdult: Number.isFinite(minRegionPrice)
          ? minRegionPrice
          : regionMetaById.get(target.regionId)?.minPriceAdult || 0,
      });

      console.log(
        `   ✓ ${target.label.padEnd(20)} (regionId=${target.regionId.padEnd(6)}) -> ${offers.length} Angebote, ab ${
          Number.isFinite(minRegionPrice) ? minRegionPrice : '-'
        } € p. P.`
      );
    } catch (err) {
      console.warn(`   ! Fehler bei ${target.label} (regionId=${target.regionId}): ${err.message}`);
    }
  });

  // Sortiere Hotels: erst nach Weiterempfehlung/Bewertung + günstiger Preis
  const liveHotels = Array.from(hotelByGiata.values()).sort(
    (a, b) => a.price_adult - b.price_adult
  );

  // Erzeuge Portal-Länder- & Regionen-Preis-Updates auf Basis echter Live-Preise
  const portalCountryLiveMap = {};
  for (const [slug, cfg] of Object.entries(COUNTRY_TO_SPECIALS)) {
    const matchingHotels = liveHotels.filter((h) => h.countrySlug === slug);
    const regionPrices = cfg.primaryRegionIds
      .map((id) => regionMetaById.get(id)?.minPriceAdult || 0)
      .filter((p) => p > 0);
    const hotelMin = matchingHotels.length ? Math.min(...matchingHotels.map((h) => h.price_adult)) : 0;
    const minPriceAdult =
      hotelMin > 0
        ? Math.min(hotelMin, ...(regionPrices.length ? regionPrices : [hotelMin]))
        : regionPrices.length
          ? Math.min(...regionPrices)
          : 0;

    portalCountryLiveMap[slug] = {
      countryId: cfg.countryId,
      primaryRegionId: cfg.primaryRegionIds[0],
      regionIds: cfg.primaryRegionIds,
      minPriceAdult,
      liveHotelCount: matchingHotels.length,
    };
  }

  const portalRegionLiveMap = {};
  for (const [regionSlug, regionId] of Object.entries(REGION_SLUG_TO_SPECIALS_ID)) {
    const meta = regionMetaById.get(regionId);
    const matchingHotels = liveHotels.filter(
      (h) => h.regionSlug === regionSlug || h.region_id === regionId
    );
    const hotelMin = matchingHotels.length ? Math.min(...matchingHotels.map((h) => h.price_adult)) : 0;
    const minPriceAdult =
      hotelMin > 0
        ? meta?.minPriceAdult
          ? Math.min(hotelMin, meta.minPriceAdult)
          : hotelMin
        : meta?.minPriceAdult || 0;

    portalRegionLiveMap[regionSlug] = {
      regionId,
      countryId: meta?.countryId || '',
      specialsName: meta?.name || regionSlug,
      dlc: meta?.dlc || '',
      minPriceAdult,
      airTemperature: meta?.airTemperature ?? null,
      waterTemperature: meta?.waterTemperature ?? null,
      flyingTime: meta?.flyingTime ?? null,
      liveHotelCount: matchingHotels.length,
    };
  }

  // Aktualisiere Einstiegspreise in travelData.json behutsam mit echten Specials.de Live-Preisen (falls vorhanden)
  if (fs.existsSync(TRAVEL_DATA_PATH)) {
    const travelData = JSON.parse(fs.readFileSync(TRAVEL_DATA_PATH, 'utf-8'));
    for (const c of travelData.countries || []) {
      const liveInfo = portalCountryLiveMap[c.slug];
      if (liveInfo && liveInfo.minPriceAdult > 0) {
        c.startingPrice = liveInfo.minPriceAdult;
      }
    }
    fs.writeFileSync(TRAVEL_DATA_PATH, JSON.stringify(travelData, null, 2), 'utf-8');
    console.log('3) Einstiegspreise in src/data/travelData.json mit echten Specials.de Live-Preisen abgeglichen.');
  }

  const output = {
    syncedAt: new Date().toISOString(),
    source: 'https://api.specials.de',
    agentId: '993296',
    stats: {
      destinationsCount: liveDestinations.length,
      totalApiRegions: regionMetaById.size,
      syncedRegionsCount: syncedRegionSummaries.length,
      liveHotelsCount: liveHotels.length,
      liveCitiesMapped: Object.keys(cityCodeLookup).length,
    },
    portalCountryMap: portalCountryLiveMap,
    portalRegionMap: portalRegionLiveMap,
    cityCodeLookup,
    syncedRegions: syncedRegionSummaries,
    destinations: liveDestinations,
    hotels: liveHotels,
  };

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(output, null, 2), 'utf-8');
  console.log(
    `\n✅ Fertig! Gespeichert in src/data/specialsLive.json:\n` +
      `   - ${output.stats.destinationsCount} Länder/Zielgruppen (${output.stats.totalApiRegions} Regionen)\n` +
      `   - ${output.stats.syncedRegionsCount} synchronisierte Top-Regionen\n` +
      `   - ${output.stats.liveHotelsCount} echte Live-Hotels mit GIATA-ID, HolidayCheck-% & 600px-Bildern\n` +
      `   - ${output.stats.liveCitiesMapped} gemappte Urlaubsorte (cityId)`
  );
}

main().catch((err) => {
  console.error('❌ Sync fehlgeschlagen:', err);
  process.exit(1);
});
