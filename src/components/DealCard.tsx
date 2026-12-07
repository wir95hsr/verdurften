'use client';

import Link from 'next/link';
import { Check, Heart, Moon, Utensils } from 'lucide-react';
import { formatEuro } from '@/lib/specials';
import type { TravelDeal } from '@/types/deal';
import { useWishlist } from './WishlistProvider';

interface DealCardProps {
  deal: TravelDeal;
}

export function DealCard({ deal }: DealCardProps) {
  const { isSaved, toggle, hydrated } = useWishlist();
  const saved = hydrated && isSaved(deal.id);

  const topLeftBadge =
    deal.discountPercent > 0
      ? `-${deal.discountPercent} %`
      : deal.recommendationRate > 0
        ? `${deal.recommendationRate} % Empf.`
        : `${deal.stars}★ Hotel`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-sand-200 bg-white transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-ocean-900/5">
      <div className="relative aspect-[16/10] overflow-hidden bg-sand-100">
        <Link href={`/deal/${deal.slug}`} className="block h-full w-full">
          <img
            src={deal.heroImage}
            alt={`${deal.title} in ${deal.destination}`}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.dataset.fallbackApplied) return;
              img.dataset.fallbackApplied = '1';
              img.src = deal.galleryImages[0] || '/images/mallorca.jpg';
            }}
          />
        </Link>

        <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full bg-ocean-900/85 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
          {topLeftBadge}
        </span>

        <button
          type="button"
          onClick={() => toggle(deal.id)}
          aria-label={saved ? `${deal.title} von der Merkliste entfernen` : `${deal.title} auf die Merkliste setzen`}
          aria-pressed={saved}
          className="absolute right-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-ocean-900 shadow-xs backdrop-blur-xs transition hover:scale-105 hover:bg-white"
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-terracotta-500 text-terracotta-500' : 'text-ocean-900/80'}`} />
        </button>
      </div>

      <Link href={`/deal/${deal.slug}`} className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold tracking-wide text-ocean-900/55 uppercase">
          {deal.destination} · {deal.country} · {deal.stars}★
        </p>

        <h2 className="mt-1.5 line-clamp-2 text-lg font-bold leading-snug text-ocean-900 transition group-hover:text-terracotta-500">
          {deal.title}
        </h2>

        <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-ocean-900/75">
          <li className="inline-flex items-center gap-1.5">
            <Moon className="h-3.5 w-3.5 text-sage-600" />
            <span>{deal.nights} Nächte</span>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Utensils className="h-3.5 w-3.5 text-sage-600" />
            <span>{deal.boardType}</span>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-sage-600" />
            <span>{deal.thirdFact}</span>
          </li>
        </ul>

        <div className="mt-auto flex items-baseline justify-between gap-2 border-t border-sand-100 pt-4">
          <span className="text-xs text-ocean-900/50">{deal.travelDatesLabel}</span>
          <div className="flex items-baseline gap-2">
            {deal.originalPrice > deal.pricePerPerson && (
              <span className="text-xs text-ocean-900/45 line-through">{formatEuro(deal.originalPrice)}</span>
            )}
            <span className="text-xl font-extrabold tracking-tight text-ocean-900 tabular-nums">
              ab {formatEuro(deal.pricePerPerson)}{' '}
              <span className="text-xs font-semibold text-ocean-900/60">p. P.</span>
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
