import type { APIRoute } from 'astro';
import {
  countries,
  deals,
  getCountryBySlug,
  getRegionOnlyBySlug,
  hotels,
  regions,
  type Deal,
  type Hotel,
} from '../../lib/travel';

interface RuntimeEnv {
  AI?: {
    run(model: string, input: unknown): Promise<{ response?: string }>;
  };
  GEMINI_API_KEY?: string;
  OPENAI_API_KEY?: string;
}

interface ParsedIntent {
  destinations: string[];
  maxPrice: number | null;
  minStars: number;
  board: string;
  days: number | null;
  airport: string;
  tags: string[];
  months: string[];
  monthIndex: number | null;
  wantWarm: boolean;
  wantFamily: boolean;
  wantAdultsOnly: boolean;
  wantWellness: boolean;
  wantBeach: boolean;
  wantBudget: boolean;
  wantLuxury: boolean;
  keywords: string[];
}

const MONTH_INDEX_MAP: Record<string, number> = {
  januar: 0,
  februar: 1,
  'märz': 2,
  maerz: 2,
  april: 3,
  mai: 4,
  juni: 5,
  juli: 6,
  august: 7,
  september: 8,
  oktober: 9,
  november: 10,
  dezember: 11,
  frühling: 3,
  fruehling: 3,
  sommer: 6,
  herbst: 9,
  winter: 0,
};

const MONTH_MAP: Record<string, string> = {
  januar: 'Jan',
  februar: 'Feb',
  'märz': 'Mär',
  maerz: 'Mär',
  april: 'Apr',
  mai: 'Mai',
  juni: 'Jun',
  juli: 'Jul',
  august: 'Aug',
  september: 'Sep',
  oktober: 'Okt',
  november: 'Nov',
  dezember: 'Dez',
  frühling: 'Apr',
  fruehling: 'Apr',
  sommer: 'Jul',
  herbst: 'Okt',
  winter: 'Jan',
};

const AIRPORT_SYNONYMS: Record<string, string> = {
  frankfurt: 'FRA',
  fra: 'FRA',
  münchen: 'MUC',
  muenchen: 'MUC',
  muc: 'MUC',
  düsseldorf: 'DUS',
  duesseldorf: 'DUS',
  dus: 'DUS',
  berlin: 'BER',
  ber: 'BER',
  hamburg: 'HAM',
  ham: 'HAM',
  köln: 'CGN',
  koeln: 'CGN',
  cgn: 'CGN',
  stuttgart: 'STR',
  str: 'STR',
  hannover: 'HAJ',
  haj: 'HAJ',
  nürnberg: 'NUE',
  nuernberg: 'NUE',
  nue: 'NUE',
  leipzig: 'LEJ',
  lej: 'LEJ',
};

const DESTINATION_SYNONYMS: Record<string, string[]> = {
  malle: ['mallorca'],
  kanaren: ['gran canaria', 'teneriffa', 'fuerteventura', 'lanzarote', 'kanarische inseln'],
  balearen: ['mallorca', 'ibiza', 'menorca'],
  türkei: ['türkei', 'türkische riviera', 'antalya', 'belek', 'side', 'alanya'],
  tuerkei: ['türkei', 'türkische riviera', 'antalya', 'belek', 'side', 'alanya'],
  griechenland: ['griechenland', 'kreta', 'rhodos', 'kos', 'korfu', 'santorin'],
  ägypten: ['ägypten', 'hurghada', 'marsa alam', 'sharm el sheikh'],
  aegypten: ['ägypten', 'hurghada', 'marsa alam', 'sharm el sheikh'],
  spanien: ['spanien', 'mallorca', 'kanaren', 'teneriffa', 'fuerteventura', 'gran canaria', 'andalusien'],
  italien: ['italien', 'sardinien', 'sizilien', 'gardasee', 'toskana'],
  portugal: ['portugal', 'algarve', 'madeira'],
};

