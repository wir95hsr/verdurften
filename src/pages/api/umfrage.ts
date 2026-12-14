import type { APIRoute } from 'astro';

// RECHTLICH PRÜFEN: Empfängeradresse der Umfrage (Datenschutzerklärung anpassen)
const RECIPIENT_EMAIL = 'info@verduften.de';

interface SurveyPayload {
  reasons?: string[];
  message?: string;
  email?: string;
  pageUrl?: string;
}

interface RuntimeEnv {
  DB?: {
    prepare(query: string): {
      run(): Promise<unknown>;
      bind(...values: unknown[]): {
        run(): Promise<unknown>;
      };
    };
  };
  RESEND_API_KEY?: string;
  WEB3FORMS_ACCESS_KEY?: string;
  SURVEY_FROM_EMAIL?: string;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export const POST: APIRoute = async ({ request, locals }) => {
  let body: SurveyPayload;
  try {
    body = (await request.json()) as SurveyPayload;
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Ungültige Anfrage' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const reasons = Array.isArray(body.reasons)
    ? body.reasons
        .filter((r): r is string => typeof r === 'string' && r.trim().length > 0)
        .map((r) => r.trim().slice(0, 140))
        .slice(0, 10)
    : [];
  const message = cleanText(body.message, 2000);
  const userEmail = cleanText(body.email, 200);
  const pageUrl = cleanText(body.pageUrl, 500) || 'https://www.verduften.de/';

  if (reasons.length === 0 && !message) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Bitte wähle mindestens einen Grund aus oder schreibe eine kurze Nachricht.' }),
      { status: 400, headers: { 'Content-Type': 'application/json; charset=utf-8' } },
    );
  }

  const env = (locals as { runtime?: { env?: RuntimeEnv } })?.runtime?.env;
  const createdAt = new Date().toISOString();
  let savedToDb = false;
  let emailed = false;

  // 1. Persist in D1 so no feedback is ever lost
  if (env?.DB) {
    try {
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS survey_responses (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          created_at TEXT NOT NULL,
          reasons TEXT NOT NULL,
          message TEXT NOT NULL,
          user_email TEXT NOT NULL,
          page_url TEXT NOT NULL
        )`,
      ).run();

      await env.DB.prepare(
        `INSERT INTO survey_responses (created_at, reasons, message, user_email, page_url)
         VALUES (?, ?, ?, ?, ?)`,
      )
        .bind(createdAt, JSON.stringify(reasons), message, userEmail, pageUrl)
        .run();
      savedToDb = true;
    } catch (err) {
      console.error('Survey D1 error:', err);
    }
  }

  const subject = 'verduften.de Umfrage: Was hält Kunden vom Buchen ab?';
  const textBody = [
    'Neue Antwort aus der verduften.de Buchungs-Umfrage:',
    '',
    `Zeitpunkt: ${createdAt}`,
    `Seite: ${pageUrl}`,
    `Ausgewählte Gründe: ${reasons.length > 0 ? reasons.join(' | ') : 'Keine Auswahl'}`,
    `Freitext: ${message || '(leer)'}`,
    `Rückfrage-E-Mail: ${userEmail || '(nicht angegeben)'}`,
  ].join('\n');

  // 2. Send via Resend if RESEND_API_KEY is configured
  if (!emailed && env?.RESEND_API_KEY) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.SURVEY_FROM_EMAIL || 'verduften.de Umfrage <onboarding@resend.dev>',
          to: [RECIPIENT_EMAIL],
          ...(userEmail ? { reply_to: userEmail } : {}),
          subject,
          text: textBody,
        }),
      });
      if (res.ok) {
        emailed = true;
      } else {
        console.error('Resend API error:', res.status, await res.text());
      }
    } catch (err) {
      console.error('Resend fetch error:', err);
    }
  }

  // 3. Send via Web3Forms if WEB3FORMS_ACCESS_KEY is configured
  if (!emailed && env?.WEB3FORMS_ACCESS_KEY) {
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: env.WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: 'verduften.de Umfrage',
          Gruende: reasons.length > 0 ? reasons.join(' | ') : 'Keine Auswahl',
          Nachricht: message || '(leer)',
          Rueckfrage_Email: userEmail || '(nicht angegeben)',
          Seite: pageUrl,
        }),
      });
      if (res.ok) {
        const json = (await res.json()) as { success?: boolean };
        if (json.success) emailed = true;
      }
    } catch (err) {
      console.error('Web3Forms fetch error:', err);
    }
  }

  // 4. Server-side FormSubmit attempt with verduften.de Origin/Referer
  if (!emailed) {
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Origin: 'https://www.verduften.de',
          Referer: pageUrl.startsWith('http') ? pageUrl : 'https://www.verduften.de/',
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          Gruende: reasons.length > 0 ? reasons.join(' | ') : 'Keine Auswahl',
          Nachricht: message || '(leer)',
          Rueckfrage_Email: userEmail || '(nicht angegeben)',
          Seite: pageUrl,
        }),
      });
      if (res.ok) {
        const json = (await res.json()) as { success?: boolean | string };
        if (json.success === true || json.success === 'true') {
          emailed = true;
        }
      }
    } catch (err) {
      console.error('FormSubmit server error:', err);
    }
  }

  return new Response(
    JSON.stringify({
      ok: true,
      savedToDb,
      emailed,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    },
  );
};
