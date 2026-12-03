import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = 'public/images/sparten';
fs.mkdirSync(OUT_DIR, { recursive: true });

const QUERIES = {
  hotels: ['resort hotel swimming pool palm trees', 'luxury hotel pool sunset'],
  fluege: ['Airbus A320 airliner landing blue sky', 'airplane wing sunset clouds'],
  kreuzfahrten: ['cruise ship sea sunset', 'AIDA cruise ship Mediterranean'],
  ferienhaeuser: ['finca Mallorca house pool', 'holiday villa swimming pool Mediterranean'],
  mietwagen: ['car driving coastal road sea', 'rental car convertible coast road'],
  parken: ['airport terminal parking cars', 'Frankfurt airport terminal'],
  pauschalreisen: ['Mallorca beach turquoise water', 'tropical beach palm trees turquoise'],
  'last-minute': ['beach sunset palm', 'Canary Islands beach'],
};

const OK_LICENSE = /(CC0|Public domain|PD|CC BY(?:-SA)? \d)/i;
const api = 'https://commons.wikimedia.org/w/api.php';
const credits = {};

async function search(q) {
  const params = new URLSearchParams({
    action: 'query', format: 'json', generator: 'search', gsrnamespace: '6', gsrlimit: '25',
    gsrsearch: `${q} filetype:bitmap`, prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '1600',
  });
  const r = await fetch(`${api}?${params}`, { headers: { 'User-Agent': 'verduften.de-assets/1.0 (info@verduften.de)' } });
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
      if (ii.width < 2000 || ii.height < 1100 || ii.width / ii.height < 1.35) continue;
      const lic = ii.extmetadata?.LicenseShortName?.value || '';
      if (!OK_LICENSE.test(lic)) continue;
      if (/restricted|nonfree|logo|map|diagram|drawing/i.test(p.title + (ii.extmetadata?.Restrictions?.value || ''))) continue;
      const res = await fetch(ii.thumburl || ii.url, { headers: { 'User-Agent': 'verduften.de-assets/1.0 (info@verduften.de)' } });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 80_000) continue;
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
      console.log(`✓ ${slug.padEnd(16)} ${p.title} | ${lic} | ${ii.width}x${ii.height} | ${(buf.length / 1024) | 0} KB`);
      done = true;
      break;
    }
    if (done) break;
  }
  if (!done) console.log(`✗ ${slug}: kein geeignetes Bild gefunden`);
}
fs.writeFileSync('src/data/imageCredits.json', JSON.stringify(credits, null, 2));