function parseGermanTravelPrompt(prompt: string): ParsedIntent {
  const lower = prompt.toLowerCase();

  // Price extraction: "unter 800", "max 1000", "bis 600 €", "800 euro"
  let maxPrice: number | null = null;
  const priceMatch = lower.match(/(?:unter|bis|max(?:imal)?\.?|budget)\s*(\d{3,4})\s*(?:€|eur|euro)?/i)
    || lower.match(/(\d{3,4})\s*(?:€|eur|euro)/i);
  if (priceMatch) {
    const val = Number(priceMatch[1]);
    if (val >= 150 && val <= 10000) maxPrice = val;
  }

  // Days extraction: "7 Tage", "1 Woche", "2 Wochen", "10 Nächte"
  let days: number | null = null;
  const weekMatch = lower.match(/(\d+)\s*woche/i);
  const dayMatch = lower.match(/(\d+)\s*(?:tag|tage|nächte|naechte)/i);
  if (weekMatch) {
    days = Number(weekMatch[1]) * 7;
  } else if (dayMatch) {
    days = Number(dayMatch[1]);
  } else if (/wochenende|kurztrip|kurzurlaub/.test(lower)) {
    days = 3;
  }

  // Board / Verpflegung
  let board = '';
  if (/all\s*inclusive|all-inclusive|\bai\b|rundum/.test(lower)) {
    board = 'All Inclusive';
  } else if (/halbpension|\bhp\b/.test(lower)) {
    board = 'Halbpension';
  } else if (/frühstück|fruehstueck/.test(lower)) {
    board = 'Frühstück';
  } else if (/ohne\s*verpflegung|nur\s*übernachtung/.test(lower)) {
    board = 'Ohne';
  }

  // Stars
  let minStars = 0;
  if (/5\s*\*|5\s*sterne|fünf\s*sterne|luxus/.test(lower)) {
    minStars = 5;
  } else if (/4[,.]5\s*\*|4[,.]5\s*sterne/.test(lower)) {
    minStars = 4.5;
  } else if (/4\s*\*|4\s*sterne|vier\s*sterne/.test(lower)) {
    minStars = 4;
  }

  // Airport
  let airport = '';
  for (const [key, code] of Object.entries(AIRPORT_SYNONYMS)) {
    const re = new RegExp(`\\b${key}\\b`, 'i');
    if (re.test(lower)) {
      airport = code;
      break;
    }
  }

  // Months
  const months: string[] = [];
  let monthIndex: number | null = null;
  for (const [mKey, mShort] of Object.entries(MONTH_MAP)) {
    if (lower.includes(mKey) && !months.includes(mShort)) {
      months.push(mShort);
      if (monthIndex === null && mKey in MONTH_INDEX_MAP) {
        monthIndex = MONTH_INDEX_MAP[mKey];
      }
    }
  }

  // Vibes / Tags
  const wantWarm = /warm|sonne|sonnig|heiß|heiss|badeurlaub|sommerurlaub|badewetter/.test(lower);
  const wantFamily = /familie|kinder|kind|rutsche|wasserrutsche|aquapark|baby/.test(lower);
  const wantAdultsOnly = /adults?\s*only|ohne\s*kinder|kinderfrei|paare|pärchen|romantisch|ruhe/.test(lower);
  const wantWellness = /wellness|spa|sauna|massage|entspannung|erholung/.test(lower);
  const wantBeach = /strand|sandstrand|meer|direkt\s*am\s*meer|strandlage|küste/.test(lower);
  const wantBudget = /günstig|guenstig|billig|schnäppchen|schnaeppchen|preiswert|sparen|last\s*minute/.test(lower);
  const wantLuxury = /luxus|exklusiv|premium|top-hotel|5\s*sterne/.test(lower);

  const tags: string[] = [];
  if (wantFamily) tags.push('Familie');
  if (wantAdultsOnly) tags.push('Adults Only');
  if (wantWellness) tags.push('Wellness');
  if (wantBeach) tags.push('Strandlage');

  // Destination matching
  const destinations: string[] = [];
  for (const [syn, targets] of Object.entries(DESTINATION_SYNONYMS)) {
    if (lower.includes(syn)) {
      targets.forEach((t) => {
        if (!destinations.includes(t)) destinations.push(t);
      });
    }
  }
  for (const c of countries) {
    if (lower.includes(c.name.toLowerCase()) && !destinations.includes(c.name.toLowerCase())) {
      destinations.push(c.name.toLowerCase());
    }
  }
  for (const r of regions) {
    if (lower.includes(r.name.toLowerCase()) && !destinations.includes(r.name.toLowerCase())) {
      destinations.push(r.name.toLowerCase());
    }
  }

  const stopWords = new Set([
    'ich', 'suche', 'wir', 'suchen', 'möchte', 'möchten', 'will', 'urlaub', 'reise', 'reisen',
    'mit', 'und', 'oder', 'für', 'fuer', 'von', 'ab', 'im', 'in', 'am', 'an', 'bei', 'unter',
    'bis', 'max', 'tage', 'tagen', 'woche', 'wochen', 'personen', 'erwachsene', 'euro', 'eur',
    'bitte', 'gerne', 'einen', 'eine', 'ein', 'der', 'die', 'das', 'nach', 'etwas', 'sehr',
  ]);
  const keywords = lower
    .replace(/[^a-zäöüß0-9\s-]/gi, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !stopWords.has(w) && !/^\d+$/.test(w));

  return {
    destinations,
    maxPrice,
    minStars,
    board,
    days,
    airport,
    tags,
    months,
    monthIndex,
    wantWarm,
    wantFamily,
    wantAdultsOnly,
    wantWellness,
    wantBeach,
    wantBudget,
    wantLuxury,
    keywords,
  };
}

