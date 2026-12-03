import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = 'public/images/sparten';
fs.mkdirSync(OUT_DIR, { recursive: true });

const QUERIES = {
  ferienhaeuser: ['finca Mallorca landscape', 'villa Tuscany pool', 'Algarve villa pool', 'finca Ibiza house', 'country house Provence terrace'],
};

const OK_LICENSE = /(CC0|Public domain|PD|CC BY(?:-SA)? \d)/i;
const api = 'https://commons.wikimedia.org/w/api.php';
const UA = { 'User-Agent': 'verduften.de-assets/1.0 (info@verduften.de)' };
const credits = {};

async function search(q) {
  const params = new URLSearchParams({
    action: 'query', format: 'json', generator: 'search', gsrnamespace: '6', gsrlimit: '30',
    gsrsearch: `${q} filetype:bitmap`, prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '1600',
  });
  const r = await fetch(`${api}?${params}`, { headers: UA });
  const j = await r.json();
  return Object.values(j.query?.pages ?? {}).sort((a, b) => a.index - b.index);
}

for (const [slug, qs] of Object.entries(QUERIES)) {
  let done = false;
  for (const q of qs) {
    const pages = await search(q);
    for (const p of pages) {
      const ii = p.imageinfo?.[0];
      if (!ii || ii.mime !== 'image/jpeg') continue;
      if (ii.width < 1600 || ii.height < 900 || ii.width / ii.height < 1.3) continue;
      const lic = ii.extmetadata?.LicenseShortName?.value || '';
      if (!OK_LICENSE.test(lic)) continue;
      if (/restricted|nonfree|logo|map|diagram|drawing|interior|inside/i.test(p.title)) continue;
      const res = await fetch(ii.thumburl || ii.url, { headers: UA });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 60_000) continue;
      fs.writeFileSync(path.join(OUT_DIR, `${slug}.jpg`), buf);
      const strip = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      credits[slug] = {
        file: `/images/sparten/${slug}.jpg`,
        title: p.title.replace(/^File:/, ''),
        author: strip(ii.extmetadata?.Artist?.value) || 'Unbekannt',
        license: lic,
        licenseUrl: strip(ii.extmetadata?.LicenseUrl?.value),
        source: ii.descriptionurl,
      };
      console.log(`✓ ${slug.padEnd(14)} ${p.title} | ${lic} | ${ii.width}x${ii.height} | ${(buf.length / 1024) | 0} KB`);
      done = true;
      break;
    }
    if (done) break;
  }
  if (!done) console.log(`✗ ${slug}: kein geeignetes Bild gefunden`);
}
const credFile = 'src/data/imageCredits.json';
const prev = fs.existsSync(credFile) ? JSON.parse(fs.readFileSync(credFile, 'utf8')) : {};
fs.writeFileSync(credFile, JSON.stringify({ ...prev, ...credits }, null, 2));
