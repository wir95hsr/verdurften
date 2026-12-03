import fs from 'node:fs';

const html = fs.readFileSync('scratch_travianet.html', 'utf-8');
const m = html.match(/var tbeCountries = (\[[\s\S]*?\]);\s*(?:\r?\n|var |<\/script>)/);
if (!m) throw new Error('tbeCountries not found');
const countries = JSON.parse(m[1]);
fs.writeFileSync('scratch_tbeCountries.json', JSON.stringify(countries, null, 1));
console.log('countries', countries.length, 'regions', countries.reduce((a, c) => a + c.regions.length, 0));
const wanted = [1001, 1002, 9003, 1005, 1012, 1006, 9004, 1009, 1003, 1028, 1034, 1015, 1031, 3005, 3001, 3002, 3003, 3004, 1022, 9000, 1032];
for (const c of countries) {
  if (wanted.includes(Number(c.value))) {
    console.log(`\n## ${c.value} ${c.title}`);
    console.log(c.regions.filter((r) => !/Rund|Erlebnis|weitere|Kreuzf/i.test(r.title)).map((r) => `${r.value}:${r.title}`).join(' | '));
  }
}

// Kreuzfahrt page
const r = await fetch('https://www.travelsystem.de/travelshops/8/index.php?id=A-30562-0&ibe=tbe&cur=&site=kf', { headers: { 'User-Agent': 'Mozilla/5.0' } });
const kf = await r.text();
fs.writeFileSync('scratch_kf.html', kf);
const forms = [...kf.matchAll(/<form\b([^>]*)>/gi)].map((x) => x[1]);
console.log('\nKF FORMS', forms);
for (const s of kf.matchAll(/<select\b([^>]*)>([\s\S]*?)<\/select>/gi)) {
  const name = (s[1].match(/(?:name|id)=["']([^"']+)["']/i) || [])[1];
  const opts = [...s[2].matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/gi)].map((o) => `${(o[1].match(/value=["']([^"']*)["']/i) || [])[1]}=${o[2].replace(/<[^>]+>/g, '').trim()}`);
  if (/dep|country|dur|meal|room|child/.test(name || '') && opts.length > 20) continue;
  console.log('KF SELECT', name, opts.length, opts.slice(0, 60).join(' | '));
}
console.log('KF links:', [...new Set([...kf.matchAll(/href=["']([^"']*(?:booking|cruise|kf)[^"']*)["']/gi)].map((x) => x[1].replace(/&amp;/g, '&')))].slice(0, 20));
console.log('KF inputs:', [...kf.matchAll(/<input\b([^>]*)>/gi)].map((x) => x[1].trim()).slice(0, 15).join('\n'));
console.log('KF scripts:', [...kf.matchAll(/<script[^>]*src=["']([^"']+)["']/gi)].map((x) => x[1]));
const idx = kf.indexOf('submit');
console.log('KF submit ctx:', kf.slice(Math.max(0, idx - 200), idx + 400));
