import fs from 'node:fs';
import path from 'node:path';

const root = 'src';
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(astro|ts|mjs|css)$/.test(e.name)) files.push(p);
  }
})(root);

const patterns = {
  wording: /preisvergleich|vergleichsportal|vergleichs|\bvergleich|affiliate|redirect|meta-suche|metasuche|vergleiche/gi,
  specials: /specials|ypsilon|ypsnet|webmedia|traffics-switch/gi,
  origPrice: /originalPrice|discountPercent/g,
  partner: /affiliatePartners|affiliateConfig|affiliates\.json/g,
};
const summary = {};
for (const f of files) {
  const t = fs.readFileSync(f, 'utf-8');
  for (const [k, re] of Object.entries(patterns)) {
    const m = t.match(re);
    if (m) {
      summary[k] ??= [];
      summary[k].push(`${f.replace(/\\/g, '/')} (${m.length})`);
    }
  }
}
for (const [k, v] of Object.entries(summary)) {
  console.log(`\n=== ${k} (${v.length} files)`);
  console.log(v.join('\n'));
}
console.log('\n=== ALL FILES');
console.log(files.map((f) => f.replace(/\\/g, '/')).join('\n'));
