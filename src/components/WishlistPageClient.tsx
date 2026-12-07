'use client';

import Link from 'next/link';
import { ArrowLeft, Heart, MessageCircle, Trash2 } from 'lucide-react';
import { buildWhatsAppShareUrl } from '@/lib/specials';
import type { TravelDeal } from '@/types/deal';
import { DealCard } from './DealCard';
import { useWishlist } from './WishlistProvider';

interface WishlistPageClientProps {
  allDeals: TravelDeal[];
}

export function WishlistPageClient({ allDeals }: WishlistPageClientProps) {
  const { savedIds, clear, hydrated } = useWishlist();
  const savedDeals = hydrated ? allDeals.filter((d) => savedIds.includes(d.id)) : [];
  const whatsappHref = savedDeals.length > 0 ? buildWhatsAppShareUrl(savedDeals) : '#';

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-sand-200 bg-white px-4 py-2 text-sm font-semibold text-ocean-900 transition hover:bg-sand-100"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Zurück zu allen Deals</span>
        </Link>
      </div>

      <div className="flex flex-col justify-between gap-4 border-b border-sand-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold tracking-widest text-terracotta-500 uppercase">
            Ohne Anmeldung gespeichert
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-ocean-900">
            Deine Merkliste ({savedDeals.length})
          </h1>
        </div>

        {savedDeals.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-sage-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Alle gemerkten Deals per WhatsApp teilen</span>
            </a>

            <button
              type="button"
              onClick={clear}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sand-200 bg-white px-4 py-2.5 text-sm font-semibold text-ocean-900/70 transition hover:bg-sand-100 hover:text-ocean-900"
            >
              <Trash2 className="h-4 w-4" />
              <span>Leeren</span>
            </button>
          </div>
        )}
      </div>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-ocean-900/60">Merkliste wird geladen…</div>
      ) : savedDeals.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedDeals.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-sand-200 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sand-100 text-terracotta-500">
            <Heart className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-ocean-900">Noch keine Deals gemerkt</h2>
          <p className="mt-1.5 text-sm text-ocean-900/65">
            Tippe auf das Herz-Icon bei einem Deal, um ihn hier ohne Account zu sammeln.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-full bg-terracotta-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-terracotta-600"
          >
            Deals entdecken
          </Link>
        </div>
      )}
    </div>
  );
}
