import fs from 'node:fs';

const BASE = 'https://www.travelsystem.de/travelshops/8/index.php?id=A-30562-0&ibe=tt';
const res = await fetch(BASE, { headers: { 'User-Agent': 'Mozilla/5.0' }, redirect: 'follow' });
console.log('STATUS', res.status, res.url);
const html = await res.text();
console.log('LEN', html.length);
fs.writeFileSync('scratch_travianet.html', html);

const attrs = [...html.matchAll(/(?:href|src|action|data-[a-z-]+)=["']([^"']+)["']/gi)].map((m) => m[1]);
const uniq = [...new Set(attrs)];
console.log('--- LINKS (ibe / index.php / travelshop) ---');
console.log(uniq.filter((l) => /ibe=|index\.php|travelshop|iframe|\.php/i.test(l)).slice(0, 120).join('\n'));
console.log('--- TITLE ---');
console.log((html.match(/<title>([^<]*)/i) || [])[1]);
console.log('--- NAV TEXT ---');
const text = html
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, '\n')
  .replace(/[ \t]+/g, ' ')
  .replace(/\n\s*\n+/g, '\n');
console.log(text.slice(0, 2500));