function buildExplanation(prompt: string, intent: ParsedIntent, resultCount: number): string {
  const parts: string[] = [];
  if (intent.destinations.length > 0) {
    parts.push(`Ziel: ${intent.destinations.slice(0, 3).map((d) => d.charAt(0).toUpperCase() + d.slice(1)).join(', ')}`);
  }
  if (intent.board) parts.push(`Verpflegung: ${intent.board}`);
  if (intent.maxPrice) parts.push(`Budget bis ${intent.maxPrice} € p. P.`);
  if (intent.minStars > 0) parts.push(`mind. ${intent.minStars}★`);
  if (intent.days) parts.push(`ca. ${intent.days} Tage`);
  if (intent.airport) parts.push(`Abflug ab ${intent.airport}`);
  if (intent.tags.length > 0) parts.push(`Fokus: ${intent.tags.join(', ')}`);
  if (intent.wantWarm) parts.push('sonniges / warmes Klima');
  if (intent.months.length > 0) parts.push(`Reisezeit: ${intent.months.join(', ')}`);

  if (parts.length === 0) {
    return `Ich habe ${resultCount} passende Angebote zu deiner Anfrage „${prompt}“ aus dem verduften.de-Katalog herausgesucht.`;
  }
  return `Verstanden: ${parts.join(' · ')}. Hier sind die ${resultCount} passendsten Treffer für dich.`;
}

