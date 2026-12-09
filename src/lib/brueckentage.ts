import type { BridgeOpportunity } from '@/data/holidays-2027';
import type { TravelDeal } from '@/types/deal';

function toIcsCompactDate(iso: string): string {
  return iso.replace(/-/g, '');
}

function addDaysIso(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function escapeIcsText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

/**
 * Generates an RFC 5545 .ics calendar file for a bridge-day period.
 * Uses all-day DTSTART/DTEND (exclusive end date) for the full free period.
 */
export function buildBridgeIcsContent(opportunity: BridgeOpportunity): string {
  const dtStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const dtStart = toIcsCompactDate(opportunity.startDate);
  const dtEnd = toIcsCompactDate(addDaysIso(opportunity.endDate, 1));
  const bridgeHint =
    opportunity.bridgeDateLabels.length > 0
      ? `Urlaubstag(e) einreichen: ${opportunity.bridgeDateLabels.join(', ')}. `
      : 'Kein Urlaubstag nötig. ';

  const summary = `${opportunity.title} (${opportunity.leverageLabel})`;
  const description = `${bridgeHint}${opportunity.dateRangeLabel} — Passende Reisedeals auf https://www.verduften.de/brueckentage`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//verduften.de//Brueckentage 2027//DE',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${opportunity.id}@verduften.de`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    `DTEND;VALUE=DATE:${dtEnd}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'URL:https://www.verduften.de/brueckentage',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadBridgeIcs(opportunity: BridgeOpportunity): void {
  const content = buildBridgeIcsContent(opportunity);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `brueckentag-${opportunity.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function buildBridgeWhatsAppUrl(
  opportunity: BridgeOpportunity,
  siteOrigin = 'https://www.verduften.de',
): string {
  const targetUrl = `${siteOrigin}/brueckentage#${opportunity.id}`;
  const text =
    opportunity.bridgeDateLabels.length === 0
      ? `Schau mal, an ${opportunity.title} (${opportunity.dateRangeLabel}) haben wir ${opportunity.totalFreeDays} Tage frei ohne Urlaubstag – hier sind passende Deals: ${targetUrl}`
      : opportunity.bridgeDateLabels.length === 1
        ? `Schau mal, wenn wir am ${opportunity.bridgeDateLabels[0]} frei nehmen, haben wir ${opportunity.totalFreeDays} Tage frei (${opportunity.dateRangeLabel}) – hier sind passende Deals: ${targetUrl}`
        : `Schau mal, wenn wir am ${opportunity.bridgeDateLabels.join(', ')} frei nehmen, haben wir ${opportunity.totalFreeDays} Tage frei (${opportunity.dateRangeLabel}) – hier sind passende Deals: ${targetUrl}`;

  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/**
 * Selects curated deals matching the bridge-day duration and categories.
 */
export function selectCuratedDealsForBridge(
  deals: TravelDeal[],
  opportunity: BridgeOpportunity,
  limit = 6,
): TravelDeal[] {
  const preferredCategories = new Set(opportunity.recommendedCategories);
  const targetNights = opportunity.nights;

  const scored = deals.map((deal) => {
    const categoryMatch = preferredCategories.has(deal.category) ? 0 : 1;
    const categoryRank = opportunity.recommendedCategories.indexOf(deal.category);
    const nightsDiff = Math.abs(deal.nights - targetNights);
    const shortBreakPenalty = targetNights <= 4 && deal.nights > 5 ? 10 : 0;

    return {
      deal,
      score:
        categoryMatch * 100 +
        (categoryRank >= 0 ? categoryRank * 5 : 20) +
        nightsDiff * 3 +
        shortBreakPenalty,
    };
  });

  scored.sort(
    (a, b) =>
      a.score - b.score ||
      a.deal.pricePerPerson - b.deal.pricePerPerson ||
      b.deal.recommendationRate - a.deal.recommendationRate,
  );

  return scored.slice(0, limit).map((item) => item.deal);
}
