'use client';

import { useMemo, useState } from 'react';
import type { BudgetFilter, TravelDeal } from '@/types/deal';
import { DealCard } from './DealCard';
import { FilterBar, type VibeFilter, type WannFilter } from './FilterBar';

interface DealFeedProps {
  deals: TravelDeal[];
}

export function DealFeed({ deals }: DealFeedProps) {
  const [vibe, setVibe] = useState<VibeFilter>('alle');
  const [wann, setWann] = useState<WannFilter>('egal');
  const [budget, setBudget] = useState<BudgetFilter>('alle');

  const filteredDeals = useMemo(() => {
    return deals.filter((deal) => {
      if (vibe !== 'alle' && deal.category !== vibe) return false;
      if (wann !== 'egal' && deal.timeframe !== wann) return false;
      if (budget === 'bis-250' && deal.pricePerPerson > 250) return false;
      if (budget === 'bis-500' && deal.pricePerPerson > 500) return false;
      return true;
    });
  }, [deals, vibe, wann, budget]);

  const resetFilters = () => {
    setVibe('alle');
    setWann('egal');
    setBudget('alle');
  };

  return (
    <div className="space-y-8">
      <FilterBar
        vibe={vibe}
        wann={wann}
        budget={budget}
        onVibeChange={setVibe}
        onWannChange={setWann}
        onBudgetChange={setBudget}
      />

      <div className="flex items-center justify-between text-sm text-ocean-900/65">
        <span>
          <strong className="font-bold text-ocean-900">{filteredDeals.length}</strong>{' '}
          {filteredDeals.length === 1 ? 'Deal gefunden' : 'Deals gefunden'}
        </span>
        {(vibe !== 'alle' || wann !== 'egal' || budget !== 'alle') && (
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer font-semibold text-terracotta-500 hover:underline"
          >
            Filter zurücksetzen
          </button>
        )}
      </div>

      {filteredDeals.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDeals.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-sand-200 bg-white px-6 py-14 text-center">
          <p className="text-lg font-bold text-ocean-900">
            Für diese Kombination gibt es gerade keinen Deal.
          </p>
          <p className="mt-1.5 text-sm text-ocean-900/65">
            Lockere einen Filter oder setze alle Filter mit einem Klick zurück.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 cursor-pointer rounded-full bg-terracotta-500 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-terracotta-600"
          >
            Alle Deals anzeigen
          </button>
        </div>
      )}
    </div>
  );
}
