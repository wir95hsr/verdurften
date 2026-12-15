import type { APIRoute } from 'astro';
import { getD1FromLocals } from '../../../lib/d1Catalog';
import type { PriceDb } from '../../../lib/priceData';
import { getTrackedDestination } from '../../../lib/priceView';
import {
  confirmMail,
  ensureAlertTable,
  escapeHtml,
  isAlertEnabled,
  isValidEmail,
  sendMail,
  type AlertEnv,
} from '../../../lib/priceAlert';

function envOf(locals: unknown): AlertEnv | undefined {
  return (locals as { runtime?: { env?: AlertEnv } })?.runtime?.env;
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}

function page(title: string, text: string): Response {
  const html = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)} | verduften.de</title></head>
<body style="font-family:Arial,sans-serif;max-width:560px;margin:60px auto;padding:0 16px;color:#0b192c"><h1>${escapeHtml(title)}</h1><p>${text}</p><p><a href="/preise/">Zum Preis-Radar</a></p></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

/** Anmelden: { email, region, maxPrice, consent } -> Bestätigungsmail (Double-Opt-in) */
export const POST: APIRoute = async ({ request, locals }) => {
  const env = envOf(locals);
  const db = getD1FromLocals(locals) as unknown as PriceDb | undefined;
  if (!isAlertEnabled(env) || !db) return json({ ok: false, error: 'Preisalarm ist noch nicht verfügbar.' }, 503);

  let body: { email?: string; region?: string; maxPrice?: number | string; consent?: boolean; website?: string };
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'Ungültige Anfrage' }, 400);
  }
  if (body.website) return json({ ok: true }); // Honeypot
  const email = String(body.email || '').trim().toLowerCase();
  const dest = getTrackedDestination(String(body.region || ''));
  const maxPrice = Math.round(Number(body.maxPrice));
  if (!isValidEmail(email)) return json({ ok: false, error: 'Bitte gib eine gültige E-Mail-Adresse ein.' }, 400);
  if (!dest) return json({ ok: false, error: 'Unbekanntes Reiseziel.' }, 400);
  if (!Number.isFinite(maxPrice) || maxPrice < 100 || maxPrice > 10000) return json({ ok: false, error: 'Bitte gib einen Wunschpreis zwischen 100 und 10.000 € an.' }, 400);
  if (body.consent !== true) return json({ ok: false, error: 'Bitte stimme den Benachrichtigungen zu.' }, 400);

  await ensureAlertTable(db);
  const open = await db
    .prepare(`SELECT COUNT(*) AS n FROM price_alerts WHERE email = ? AND status IN ('pending','active')`)
    .bind(email)
    .first<{ n: number }>();
  if ((open?.n ?? 0) >= 10) return json({ ok: false, error: 'Für diese Adresse gibt es schon 10 Preisalarme.' }, 429);

  const token = crypto.randomUUID().replace(/-/g, '');
  await db
    .prepare(`INSERT INTO price_alerts (email, region_slug, max_price, token, status, created_at) VALUES (?, ?, ?, ?, 'pending', ?)`)
    .bind(email, dest.slug, maxPrice, token, new Date().toISOString())
    .run();
  const mail = confirmMail(dest.name, maxPrice, token);
  const sent = await sendMail(env!, email, mail.subject, mail.html);
  if (!sent) return json({ ok: false, error: 'Die Bestätigungsmail konnte nicht gesendet werden. Bitte versuche es später.' }, 502);
  return json({ ok: true });
};

/** Links aus den Mails: ?action=bestaetigen|abmelden&token=... */
export const GET: APIRoute = async ({ url, locals }) => {
  const db = getD1FromLocals(locals) as unknown as PriceDb | undefined;
  const token = (url.searchParams.get('token') || '').replace(/[^a-f0-9]/gi, '');
  const action = url.searchParams.get('action');
  if (!db || token.length < 20) return page('Link ungültig', 'Dieser Link ist ungültig oder abgelaufen.');
  await ensureAlertTable(db);
  if (action === 'bestaetigen') {
    await db
      .prepare(`UPDATE price_alerts SET status = 'active', confirmed_at = ? WHERE token = ? AND status = 'pending'`)
      .bind(new Date().toISOString(), token)
      .run();
    return page('Preisalarm bestätigt', 'Danke! Wir schreiben dir, sobald dein Wunschpreis erreicht ist, höchstens einmal pro Woche.');
  }
  if (action === 'abmelden') {
    await db.prepare(`UPDATE price_alerts SET status = 'off' WHERE token = ?`).bind(token).run();
    return page('Preisalarm abbestellt', 'Du bekommst zu diesem Preisalarm keine Mails mehr.');
  }
  return page('Link ungültig', 'Dieser Link ist ungültig.');
};
