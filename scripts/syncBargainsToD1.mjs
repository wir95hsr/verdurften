import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const SQL_OUT = path.resolve('migrations/0003_live_bargains.sql');
const SPECIALS_REGIONS = [
  { regionId: '133', countrySlug: 'spanien', regionSlug: 'mallorca' },
  { regionId: '135', countrySlug: 'spanien', regionSlug: 'kanaren' },
  { regionId: '46', countrySlug: 'griechenland', regionSlug: 'kreta' },
  { regionId: '560', countrySlug: 'aegypten', regionSlug: 'hurghada' },
  { regionId: '149', countrySlug: 'tuerkei', regionSlug: 'tuerkische-riviera' },
  { regionId: '160', countrySlug: 'vereinigte-arabische-emirate', regionSlug: 'dubai' },
];

const MIN_RECOMMENDATION = 85;
const MIN_STARS = 3;

function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatDate(offsetDays) {
  const dt = new Date(Date.now() + offsetDays * 86400000);
  return `${String(dt.getDate()).padStart(2, '0')}.${String(dt.getMonth() + 1).padStart(2, '0')}.${dt.getFullYear()}`;
}

function stripJsonp(text) {
  const trimmed = String(text || '').trim();
  const s = trimmed.indexOf('(');
  const e = trimmed.lastIndexOf(')');
  if (s === -1 || e <= s) return JSON.parse(trimmed);
  return JSON.parse(trimmed.slice(s + 1, e));
}

function sqlEsc(val) {
  return `'${String(val ?? '').replace(/'/g, "''")}'`;
}

async function run() {
  const from = formatDate(7);
  const to = formatDate(45);
  const bestByGiata = new Map();

  for (const reg of SPECIALS_REGIONS) {
    const qs = new URLSearchParams({
      regionId: reg.regionId,
      adults: '2',
      duration: '7-7',
      from,
      to,
    });
    const url = `https://api.specials.de/package/searchOffers.jsonp?${qs.toString()}`;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) continue;
      const parsed = stripJsonp(await res.text());
      const offers = Array.isArray(parsed?.data?.offers) ? parsed.data.offers : [];
      for (const offer of offers) {
        const giataId = String(offer.giata_id || '').trim();
        const price = Math.round(Number(offer.price_adult) || 0);
        const rec = Math.round(Number(offer.hotel_recommendation) || 0);
        const stars = Math.round(Number(offer.hotel_category) || 0);
        if (!giataId || price <= 0 || rec < MIN_RECOMMENDATION || stars < MIN_STARS) continue;

        const existing = bestByGiata.get(giataId);
        if (!existing || price < existing.priceFrom) {
          const slug = `${slugify(offer.hotel_name)}-${giataId}`;
          const rating = Number(((rec / 100) * 10).toFixed(1));
          const originalPrice = Math.round(price * 1.18);
          const discountPercent = Math.round(((originalPrice - price) / originalPrice) * 100);
          const hotel = {
            slug,
            name: String(offer.hotel_name || 'Top-Hotel'),
            stars,
            rating,
            reviewCount: Number(offer.hotel_num_ratings) || 0,
            recommendationRate: rec,
            countrySlug: reg.countrySlug,
            regionSlug: reg.regionSlug,
            location: offer.city_name ? `${offer.city_name}, ${offer.region_name}` : String(offer.region_name || reg.regionSlug),
            boardTypes: [String(offer.board_name || 'Halbpension')],
            priceFrom: price,
            originalPrice,
            discountPercent,
            image: String(offer.picture_url || '').startsWith('http')
              ? String(offer.picture_url).replace(/(&|\?)size=\d+/i, '$1size=600')
              : '/images/mallorca.jpg',
            gallery: ['/images/mallorca.jpg'],
            tags: ['Top-Schnäppchen', `${rec}% Empf.`, String(offer.board_name || 'Pauschal')],
            beachDistance: 'Strand- / Ortsnähe',
            airportTransfer: 'Inkl. Transfer (je nach Tarif)',
            description: `Tagesaktuelles Top-Schnäppchen: ${offer.hotel_name} (${stars}★) mit ${rec}% Weiterempfehlung ab ${price} € p. P.`,
            highlights: [`${rec}% Weiterempfehlung`, `${offer.board_name || 'Halbpension'}`, `Live aktualisiert (${new Date().toISOString().slice(0, 10)})`],
            amenities: ['WLAN', 'Klimaanlage', 'Rezeption'],
            roomTypes: [{ name: String(offer.lodging_name || 'Doppelzimmer'), size: '25 m²', guests: '2 Personen', priceFrom: price }],
            ratingBreakdown: [{ label: 'Gesamt', score: rating }, { label: 'Lage', score: 9.0 }, { label: 'Service', score: rating }],
          };
          bestByGiata.set(giataId, hotel);
        }
      }
    } catch (err) {
      console.warn(`Region ${reg.regionSlug} sync skipped:`, err.message);
    }
  }

  const bargains = Array.from(bestByGiata.values())
    .sort((a, b) => a.priceFrom - b.priceFrom)
    .slice(0, 120);

  const sqlLines = bargains.map(
    (h) =>
      `INSERT INTO hotels (slug, country_slug, region_slug, city_slug, name, rating, price_from, data) VALUES (${sqlEsc(h.slug)}, ${sqlEsc(h.countrySlug)}, ${sqlEsc(h.regionSlug)}, '', ${sqlEsc(h.name)}, ${h.rating}, ${h.priceFrom}, ${sqlEsc(JSON.stringify(h))}) ON CONFLICT(slug) DO UPDATE SET price_from = excluded.price_from, rating = excluded.rating, data = excluded.data;`,
  );

  fs.writeFileSync(SQL_OUT, sqlLines.join('\n') + '\n', 'utf8');
  console.log(`Generated ${bargains.length} live top bargains in ${SQL_OUT}`);

  if (process.argv.includes('--apply') && bargains.length > 0) {
    if (!process.env.CLOUDFLARE_API_TOKEN || !process.env.CLOUDFLARE_ACCOUNT_ID) {
      console.warn(
        '::warning::CLOUDFLARE_API_TOKEN oder CLOUDFLARE_ACCOUNT_ID fehlt in den GitHub Secrets – D1-Upload übersprungen (der stündliche Cloudflare Worker Cron in src/worker.ts synchronisiert D1 automatisch).',
      );
      return;
    }
    execSync(`npx wrangler d1 execute verdurften-catalog --remote --file=${SQL_OUT} --yes`, {
      stdio: 'inherit',
    });
  }
}

run();
