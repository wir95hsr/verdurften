'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Heart,
  Info,
  MessageCircle,
  Moon,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { buildSpecialsUrl, buildWhatsAppShareUrl, formatEuro } from '@/lib/specials';
import type { TravelDeal } from '@/types/deal';
import { useWishlist } from './WishlistProvider';

interface DealDetailClientProps {
  deal: TravelDeal;
}

export function DealDetailClient({ deal }: DealDetailClientProps) {
  const [adults, setAdults] = useState(2);
  const { isSaved, toggle, hydrated } = useWishlist();
  const saved = hydrated && isSaved(deal.id);

  const specialsHref = buildSpecialsUrl(deal, { adults });
  const whatsappHref = buildWhatsAppShareUrl([deal]);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-28 sm:px-6 lg:pb-16">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-sand-200 bg-white px-4 py-2 text-sm font-semibold text-ocean-900 transition hover:bg-sand-100"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Alle Deals</span>
        </Link>

        <button
          type="button"
          onClick={() => toggle(deal.id)}
          aria-pressed={saved}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-sand-200 bg-white px-4 py-2 text-sm font-semibold text-ocean-900 transition hover:bg-sand-100"
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-terracotta-500 text-terracotta-500' : 'text-ocean-900/70'}`} />
          <span>{saved ? 'Gemerkt' : 'Merken'}</span>
        </button>
      </div>

      {/* Bildergalerie: 1 Hauptbild + 2 Nebenbilder */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-sand-100 sm:col-span-8 sm:aspect-[16/10]">
          <img
            src={deal.heroImage}
            alt={deal.title}
            className="h-full w-full object-cover"
          />
          {deal.discountPercent > 0 ? (
            <span className="absolute left-4 top-4 rounded-full bg-ocean-900/85 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-xs">
              -{deal.discountPercent} % Ersparnis
            </span>
          ) : (
            <span className="absolute left-4 top-4 rounded-full bg-ocean-900/85 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-xs">
              {deal.stars}★ · {deal.recommendationRate > 0 ? `${deal.recommendationRate} % Weiterempfehlung` : 'specials.de Live'}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:col-span-4 sm:grid-cols-1">
          <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-sand-100 sm:aspect-auto sm:h-full">
            <img
              src={deal.galleryImages[0]}
              alt={`${deal.destination} Impression`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-sand-100 sm:aspect-auto sm:h-full">
            <img
              src={deal.galleryImages[1]}
              alt={`${deal.title} Ausstattung`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Inhalt + Sticky Conversion-Box */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <div>
            <p className="text-xs font-bold tracking-widest text-terracotta-500 uppercase">
              {deal.destination} · {deal.country}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ocean-900 sm:text-4xl">
              {deal.title}
            </h1>

            <ul className="mt-4 flex flex-wrap gap-3 text-sm font-semibold text-ocean-900/80">
              <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 ring-1 ring-sand-200">
                <Moon className="h-4 w-4 text-sage-600" />
                <span>{deal.nights} Nächte</span>
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 ring-1 ring-sand-200">
                <Utensils className="h-4 w-4 text-sage-600" />
                <span>{deal.boardType}</span>
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 ring-1 ring-sand-200">
                <Sparkles className="h-4 w-4 text-sage-600" />
                <span>{deal.thirdFact}</span>
              </li>
            </ul>
          </div>

          {/* 3 Bulletpoints: Warum sich das lohnt */}
          <section className="rounded-3xl border border-sand-200 bg-white p-6 sm:p-7">
            <h2 className="text-lg font-bold text-ocean-900">Warum sich das lohnt</h2>
            <ul className="mt-4 space-y-3.5">
              {deal.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ocean-900/85 sm:text-base">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-50 text-sage-600">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 1 Box: Gut zu wissen */}
          <section className="rounded-3xl border border-sand-200 bg-sand-100/80 p-6 sm:p-7">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-ocean-900/75" />
              <div>
                <h2 className="text-base font-bold text-ocean-900">Gut zu wissen</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ocean-900/75">
                  {deal.goodToKnow}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Desktop Sticky Conversion-Box */}
        <aside className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-24 rounded-3xl border border-sand-200 bg-white p-7 shadow-xl shadow-ocean-900/5">
            <div className="flex items-baseline justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-ocean-900/55 uppercase">
                  Deal-Preis p. P.
                </span>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="text-4xl font-extrabold tracking-tight text-ocean-900 tabular-nums">
                    ab {formatEuro(deal.pricePerPerson)}
                  </span>
                  {deal.originalPrice > deal.pricePerPerson && (
                    <span className="text-sm text-ocean-900/45 line-through">
                      {formatEuro(deal.originalPrice)}
                    </span>
                  )}
                </div>
              </div>
              {deal.discountPercent > 0 ? (
                <span className="rounded-full bg-sage-50 px-3 py-1 text-xs font-bold text-sage-600">
                  -{deal.discountPercent} %
                </span>
              ) : (
                <span className="rounded-full bg-sage-50 px-3 py-1 text-xs font-bold text-sage-600">
                  inkl. Flug
                </span>
              )}
            </div>

            <div className="mt-6 border-t border-sand-100 pt-5">
              <span className="block text-xs font-bold tracking-wider text-ocean-900/55 uppercase">
                Reisende
              </span>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setAdults(count)}
                    className={`cursor-pointer rounded-xl py-2 text-sm font-semibold transition ${
                      adults === count
                        ? 'bg-ocean-900 text-white'
                        : 'border border-sand-200 bg-sand-50 text-ocean-900/80 hover:bg-sand-100'
                    }`}
                  >
                    {count} {count === 1 ? 'Pers.' : 'Pers.'}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={specialsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-terracotta-500 px-5 py-4 text-center text-sm font-bold text-white shadow-lg shadow-terracotta-500/20 transition hover:bg-terracotta-600"
            >
              <span>Termine &amp; Verfügbarkeit bei specials.de prüfen</span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-sand-200 bg-sand-50 px-5 py-3 text-sm font-semibold text-ocean-900 transition hover:bg-sand-100"
            >
              <MessageCircle className="h-4 w-4 text-sage-600" />
              <span>Per WhatsApp teilen</span>
            </a>
          </div>
        </aside>
      </div>

      {/* Mobile Sticky Bottom-Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sand-200 bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-ocean-900 tabular-nums">
                ab {formatEuro(deal.pricePerPerson)}
              </span>
              <span className="text-xs font-semibold text-sage-600">
                {deal.discountPercent > 0 ? `-${deal.discountPercent} %` : `${deal.stars}★`}
              </span>
            </div>
            <p className="truncate text-[11px] text-ocean-900/60">p. P. · {deal.nights} Nächte</p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Per WhatsApp teilen"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sand-200 bg-sand-50 text-sage-600"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <a
              href={specialsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-terracotta-500 px-4 text-xs font-bold text-white shadow-md"
            >
              <span>Bei specials.de prüfen</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
