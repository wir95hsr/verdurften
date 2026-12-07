import type { TravelDeal } from '@/types/deal';

export interface SpecialsUrlParams {
  adults?: number;
  from?: string;
  to?: string;
  departures?: string;
}

const SPECIALS_FALLBACK_BASE = 'https://b2b.specials.de/index/jump/119/2780/993296/';

/**
 * Erzeugt aus `specialsDeepLink` oder `specialsOfferId` einen sauberen Deep-Link
 * direkt auf das konkrete Angebot bzw. den Terminkalender bei specials.de.
 */
export function buildSpecialsUrl(
  deal: Pick<TravelDeal, 'id' | 'specialsOfferId' | 'specialsDeepLink' | 'nights'>,
  params: SpecialsUrlParams = {},
): string {
  const baseTarget =
    deal.specialsDeepLink && deal.specialsDeepLink.startsWith('http')
      ? deal.specialsDeepLink
      : `${SPECIALS_FALLBACK_BASE}?giataId=${encodeURIComponent(deal.specialsOfferId)}`;

  const url = new URL(baseTarget);

  if (deal.specialsOfferId && !url.searchParams.has('giataId')) {
    url.searchParams.set('giataId', deal.specialsOfferId);
  }
  if (!url.searchParams.has('duration') && deal.nights > 0) {
    url.searchParams.set('duration', `${deal.nights}-${deal.nights}`);
  }

  url.searchParams.set('adults', String(params.adults ?? 2));
  if (params.from) url.searchParams.set('from', params.from);
  if (params.to) url.searchParams.set('to', params.to);
  if (params.departures) url.searchParams.set('departures', params.departures);

  url.searchParams.set('utm_source', 'verduften.de');
  url.searchParams.set('utm_medium', 'deal_feed');
  url.searchParams.set('utm_campaign', deal.id);

  return url.toString();
}

export function formatEuro(amount: number): string {
  return `${new Intl.NumberFormat('de-DE').format(Math.round(amount))} €`;
}

export function buildWhatsAppShareUrl(deals: TravelDeal[], siteOrigin = 'https://www.verduften.de'): string {
  if (deals.length === 1) {
    const deal = deals[0];
    const link = `${siteOrigin}/deal/${deal.slug}`;
    const text = `Schau dir diesen Reisedeal auf verduften.de an:\n${deal.title} (${deal.destination}, ${deal.country})\n${deal.nights} Nächte · ${deal.boardType} · ab ${formatEuro(deal.pricePerPerson)} p. P. (-${deal.discountPercent} %)\n${link}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  const lines = deals.map(
    (d, i) =>
      `${i + 1}. ${d.title} (${d.destination}) – ${d.nights} Nächte, ab ${formatEuro(d.pricePerPerson)} p. P.\n${siteOrigin}/deal/${d.slug}`,
  );
  const text = `Meine gemerkten Reisedeals auf verduften.de:\n\n${lines.join('\n\n')}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
