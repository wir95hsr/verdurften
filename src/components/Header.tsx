'use client';

import Link from 'next/link';
import { Heart, PlaneTakeoff } from 'lucide-react';
import { useWishlist } from './WishlistProvider';

export function Header() {
  const { savedIds, hydrated } = useWishlist();
  const count = hydrated ? savedIds.length : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-sand-200/80 bg-sand-50/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 focus:outline-none"
          aria-label="verduften.de Startseite"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ocean-900 text-white shadow-xs transition group-hover:bg-terracotta-500">
            <PlaneTakeoff className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-ocean-900">
            verduften<span className="text-terracotta-500">.de</span>
          </span>
        </Link>

        <Link
          href="/merkliste"
          className="inline-flex items-center gap-2 rounded-full border border-sand-200 bg-white px-4 py-2 text-sm font-semibold text-ocean-900 shadow-2xs transition hover:border-terracotta-500/40 hover:bg-sand-100"
          aria-label={`Merkliste (${count} gespeicherte Deals)`}
        >
          <Heart
            className={`h-4 w-4 transition ${count > 0 ? 'fill-terracotta-500 text-terracotta-500' : 'text-ocean-900/70'}`}
          />
          <span>Merkliste</span>
          <span
            className={`inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-bold tabular-nums ${
              count > 0 ? 'bg-terracotta-500 text-white' : 'bg-sand-100 text-ocean-900/70'
            }`}
          >
            {count}
          </span>
        </Link>
      </div>
    </header>
  );
}
