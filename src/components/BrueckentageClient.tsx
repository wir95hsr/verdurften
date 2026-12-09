'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CalendarPlus,
  Check,
  Copy,
  MessageCircle,
  Sparkles,
  Utensils,
} from 'lucide-react';
import {
  BUNDESLAENDER,
  getBridgeOpportunitiesForState,
  type BridgeOpportunity,
  type BundeslandCode,
} from '@/data/holidays-2027';
import {
  buildBridgeWhatsAppUrl,
  downloadBridgeIcs,
  selectCuratedDealsForBridge,
} from '@/lib/brueckentage';
import { buildSpecialsUrl, formatEuro } from '@/lib/specials';
import type { TravelDeal } from '@/types/deal';

interface BrueckentageClientProps {
  deals: TravelDeal[];
  initialState?: BundeslandCode;
}

const SHARE_URL = 'https://verduften.de/brueckentage';

export function BrueckentageClient({
  deals,
  initialState = 'all',
}: BrueckentageClientProps) {
  const [selectedState, setSelectedState] = useState<BundeslandCode>(initialState);
  const opportunities = useMemo(
    () => getBridgeOpportunitiesForState(selectedState),
    [selectedState],
  );

  const [selectedOpportunityId, setSelectedOpportunityId] = useState<string>(
    () =>
      opportunities.find((o) => o.id === 'christi-himmelfahrt-2027')?.id ??
      opportunities[0]?.id ??
      '',
  );
  const [copiedLink, setCopiedLink] = useState(false);
  const dealsSectionRef = useRef<HTMLElement | null>(null);

  const activeOpportunity: BridgeOpportunity | undefined = useMemo(
    () =>
      opportunities.find((o) => o.id === selectedOpportunityId) ??
      opportunities[0],
    [opportunities, selectedOpportunityId],
  );

  const curatedDeals = useMemo(() => {
    if (!activeOpportunity) return [];
    return selectCuratedDealsForBridge(deals, activeOpportunity, 6);
  }, [deals, activeOpportunity]);

  const activeStateInfo =
    BUNDESLAENDER.find((b) => b.code === selectedState) ?? BUNDESLAENDER[0];

  function handleSelectState(code: BundeslandCode) {
    setSelectedState(code);
    const nextList = getBridgeOpportunitiesForState(code);
    if (!nextList.some((o) => o.id === selectedOpportunityId)) {
      setSelectedOpportunityId(nextList[0]?.id ?? '');
    }
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (code === 'all') {
        url.searchParams.delete('bundesland');
      } else {
        url.searchParams.set('bundesland', code);
      }
      window.history.replaceState({}, '', url.toString());
    }
  }

  function handleShowDeals(opportunityId: string) {
    setSelectedOpportunityId(opportunityId);
    dealsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function handleCopyShareLink() {
    try {
      await navigator.clipboard.writeText(SHARE_URL);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  }

  return (
    <div className="space-y-12">
      {/* Zero-Friction Bundesland Selector */}
      <section aria-label="Bundesland auswählen" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-wider text-ocean-900/60 uppercase">
            1. Bundesland wählen ({activeStateInfo.name})
          </span>
          <div className="flex flex-wrap items-center gap-3 text-xs text-ocean-900/65">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-sage-600" /> Feiertag
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-terracotta-500" /> Brückentag
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-sand-200" /> Wochenende
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {BUNDESLAENDER.map((bl) => {
            const active = selectedState === bl.code;
            return (
              <button
                key={bl.code}
                type="button"
                onClick={() => handleSelectState(bl.code)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-ocean-900 text-white shadow-xs'
                    : 'border border-sand-200 bg-white text-ocean-900/80 hover:border-ocean-900/30 hover:text-ocean-900'
                }`}
              >
                {bl.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Bridge-Day Cards */}
      <section aria-label="Optimale Brückentage 2027" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {opportunities.map((opp) => {
          const isSelected = activeOpportunity?.id === opp.id;
          return (
            <article
              key={opp.id}
              id={opp.id}
              className={`flex flex-col justify-between rounded-3xl border bg-white p-6 transition ${
                isSelected
                  ? 'border-ocean-900/30 shadow-lg shadow-ocean-900/5'
                  : 'border-sand-200 hover:border-ocean-900/20'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-terracotta-500 uppercase">
                      {opp.dateRangeLabel}
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold tracking-tight text-ocean-900">
                      {opp.title}: {opp.dateRangeLabel}
                    </h2>
                  </div>
                  <span className="inline-flex shrink-0 items-center rounded-full bg-sage-50 px-3 py-1 text-xs font-bold text-sage-600">
                    {opp.leverageLabel}
                  </span>
                </div>

                <p className="mt-2 text-sm text-ocean-900/70">{opp.subtitle}</p>

                {/* Mini Calendar Visualization */}
                <div className="mt-5 overflow-x-auto pb-1 no-scrollbar">
                  <div className="inline-flex gap-1.5">
                    {opp.days.map((day) => {
                      const pillStyle =
                        day.type === 'holiday'
                          ? 'bg-sage-600 text-white'
                          : day.type === 'bridge'
                            ? 'bg-terracotta-500 text-white'
                            : 'bg-sand-100 text-ocean-900/75';
                      return (
                        <div
                          key={day.date}
                          title={day.label ? `${day.weekdayShort}, ${day.dayNumber}. ${day.monthShort}: ${day.label}` : undefined}
                          className={`flex min-w-[44px] flex-col items-center rounded-xl px-2 py-2 text-center ${pillStyle}`}
                        >
                          <span className="text-[10px] font-semibold uppercase opacity-85">
                            {day.weekdayShort}
                          </span>
                          <span className="mt-0.5 text-sm font-extrabold tabular-nums">
                            {day.dayNumber}
                          </span>
                          <span className="text-[10px] opacity-80">{day.monthShort}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 1-Click Actions */}
              <div className="mt-6 flex flex-col gap-2.5 border-t border-sand-100 pt-4">
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleShowDeals(opp.id)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-terracotta-500 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-terracotta-600 sm:text-sm"
                  >
                    <Sparkles className="h-4 w-4 shrink-0" />
                    <span>Passende Deals für diesen Zeitraum ansehen</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => downloadBridgeIcs(opp)}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-sand-200 bg-sand-50 px-4 py-2.5 text-xs font-semibold text-ocean-900 transition hover:border-ocean-900/30 hover:bg-white sm:text-sm"
                  >
                    <CalendarPlus className="h-4 w-4 shrink-0 text-sage-600" />
                    <span>In Kalender speichern (.ics)</span>
                  </button>
                </div>

                <a
                  href={buildBridgeWhatsAppUrl(opp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-sand-200 bg-white px-4 py-2 text-xs font-semibold text-ocean-900/80 transition hover:border-sage-600/40 hover:text-sage-600"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-sage-600" />
                  <span>Per WhatsApp an Partner/Freunde schicken</span>
                </a>
              </div>
            </article>
          );
        })}
      </section>

      {/* Curated Deals for Selected Bridge Period */}
      {activeOpportunity && (
        <section
          ref={dealsSectionRef}
          id="brueckentage-deals"
          aria-label="Passende Reisedeals zum Brückentag"
          className="scroll-mt-24 rounded-3xl border border-sand-200 bg-white p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-sand-100 pb-5">
            <div>
              <p className="text-xs font-bold tracking-widest text-terracotta-500 uppercase">
                Passende Kurzurlaube &amp; Auszeiten
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ocean-900">
                Deals für {activeOpportunity.title} ({activeOpportunity.dateRangeLabel})
              </h2>
              <p className="mt-1 text-sm text-ocean-900/65">
                {activeOpportunity.leverageLabel} · Empfohlene Reisedauer: ca.{' '}
                {activeOpportunity.nights} Nächte · Termine vorausgefüllt für{' '}
                {activeOpportunity.specialsFromDate} – {activeOpportunity.specialsToDate}
              </p>
            </div>
            <Link
              href="/"
              className="text-xs font-semibold text-ocean-900/70 underline decoration-sand-200 underline-offset-4 hover:text-terracotta-500"
            >
              Alle Live-Deals entdecken →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {curatedDeals.map((deal) => {
              const specialsHref = buildSpecialsUrl(deal, {
                from: activeOpportunity.specialsFromDate,
                to: activeOpportunity.specialsToDate,
              });

              return (
                <article
                  key={deal.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-sand-200 bg-sand-50/40 transition hover:border-ocean-900/25 hover:bg-white"
                >
                  <Link href={`/deal/${deal.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-sand-100">
                    <img
                      src={deal.heroImage}
                      alt={`${deal.title} in ${deal.destination}`}
                      className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                      loading="lazy"
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.dataset.fallbackApplied) return;
                        img.dataset.fallbackApplied = '1';
                        img.src = deal.galleryImages[0] || '/images/mallorca.jpg';
                      }}
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-ocean-900/85 px-2.5 py-1 text-[11px] font-bold text-white">
                      {deal.nights} Nächte · {deal.stars}★
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[11px] font-semibold tracking-wide text-ocean-900/55 uppercase">
                      {deal.destination} · {deal.country}
                    </p>
                    <Link
                      href={`/deal/${deal.slug}`}
                      className="mt-1 line-clamp-2 text-base font-bold text-ocean-900 hover:text-terracotta-500"
                    >
                      {deal.title}
                    </Link>

                    <div className="mt-2.5 flex items-center gap-3 text-xs text-ocean-900/70">
                      <span className="inline-flex items-center gap-1">
                        <Utensils className="h-3.5 w-3.5 text-sage-600" />
                        {deal.boardType}
                      </span>
                      <span>·</span>
                      <span>ab {formatEuro(deal.pricePerPerson)} p. P.</span>
                    </div>

                    <div className="mt-auto pt-4">
                      <a
                        href={specialsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-ocean-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-ocean-800"
                      >
                        <span>Für {activeOpportunity.specialsFromDate} prüfen</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Subtle Blogger / Editorial Share Box */}
      <section
        aria-label="Brückentage-Übersicht verlinken"
        className="rounded-3xl border border-sand-200 bg-sand-100/60 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6"
      >
        <div className="max-w-xl">
          <p className="text-xs font-bold tracking-wider text-ocean-900/60 uppercase">
            Für Blogger &amp; Redaktionen
          </p>
          <h3 className="mt-1 text-base font-bold text-ocean-900">
            Brückentage-Übersicht 2027 verlinken
          </h3>
          <p className="mt-1 text-xs text-ocean-900/70">
            Teile unseren werbefreien Brückentage-Rechner 2027 mit direkter Kalender-Export-Funktion (.ics) in deinem Artikel oder Newsletter.
          </p>
        </div>

        <div className="mt-4 flex shrink-0 items-center gap-2 sm:mt-0">
          <code className="rounded-full border border-sand-200 bg-white px-3.5 py-2 text-xs text-ocean-900/80">
            {SHARE_URL}
          </code>
          <button
            type="button"
            onClick={handleCopyShareLink}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ocean-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-ocean-800"
          >
            {copiedLink ? (
              <>
                <Check className="h-3.5 w-3.5 text-sage-50" />
                <span>Kopiert</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Link kopieren</span>
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}
