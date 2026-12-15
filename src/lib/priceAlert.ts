/**
 * Phase 3: Preisalarm per E-Mail (Double-Opt-in).
 *
 * Bleibt unsichtbar, bis ein Mail-Dienst eingerichtet ist:
 *   wrangler secret put BREVO_API_KEY   (oder RESEND_API_KEY)
 *   und in wrangler.jsonc vars: PRICE_ALERT_FROM_EMAIL = "preisalarm@verduften.de"
 * Vor dem Einschalten Datenschutzerklärung um den Preisalarm ergänzen.
 */
import type { PriceDb } from './priceData';

export interface AlertEnv {
  BREVO_API_KEY?: string;
  RESEND_API_KEY?: string;
  PRICE_ALERT_FROM_EMAIL?: string;
}

export const SITE = 'https://www.verduften.de';

export const ALERT_TABLE_SQL = [
  `CREATE TABLE IF NOT EXISTS price_alerts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    region_slug TEXT NOT NULL,
    max_price INTEGER NOT NULL,
    token TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL,
    confirmed_at TEXT,
    last_sent_at TEXT,
    last_price INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS idx_price_alerts_status ON price_alerts(status, region_slug)`,
  `CREATE INDEX IF NOT EXISTS idx_price_alerts_email ON price_alerts(email)`,
];

export function isAlertEnabled(env: AlertEnv | undefined): boolean {
  return Boolean(env && (env.BREVO_API_KEY || env.RESEND_API_KEY) && env.PRICE_ALERT_FROM_EMAIL);
}

export async function ensureAlertTable(db: PriceDb): Promise<void> {
  for (const sql of ALERT_TABLE_SQL) await db.prepare(sql).bind().run();
}

export function isValidEmail(email: string): boolean {
  return email.length <= 200 && /^[^\s@<>()",;]+@[^\s@<>()",;]+\.[a-z]{2,}$/i.test(email);
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]!);
}

export async function sendMail(env: AlertEnv, to: string, subject: string, html: string): Promise<boolean> {
  const from = env.PRICE_ALERT_FROM_EMAIL!;
  try {
    if (env.BREVO_API_KEY) {
      const res = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ sender: { email: from, name: 'verduften.de Preisalarm' }, to: [{ email: to }], subject, htmlContent: html }),
      });
      return res.ok;
    }
    if (env.RESEND_API_KEY) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: `verduften.de Preisalarm <${from}>`, to: [to], subject, html }),
      });
      return res.ok;
    }
  } catch {
    return false;
  }
  return false;
}

function mailFrame(body: string, token: string): string {
  return `<div style="font-family:Arial,sans-serif;max-width:560px;color:#0b192c">${body}
<p style="font-size:12px;color:#666;margin-top:24px">Du bekommst diese Mail, weil du auf verduften.de einen Preisalarm angelegt hast.
<a href="${SITE}/api/preisalarm/?action=abmelden&token=${token}">Preisalarm abbestellen</a>.
Anbieter: ZAQQ GmbH, siehe <a href="${SITE}/impressum/">Impressum</a>.</p></div>`;
}

export function confirmMail(destName: string, maxPrice: number, token: string): { subject: string; html: string } {
  return {
    subject: `Bitte bestätige deinen Preisalarm für ${destName}`,
    html: mailFrame(
      `<p>Hallo,</p><p>du möchtest benachrichtigt werden, sobald eine Woche ${escapeHtml(destName)} (Pauschalreise, 7 Nächte, inkl. Flug) <strong>${maxPrice} € pro Person</strong> oder weniger kostet.</p>
<p><a href="${SITE}/api/preisalarm/?action=bestaetigen&token=${token}" style="display:inline-block;background:#ff4d1c;color:#fff;padding:12px 18px;border-radius:10px;text-decoration:none;font-weight:bold">Preisalarm bestätigen</a></p>
<p>Wenn du das nicht warst, ignoriere diese Mail einfach. Ohne Bestätigung schicken wir dir nichts.</p>`,
      token,
    ),
  };
}

export function hitMail(destName: string, slug: string, price: number, maxPrice: number, token: string): { subject: string; html: string } {
  return {
    subject: `${destName} jetzt ab ${price} € – dein Preisalarm`,
    html: mailFrame(
      `<p>Gute Nachricht: Die günstigste Woche ${escapeHtml(destName)} kostet gerade <strong>${price} € pro Person</strong> (dein Wunschpreis: ${maxPrice} €).</p>
<p><a href="${SITE}/preise/${slug}/" style="display:inline-block;background:#ff4d1c;color:#fff;padding:12px 18px;border-radius:10px;text-decoration:none;font-weight:bold">Angebote ansehen</a></p>
<p style="font-size:13px;color:#444">Preise ändern sich laufend. Der verbindliche Preis steht in der Buchung für deinen Termin und Abflughafen.</p>`,
      token,
    ),
  };
}

interface AlertRow {
  id: number;
  email: string;
  region_slug: string;
  max_price: number;
  token: string;
  last_sent_at: string | null;
}

/** Cron: aktive Alarme prüfen; höchstens eine Mail pro Alarm und Woche. */
export async function checkPriceAlerts(
  db: PriceDb,
  env: AlertEnv,
  nameFor: (slug: string) => string,
): Promise<{ checked: number; sent: number }> {
  if (!isAlertEnabled(env)) return { checked: 0, sent: 0 };
  await ensureAlertTable(db);
  const today = new Date().toISOString().slice(0, 10);
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString();
  const res = await db
    .prepare(
      `SELECT a.id, a.email, a.region_slug, a.max_price, a.token, a.last_sent_at, d.min_price
       FROM price_alerts a JOIN price_daily d ON d.region_slug = a.region_slug AND d.day = ?
       WHERE a.status = 'active' AND d.min_price <= a.max_price
         AND (a.last_sent_at IS NULL OR a.last_sent_at < ?)
       LIMIT 200`,
    )
    .bind(today, weekAgo)
    .all<AlertRow & { min_price: number }>();
  const rows = res.results ?? [];
  let sent = 0;
  for (const r of rows) {
    const mail = hitMail(nameFor(r.region_slug), r.region_slug, r.min_price, r.max_price, r.token);
    if (await sendMail(env, r.email, mail.subject, mail.html)) {
      sent += 1;
      await db
        .prepare(`UPDATE price_alerts SET last_sent_at = ?, last_price = ? WHERE id = ?`)
        .bind(new Date().toISOString(), r.min_price, r.id)
        .run();
    }
  }
  return { checked: rows.length, sent };
}
