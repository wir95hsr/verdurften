/**
 * scripts/syncTravianetData.mjs
 *
 * Liest den travianet-Travelshop (Agentur-ID A-30562-0) live aus und erzeugt src/data/travianetData.json:
 *  - Abflughäfen (dep), Veranstalter (prtr), Kreuzfahrt-Reedereien & -Regionen (Hochsee / Fluss)
 *  - verifizierte Zuordnung unserer 15 Länder / 45 Regionen auf travianet cntry-/rgn-IDs
 *
 * Aufruf: npm run sync:travianet
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'src', 'data', 'travianetData.json');
const AFFILIATE_ID = 'A-30562-0';
const SHOP_BASE = 'https://www.travelsystem.de/travelshops/8/';
const START_URL = `${SHOP_BASE}index.php?id=${AFFILIATE_ID}&ibe=tt`;
const KF_URL = `${SHOP_BASE}index.php?id=${AFFILIATE_ID}&ibe=tbe&cur=&site=kf`;

// Unsere Portal-Länder -> travianet Länder-ID (cntry)
const COUNTRY_MAP = {
  spanien: '9003',
  griechenland: '9004',
  tuerkei: '1005',
  aegypten: '1012',
  italien: '1009',
  portugal: '1003',
  thailand: '1028',
  malediven: '1034',
  'dominikanische-republik': '1015',
  kroatien: '1031',
  oesterreich: '3005',
  deutschland: '3001',
  'vereinigte-arabische-emirate': '1022',
  tunesien: '9000',
  bulgarien: '1032',
};

// Unsere 45 Portal-Regionen -> travianet cntry + rgn (rgn leer = Länder-/Inselgruppen-Ebene)
const REGION_MAP = {
  mallorca: ['1001', '1002'],
  kanaren: ['1002', ''],
  andalusien: ['9003', '4629'],
  kreta: ['1006', '1085'],
  rhodos: ['1006', '1086'],
  kos: ['1006', '1059'],
  'tuerkische-riviera': ['1005', '4415'],
  aegaeis: ['1005', '4410'],
  'side-alanya': ['1005', '4415'],
  hurghada: ['1012', '1137'],
  'marsa-alam': ['1012', '1134'],
  'sharm-el-sheikh': ['1012', '1138'],
  sardinien: ['1009', '4754'],
  sizilien: ['1009', '4760'],
  'gardasee-adria': ['1009', '4734'],
  algarve: ['1003', '4326'],
  madeira: ['1003', '1019'],
  'lissabon-kueste': ['1003', '4672'],
  phuket: ['1028', '1286'],
  'khao-lak': ['1028', '4820'],
  'koh-samui': ['1028', '4341'],
  'nord-male-atoll': ['1034', '3785'],
  'sued-ari-atoll': ['1034', '3785'],
  'baa-atoll': ['1034', '3785'],
  'punta-cana': ['1015', '1163'],
  bayahibe: ['1015', '4435'],
  'puerto-plata': ['1015', '4431'],
  istrien: ['1031', '4335'],
  dalmatien: ['1031', '4183'],
  'kvarner-bucht': ['1031', '4149'],
  tirol: ['3005', '4579'],
  'salzburger-land': ['3005', '4581'],
  kaernten: ['3005', '4584'],
  'ostsee-ruegen': ['3001', '3849'],
  'nordsee-sylt': ['3001', '4161'],
  'bayerischer-wald-alpen': ['3003', '3837'],
  dubai: ['1022', '1236'],
  'abu-dhabi': ['1022', '4636'],
  'ras-al-khaimah': ['1022', '4638'],
  djerba: ['9000', '4416'],
  hammamet: ['9000', '4750'],
  'mahdia-sousse': ['9000', '4417'],
  sonnenstrand: ['1032', '3893'],
  goldstrand: ['1032', '3894'],
  'obzor-nessebar': ['1032', '3893'],
};

const decode = (s) =>
  String(s)
    .replace(/&amp;/g, '&')
    .replace(/&uuml;/g, 'ü')
    .replace(/&ouml;/g, 'ö')
    .replace(/&auml;/g, 'ä')
    .replace(/&ocirc;/g, 'ô')
    .replace(/&euro;/g, '€')
    .replace(/&#x27;|&#39;/g, "'")
    .trim();

async function get(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'verduften.de-sync/1.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.text();
}

function parseSelects(html) {
  const out = [];
  for (const s of html.matchAll(/<select\b([^>]*)>([\s\S]*?)<\/select>/gi)) {
    const name = (s[1].match(/(?:name|id)=["']([^"']+)["']/i) || [])[1] || '';
    const options = [...s[2].matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/gi)]
      .map((o) => ({
        value: (o[1].match(/value=["']([^"']*)["']/i) || [])[1] || '',
        label: decode(o[2].replace(/<[^>]+>/g, '')),
      }))
      .filter((o) => o.value !== '' && !/^-+/.test(o.label));
    out.push({ name, options });
  }
  return out;
}

const main = await get(START_URL);
const kf = await get(KF_URL);

// 1) Länder & Regionen
const m = main.match(/var tbeCountries = (\[[\s\S]*?\]);\s*(?:\r?\n|var |<\/script>)/);
if (!m) throw new Error('tbeCountries nicht gefunden');
const tbeCountries = JSON.parse(m[1]);
const regionIdsByCountry = new Map(tbeCountries.map((c) => [c.value, new Set(c.regions.map((r) => r.value))]));

// Nav-verifizierte Hotel-/Regionslinks (cntry+rgn)
const navPairs = new Set(
  [...main.matchAll(/#\/hotel\?ngn=package&(?:amp;)?cntry=(\d+)&(?:amp;)?rgn=(\d+)/g)].map((x) => `${x[1]}:${x[2]}`),
);

// 2) Abflughäfen
const selects = parseSelects(main);
const airports = (selects.find((s) => s.name === 'dep')?.options || []).map((o) => ({ code: o.value, name: o.label }));

// 3) Veranstalter
const operators = [...main.matchAll(/prtr=([A-Z0-9]+)"[^>]*>\s*<img[^>]*alt="([^"]+)"/g)].map((x) => ({
  code: x[1],
  name: decode(x[2]),
}));

// 4) Kreuzfahrten
const kfSelects = parseSelects(kf).filter((s) => ['red', 'region'].includes(s.name));
const cruise = {
  hochsee: { reedereien: kfSelects[0]?.options ?? [], regionen: kfSelects[1]?.options ?? [] },
  fluss: { reedereien: kfSelects[2]?.options ?? [], regionen: kfSelects[3]?.options ?? [] },
};

// 5) Sparten aus der Navigation
const sites = [...new Set([...main.matchAll(/site=([a-z_]+)/g)].map((x) => x[1]))].filter(Boolean);

// 6) Zuordnung validieren
const regionMap = {};
const problems = [];
for (const [slug, [cntry, rgn]] of Object.entries(REGION_MAP)) {
  const verified = !rgn || regionIdsByCountry.get(cntry)?.has(rgn) || navPairs.has(`${cntry}:${rgn}`);
  if (!verified) problems.push(`${slug}: ${cntry}/${rgn}`);
  regionMap[slug] = { cntry, rgn, verified: Boolean(verified) };
}
for (const [slug, cntry] of Object.entries(COUNTRY_MAP)) {
  if (!regionIdsByCountry.has(cntry)) problems.push(`Land ${slug}: ${cntry}`);
}

const output = {
  syncedAt: new Date().toISOString(),
  affiliateId: AFFILIATE_ID,
  shopBase: SHOP_BASE,
  startUrl: START_URL,
  sites,
  airports,
  operators,
  cruise,
  countryMap: COUNTRY_MAP,
  regionMap,
};
fs.writeFileSync(OUT, JSON.stringify(output, null, 2), 'utf-8');

console.log(`✅ travianetData.json: ${airports.length} Abflughäfen, ${operators.length} Veranstalter, Sparten: ${sites.join(', ')}`);
console.log(`   Kreuzfahrt: ${cruise.hochsee.reedereien.length} Hochsee-Reedereien / ${cruise.hochsee.regionen.length} Regionen, ${cruise.fluss.reedereien.length} Fluss-Reedereien / ${cruise.fluss.regionen.length} Flüsse`);
console.log(`   Zuordnung: ${Object.keys(regionMap).length} Regionen, ${problems.length} nicht verifiziert ${problems.join(' | ')}`);