function scoreDeal(deal: Deal, intent: ParsedIntent) {
  const country = getCountryBySlug(deal.countrySlug);
  const region = getRegionOnlyBySlug(deal.regionSlug);
  const text = `${deal.title} ${deal.shortTitle} ${deal.subtitle} ${deal.category} ${deal.board} ${country?.name ?? ''} ${region?.name ?? ''} ${region?.bestMonths ?? ''} ${(region?.idealFor ?? []).join(' ')}`.toLowerCase();

  let score = (deal.hotScore || 50) * 0.25;
  const reasons: string[] = [];

  if (intent.destinations.length > 0) {
    const matched = intent.destinations.some((d) => text.includes(d));
    if (matched) {
      score += 45;
      reasons.push(`Passt zu ${country?.name ?? region?.name ?? 'Wunschziel'}`);
    } else {
      score -= 20;
    }
  }

  if (intent.maxPrice !== null) {
    if (deal.price <= intent.maxPrice) {
      score += 30;
      reasons.push(`${deal.price} € (im Budget)`);
    } else if (deal.price <= intent.maxPrice * 1.15) {
      score += 5;
    } else {
      score -= 40;
    }
  }

  if (intent.board) {
    if (deal.board.toLowerCase().includes(intent.board.toLowerCase())) {
      score += 28;
      reasons.push(deal.board);
    } else {
      score -= 15;
    }
  }

  if (intent.days) {
    const diff = Math.abs(deal.nights - intent.days);
    if (diff <= 2) {
      score += 18;
      reasons.push(`${deal.nights} Nächte`);
    } else if (diff <= 4) {
      score += 6;
    }
  }

  if (intent.wantFamily && (text.includes('familie') || text.includes('kinder') || text.includes('rutsche'))) {
    score += 25;
    reasons.push('Familienfreundlich');
  }
  if (intent.wantAdultsOnly && (text.includes('adults') || text.includes('paare'))) {
    score += 25;
    reasons.push('Adults Only / Paare');
  }
  if (intent.wantWellness && (text.includes('wellness') || text.includes('spa'))) {
    score += 22;
    reasons.push('Wellness & Spa');
  }
  if (intent.wantBeach && (text.includes('strand') || text.includes('meer'))) {
    score += 18;
    reasons.push('Strandnah');
  }
  if (intent.wantBudget && deal.discountPercent >= 25) {
    score += 20;
    reasons.push(`${deal.discountPercent} % Rabatt`);
  }
  if (intent.months.length > 0 && region?.bestMonths) {
    const bm = region.bestMonths.toLowerCase();
    if (intent.months.some((m) => bm.includes(m.toLowerCase()))) {
      score += 20;
      reasons.push(`Top-Reisezeit (${region.bestMonths})`);
    }
  }
  if (intent.wantWarm && country?.avgTemp) {
    const tempNum = parseInt(country.avgTemp, 10);
    if (!Number.isNaN(tempNum) && tempNum >= 23) {
      score += 14;
      reasons.push(`Warm (${country.avgTemp})`);
    }
  }

  for (const kw of intent.keywords) {
    if (text.includes(kw)) score += 10;
  }

  if (reasons.length === 0) {
    reasons.push(`${deal.discountPercent} % Sparvorteil · ${deal.board}`);
  }

  return {
    slug: deal.slug,
    score,
    reason: reasons.slice(0, 3).join(' · '),
  };
}

