import fs from 'node:fs';

const html = fs.readFileSync('scratch_travianet.html', 'utf-8');
const anchors = [...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].map((m) => ({
  href: m[1].replace(/&amp;/g, '&'),
  text: m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
}));
const seen = new Set();
for (const a of anchors) {
  if (!/id=A-30562-0|booking\.php/.test(a.href)) continue;
  const key = a.href + '|' + a.text;
  if (seen.has(key)) continue;
  seen.add(key);
  console.log(a.text.padEnd(38), '=>', a.href);
}

console.log('--- header probes ---');
for (const url of [
  'https://www.travelsystem.de/travelshops/8/index.php?id=A-30562-0&ibe=tbe&cur=&site=kf',
  'https://www.travelsystem.de/travelshops/8/index.php?id=A-30562-0&ibe=tbe&cur=&site=fewo',
  'https://www.travelsystem.de/travelshops/8/index.php?id=A-30562-0&ibe=tbe&cur=&site=mw',
  'https://www.travelsystem.de/travelshops/8/booking.php?id=A-30562-0&ibe=tbe&cur=',
]) {
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const h = await r.text();
    console.log(r.status, url);
    console.log('  X-Frame-Options:', r.headers.get('x-frame-options'), '| CSP:', r.headers.get('content-security-policy'));
    const t = h.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    console.log('  TEXT:', t.slice(0, 350));
  } catch (e) {
    console.log('ERR', url, e.message);
  }
}
const r0 = await fetch('https://www.travelsystem.de/travelshops/8/index.php?id=A-30562-0&ibe=tt');
console.log('MAIN X-Frame-Options:', r0.headers.get('x-frame-options'), '| CSP:', r0.headers.get('content-security-policy'));
