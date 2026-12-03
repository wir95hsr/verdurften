import fs from 'node:fs';

const html = fs.readFileSync('scratch_travianet.html', 'utf-8');
const selects = [...html.matchAll(/<select\b([^>]*)>([\s\S]*?)<\/select>/gi)];
console.log('SELECT COUNT', selects.length);
for (const s of selects) {
  const name = (s[1].match(/(?:name|id)=["']([^"']+)["']/i) || [])[1];
  const opts = [...s[2].matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/gi)].map((o) => ({
    v: (o[1].match(/value=["']([^"']*)["']/i) || [])[1],
    t: o[2].replace(/<[^>]+>/g, '').trim(),
  }));
  console.log('=== SELECT', name, 'options:', opts.length);
  console.log(opts.slice(0, 90).map((o) => `${o.v}=${o.t}`).join(' | '));
}
const forms = [...html.matchAll(/<form\b([^>]*)>/gi)].map((m) => m[1]);
console.log('FORMS', forms);
const inputs = [...html.matchAll(/<input\b([^>]*)>/gi)].map((m) => m[1]).slice(0, 40);
console.log('INPUTS', inputs.join('\n'));
const scripts = [...html.matchAll(/<script[^>]*src=["']([^"']+)["']/gi)].map((m) => m[1]);
console.log('SCRIPTS', scripts);
