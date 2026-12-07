'use client';

import type { BudgetFilter, DealCategory, DealTimeframe } from '@/types/deal';

export type VibeFilter = 'alle' | DealCategory;
export type WannFilter = 'egal' | DealTimeframe;

interface FilterBarProps {
  vibe: VibeFilter;
  wann: WannFilter;
  budget: BudgetFilter;
  onVibeChange: (value: VibeFilter) => void;
  onWannChange: (value: WannFilter) => void;
  onBudgetChange: (value: BudgetFilter) => void;
}

const VIBE_OPTIONS: { value: VibeFilter; label: string }[] = [
  { value: 'alle', label: 'Alle' },
  { value: 'strand', label: 'Sonne & Strand' },
  { value: 'wellness', label: 'Wellness' },
  { value: 'staedtetrip', label: 'Städtetrip' },
  { value: 'berge', label: 'Berge' },
];

const WANN_OPTIONS: { value: WannFilter; label: string }[] = [
  { value: 'egal', label: 'Egal' },
  { value: 'wochenende', label: 'Dieses Wochenende' },
  { value: 'naechster-monat', label: 'Nächsten Monat' },
  { value: 'ferien', label: 'Ferien' },
];

const BUDGET_OPTIONS: { value: BudgetFilter; label: string }[] = [
  { value: 'alle', label: 'Alle Preise' },
  { value: 'bis-250', label: 'Bis 250 €' },
  { value: 'bis-500', label: 'Bis 500 €' },
  { value: 'luxus', label: 'Luxus egal' },
];

function FilterRow<T extends string>({
  label,
  options,
  activeValue,
  onSelect,
}: {
  label: string;
  options: { value: T; label: string }[];
  activeValue: T;
  onSelect: (value: T) => void;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
      <span className="w-16 shrink-0 text-xs font-bold tracking-wider text-ocean-900/55 uppercase">
        {label}
      </span>
      <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0">
        {options.map((opt) => {
          const active = opt.value === activeValue;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onSelect(opt.value)}
              aria-pressed={active}
              className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition ${
                active
                  ? 'bg-ocean-900 text-white shadow-xs'
                  : 'border border-sand-200 bg-white text-ocean-900/80 hover:border-ocean-900/30 hover:bg-sand-100'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function FilterBar({
  vibe,
  wann,
  budget,
  onVibeChange,
  onWannChange,
  onBudgetChange,
}: FilterBarProps) {
  return (
    <section
      aria-label="Reisedeals direkt filtern"
      className="rounded-3xl border border-sand-200 bg-white/85 p-4 shadow-xs sm:p-6"
    >
      <div className="space-y-3.5">
        <FilterRow label="Vibe" options={VIBE_OPTIONS} activeValue={vibe} onSelect={onVibeChange} />
        <FilterRow label="Wann" options={WANN_OPTIONS} activeValue={wann} onSelect={onWannChange} />
        <FilterRow label="Budget" options={BUDGET_OPTIONS} activeValue={budget} onSelect={onBudgetChange} />
      </div>
    </section>
  );
}