function scoreHotel(hotel: Hotel, intent: ParsedIntent) {
  const country = getCountryBySlug(hotel.countrySlug);
  const region = getRegionOnlyBySlug(hotel.regionSlug);
  const text = `${hotel.name} ${hotel.location} ${hotel.description} ${hotel.tags.join(' ')} ${hotel.highlights.join(' ')} ${hotel.boardTypes.join(' ')} ${country?.name ?? ''} ${region?.name ?? ''} ${region?.bestMonths ?? ''}`.toLowerCase();

  let score = hotel.recommendationRate * 0.25;
  const reasons: string[] = [];

  if (intent.destinations.length > 0) {
    if (intent.destinations.some((d) => text.includes(d))) {
      score += 45;
      reasons.push(`${region?.name ?? country?.name ?? hotel.location}`);
    } else {
      score -= 20;
    }
  }

  if (intent.maxPrice !== null) {
    if (hotel.priceFrom <= intent.maxPrice) {
      score += 30;
      reasons.push(`ab ${hotel.priceFrom} €`);
    } else if (hotel.priceFrom <= intent.maxPrice * 1.15) {
      score += 5;
    } else {
      score -= 40;
    }
  }

  if (intent.minStars > 0) {
    if (hotel.stars >= intent.minStars) {
      score += 22;
      reasons.push(`${hotel.stars}★`);
    } else {
      score -= 25;
    }
  }

  if (intent.board) {
    if (hotel.boardTypes.some((b) => b.toLowerCase().includes(intent.board.toLowerCase()))) {
      score += 25;
      reasons.push(intent.board);
    } else {
      score -= 12;
    }
  }

  if (intent.wantFamily && (text.includes('familie') || text.includes('kinder') || text.includes('rutsche') || text.includes('aquapark'))) {
    score += 28;
    reasons.push('Top für Familien');
  }
  if (intent.wantAdultsOnly && (text.includes('adults') || text.includes('paare'))) {
    score += 28;
    reasons.push('Adults Only');
  }
  if (intent.wantWellness && (text.includes('wellness') || text.includes('spa'))) {
    score += 24;
    reasons.push('Wellness & Spa');
  }
  if (intent.wantBeach && (hotel.beachDistance.toLowerCase().includes('direkt') || text.includes('strand'))) {
    score += 20;
    reasons.push(hotel.beachDistance || 'Strandlage');
  }
  if (intent.wantLuxury && hotel.stars >= 5) {
    score += 22;
    reasons.push('5★ Luxus');
  }
  if (intent.wantWarm) {
    const checkMonth = intent.monthIndex ?? new Date().getMonth();
    const monthAir = country?.climateTable?.[checkMonth]?.airTemp;
    if (typeof monthAir === 'number') {
      if (monthAir >= 22) {
        score += 28;
        reasons.push(`Warm im Reisemonat (Ø ${monthAir} °C)`);
      } else if (monthAir < 19) {
        score -= 45;
      }
    } else if (country?.avgTemp) {
      const tempNum = parseInt(country.avgTemp, 10);
      if (!Number.isNaN(tempNum) && tempNum >= 23) {
        score += 14;
        reasons.push(`Warm (Ø ${country.avgTemp})`);
      }
    }
  }

  for (const kw of intent.keywords) {
    if (text.includes(kw)) score += 10;
  }

  if (reasons.length === 0) {
    reasons.push(`${hotel.recommendationRate} % Weiterempfehlung`);
  }

  return {
    slug: hotel.slug,
    score,
    reason: reasons.slice(0, 3).join(' · '),
  };
}

export const POST: APIRoute = async ({ request, locals }) => {
  let prompt = '';
  try {
    const body = (await request.json()) as { prompt?: unknown };
    if (typeof body.prompt === 'string') {
      prompt = body.prompt.trim().slice(0, 500);
    }
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Ungültige Anfrage' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  if (!prompt) {
    return new Response(JSON.stringify({ ok: false, error: 'Bitte beschreibe deine Wunschreise.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  const intent = parseGermanTravelPrompt(prompt);

  // Optional LLM refinement if Cloudflare Workers AI binding is present
  const env = (locals as { runtime?: { env?: RuntimeEnv } })?.runtime?.env;
  let llmSummary = '';
  let usedLlm = false;

  if (env?.AI) {
    try {
      const aiRes = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
        messages: [
          {
            role: 'system',
            content:
              'Du bist der freundliche KI-Reiseberater von verduften.de. Antworte in genau 1-2 kurzen deutschen Sätzen und fasse zusammen, wonach der Kunde sucht (Ziel, Verpflegung, Budget, Reisezeit). Keine Erfindungen, keine Preise erfinden.',
          },
          { role: 'user', content: prompt },
        ],
        max_tokens: 120,
      });
      if (aiRes?.response && aiRes.response.trim().length > 10) {
        llmSummary = aiRes.response.trim();
        usedLlm = true;
      }
    } catch (err) {
      console.error('Workers AI fallback to semantic parser:', err);
    }
  }

  const rankedHotels = hotels
    .filter((h) => h.priceFrom > 0)
    .map((h) => scoreHotel(h, intent))
    .sort((a, b) => b.score - a.score)
    .slice(0, 18);

  const explanation =
    llmSummary || buildExplanation(prompt, intent, rankedHotels.length);

  return new Response(
    JSON.stringify({
      ok: true,
      usedLlm,
      explanation,
      extractedFilters: {
        q: intent.destinations[0] || '',
        maxPrice: intent.maxPrice || 2000,
        minStars: intent.minStars,
        board: intent.board,
        days: intent.days || 7,
        airport: intent.airport,
        month: intent.months[0] || '',
      },
      dealMatches: [],
      hotelMatches: rankedHotels,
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
