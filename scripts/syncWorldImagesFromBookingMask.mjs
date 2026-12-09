import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const WORLD_PATH = path.join(ROOT, 'src', 'data', 'worldCatalog.json');

const DEST_URL = 'https://api.specials.de/package/searchDestination.jsonp';
const OFFERS_URL = 'https://api.specials.de/package/searchOffers.jsonp';

function stripJsonp(text) {
  const s = text.indexOf('(');
  const e = text.lastIndexOf(')');
  if (s === -1 || e <= s) return JSON.parse(text);
  return JSON.parse(text.slice(s + 1, e));
}

function fmtDate(offsetDays) {
  const d = new Date(Date.now() + offsetDays * 864e5);
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
}

function norm(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function upgradePic(url, size = 800) {
  return String(url || '').replace(/([?&])size=\d+/i, `$1size=${size}`);
}

async function main() {
  const world = JSON.parse(fs.readFileSync(WORLD_PATH, 'utf8'));

  console.log('Fetching destinations from booking mask...');
  const destRes = await fetch(DEST_URL, { signal: AbortSignal.timeout(15000) });
  const destJson = stripJsonp(await destRes.text());
  const rawDests = [];

  function collectDests(node) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach(collectDests);
      return;
    }
    if (node.code && node.name) {
      rawDests.push({ code: String(node.code), name: String(node.name) });
    }
    Object.values(node).forEach(collectDests);
  }
  collectDests(destJson);

  const uniqueDests = new Map();
  for (const d of rawDests) {
    if (!uniqueDests.has(d.code)) uniqueDests.set(d.code, d.name);
  }
  const destList = Array.from(uniqueDests.entries()).map(([code, name]) => ({
    code,
    name,
    normName: norm(name),
  }));
  console.log(`Loaded ${destList.length} unique booking-mask regions.`);

  const countryBySlug = new Map((world.countries || []).map((c) => [c.slug, c]));

  const EXPLICIT_REGION_CODES = {
    'stockholm-schaeren': '100125',
    'oslo-fjorde': '100120',
    'kopenhagen-seeland': '100087',
    'lappland-rovaniemi': '100090',
    'zurich-ostschweiz': '100130',
    'prager-altstadt': '100142',
    'budapest-donau': '100150',
    'dublin-ostkueste': '100098',
    'amsterdam-nordholland': '100111',
    'paris-ile-de-france': '100093',
    'nizza-cote-dazur': '100094',
    'london-suedengland': '100097',
    'edinburgh-highlands': '100096',
  };

  function findRegionCode(region) {
    if (EXPLICIT_REGION_CODES[region.slug]) return EXPLICIT_REGION_CODES[region.slug];
    const country = countryBySlug.get(region.countrySlug);
    const rNorm = norm(region.name);
    const rTokens = rNorm.split(' ').filter((w) => w.length >= 4);
    const cNorm = norm(country?.name || region.countrySlug);

    // 1. Exact region token match inside country
    for (const d of destList) {
      if (d.normName.includes(cNorm) && rTokens.some((t) => d.normName.includes(t))) {
        return d.code;
      }
    }
    // 2. Direct region token match anywhere
    for (const d of destList) {
      if (rTokens.some((t) => d.normName.includes(t))) {
        return d.code;
      }
    }
    // 3. Country fallback
    for (const d of destList) {
      if (cNorm.length >= 4 && d.normName.includes(cNorm)) {
        return d.code;
      }
    }
    return null;
  }

  const from = fmtDate(7);
  const to = fmtDate(60);

  const regionOffersMap = new Map();
  const regions = world.regions || [];
  const BATCH = 8;

  for (let i = 0; i < regions.length; i += BATCH) {
    const slice = regions.slice(i, i + BATCH);
    await Promise.all(
      slice.map(async (reg) => {
        const code = findRegionCode(reg);
        if (!code) return;
        try {
          const qs = new URLSearchParams({ regionId: code, adults: '2', duration: '7-7', from, to });
          const res = await fetch(`${OFFERS_URL}?${qs.toString()}`, { signal: AbortSignal.timeout(8000) });
          if (!res.ok) return;
          const json = stripJsonp(await res.text());
          const offers = (json?.data?.offers || []).filter(
            (o) => typeof o.picture_url === 'string' && o.picture_url.startsWith('http'),
          );
          if (offers.length > 0) {
            regionOffersMap.set(reg.slug, offers);
          }
        } catch {
          // ignore timeout
        }
      }),
    );
  }

  console.log(`Fetched real booking-mask images for ${regionOffersMap.size} / ${regions.length} worldCatalog regions.`);

  // Update regions
  const countryHeroMap = new Map();
  for (const reg of regions) {
    const offers = regionOffersMap.get(reg.slug);
    if (!offers || offers.length === 0) continue;
    const hero = upgradePic(offers[0].picture_url, 800);
    reg.heroImage = hero;
    if (!countryHeroMap.has(reg.countrySlug)) {
      countryHeroMap.set(reg.countrySlug, hero);
    }
  }

  // Update countries
  for (const c of world.countries || []) {
    const hero = countryHeroMap.get(c.slug);
    if (hero) c.heroImage = hero;
  }

  // Update hotels (use real booking-mask picture_urls + real hotel ratings/prices if available)
  const hotelCounters = new Map();
  for (const h of world.hotels || []) {
    const offers = regionOffersMap.get(h.regionSlug);
    if (!offers || offers.length === 0) continue;
    const idx = hotelCounters.get(h.regionSlug) || 0;
    hotelCounters.set(h.regionSlug, idx + 1);
    const offer = offers[idx % offers.length];
    const mainPic = upgradePic(offer.picture_url, 600);
    const galleryPics = offers.slice(0, 4).map((o) => upgradePic(o.picture_url, 800));
    h.image = mainPic;
    h.gallery = galleryPics.length > 0 ? galleryPics : [mainPic];
  }

  // Update cities, sights, excursions with real regional booking-mask images
  for (const listName of ['cities', 'sights', 'excursions']) {
    const counters = new Map();
    for (const item of world[listName] || []) {
      const offers = regionOffersMap.get(item.regionSlug);
      if (!offers || offers.length === 0) continue;
      const idx = counters.get(item.regionSlug) || 0;
      counters.set(item.regionSlug, idx + 1);
      const pic = upgradePic(offers[idx % offers.length].picture_url, 800);
      item.image = pic;
    }
  }

  fs.writeFileSync(WORLD_PATH, JSON.stringify(world, null, 2), 'utf8');
  console.log('Updated worldCatalog.json with real booking-mask images!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
