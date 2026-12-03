import fs from 'node:fs';
const base = 'https://www.travelsystem.de/travelshops/8/';
for (const f of ['js/searchform.js', 'js/global.js']) {
  const r = await fetch(base + f, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  const t = await r.text();
  fs.writeFileSync('scratch_' + f.replace(/[\/.]/g, '_') + '.txt', t);
  console.log('=====', f, r.status, t.length);
  const i = t.indexOf('submitSearch');
  console.log(i >= 0 ? t.slice(Math.max(0, i - 200), i + 3500) : t.slice(0, 1200));
}
