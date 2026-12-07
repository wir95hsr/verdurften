export type DealCategory = 'strand' | 'wellness' | 'staedtetrip' | 'berge';

export type DealTimeframe = 'wochenende' | 'naechster-monat' | 'ferien' | 'flexibel';

export type BudgetFilter = 'alle' | 'bis-250' | 'bis-500' | 'luxus';

export interface TravelDeal {
  id: string;
  slug: string;
  title: string;
  destination: string;
  country: string;
  category: DealCategory;
  timeframe: DealTimeframe;
  nights: number;
  boardType: string;
  pricePerPerson: number;
  originalPrice: number;
  discountPercent: number;
  stars: number;
  recommendationRate: number;
  travelDatesLabel: string;
  touroperatorCode: string;
  heroImage: string;
  galleryImages: [string, string];
  highlights: [string, string, string];
  goodToKnow: string;
  specialsOfferId: string;
  specialsDeepLink: string;
  thirdFact: string;
}
