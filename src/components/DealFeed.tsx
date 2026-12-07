'use client';

import { useEffect, useRef, useState } from 'react';
import type { BudgetFilter, TravelDeal } from '@/types/deal';
import { DealCard } from './DealCard';
import { FilterBar, type VibeFilter, type WannFilter } from './FilterBar';

interface DealFeedProps {
  deals: TravelDeal[];
}

export function DealFeed({ deals: initialDeals }: DealFeedProps) {
  const [vibe, setVibe] = useState<VibeFilter>('alle');
  const [wann, setWann] = useState<WannFilter>('egal');
  const [budget, setBudget] = useState<BudgetFilter>('alle');
  const [deals, setDeals] = useState<TravelDeal[]>(initialDeals);
  const [loading, setLoading] = useState(false);
  const [sourceLabel, setSourceLabel] = useState<'live-api' | 'synced-cache'>('synced-cache');
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const controller = new AbortController();
    setLoading(true);

    const qs = new URLSearchParams({ vibe, wann, budget });
    fetch(`/api/search?${qs.toString()}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: { deals?: TravelDeal[]; source?: 'live-api' | 'synced-cache' } | null) => {
        if (payload && Array.isArray(payload.deals)) {
          setDeals(payload.deals);
          if (payload.source) setSourceLabel(payload.source);
        }
      })
      .catch(() => {
        // Ignore aborted requests
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [vibe, wann, budget]);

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

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-ocean-900/65">
        <div className="flex items-center gap-2.5">
          <span>
            <strong className="font-bold text-ocean-900">{deals.length}</strong>{' '}
            {deals.length === 1 ? 'Live-Ergebnis' : 'Live-Ergebnisse'}
          </span>
          <span className="rounded-full bg-sage-50 px-2.5 py-0.5 text-xs font-semibold text-sage-600">
            {loading
              ? 'Suche bei specials.de…'
              : sourceLabel === 'live-api'
                ? 'Live von api.specials.de'
                : 'specials.de Live-Daten'}
          </span>
        </div>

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

      {deals.length > 0 ? (
        <div
          className={`grid grid-cols-1 gap-6 transition-opacity duration-200 sm:grid-cols-2 lg:grid-cols-3 ${
            loading ? 'opacity-60' : 'opacity-100'
          }`}
        >
          {deals.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-sand-200 bg-white px-6 py-14 text-center">
          <p className="text-lg font-bold text-ocean-900">
            Für diese Kombination wurden gerade keine Angebote gefunden.
          </p>
          <p className="mt-1.5 text-sm text-ocean-900/65">
            Lockere einen Filter oder setze alle Filter mit einem Klick zurück.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 cursor-pointer rounded-full bg-terracotta-500 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-terracotta-600"
          >
            Alle Ergebnisse anzeigen
          </button>
        </div>
      )}
    </div>
  );
}
