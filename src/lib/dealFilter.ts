import type { Deal, Hotel } from './travel';

export const MIN_BARGAIN_RECOMMENDATION = 85;
export const MIN_BARGAIN_RATING = 8.0;
export const MIN_BARGAIN_STARS = 3;

export const MIN_QUALITY_RATING = 6.0;
export const MIN_QUALITY_RECOMMENDATION = 60;

export function isQualityHotel(hotel: Hotel): boolean {
  return (
    hotel.priceFrom > 0 &&
    hotel.rating >= MIN_QUALITY_RATING &&
    hotel.recommendationRate >= MIN_QUALITY_RECOMMENDATION
  );
}

export function isTopBargainHotel(hotel: Hotel): boolean {
  return (
    hotel.priceFrom > 0 &&
    hotel.stars >= MIN_BARGAIN_STARS &&
    hotel.recommendationRate >= MIN_BARGAIN_RECOMMENDATION &&
    hotel.rating >= MIN_BARGAIN_RATING
  );
}

export function computeHotelBargainScore(hotel: Hotel, regionAvgPrice?: number): number {
  const discount = hotel.discountPercent ?? 0;
  const priceAdvantage =
    regionAvgPrice && regionAvgPrice > 0
      ? Math.max(0, Math.round(((regionAvgPrice - hotel.priceFrom) / regionAvgPrice) * 100))
      : 0;
  const qualityBonus = Math.max(0, hotel.recommendationRate - 80) * 1.5;
  return Math.round(discount * 2 + priceAdvantage * 1.5 + qualityBonus);
}

export function filterAndSortTopBargainHotels(list: Hotel[]): Hotel[] {
  const regionTotals = new Map<string, { sum: number; count: number }>();
  for (const h of list) {
    if (h.priceFrom <= 0) continue;
    const prev = regionTotals.get(h.regionSlug) ?? { sum: 0, count: 0 };
    prev.sum += h.priceFrom;
    prev.count += 1;
    regionTotals.set(h.regionSlug, prev);
  }

  const qualified = list.filter(isTopBargainHotel);
  const pool = qualified.length > 0 ? qualified : list.filter((h) => h.priceFrom > 0);

  return [...pool].sort((a, b) => {
    const avgA = regionTotals.get(a.regionSlug);
    const avgB = regionTotals.get(b.regionSlug);
    const scoreA = computeHotelBargainScore(a, avgA ? avgA.sum / avgA.count : undefined);
    const scoreB = computeHotelBargainScore(b, avgB ? avgB.sum / avgB.count : undefined);
    if (scoreB !== scoreA) return scoreB - scoreA;
    return a.priceFrom - b.priceFrom;
  });
}

export function filterAndSortTopDeals(list: Deal[]): Deal[] {
  const valid = list.filter((d) => d.price > 0);
  return [...valid].sort((a, b) => {
    const scoreA = (a.discountPercent || 0) * 2 + (a.hotScore || 0);
    const scoreB = (b.discountPercent || 0) * 2 + (b.hotScore || 0);
    if (scoreB !== scoreA) return scoreB - scoreA;
    return a.price - b.price;
  });
}
