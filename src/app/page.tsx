import Link from 'next/link';
import { CalendarDays } from 'lucide-react';
import { DealFeed } from '@/components/DealFeed';
import { getInitialFeedDeals } from '@/services/dealsService';

export default async function HomePage() {
  const deals = await getInitialFeedDeals(36);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12">
      <section className="mb-8 max-w-2xl">
        <p className="text-xs font-bold tracking-widest text-terracotta-500 uppercase">
          specials.de Live-Suche
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ocean-900 sm:text-4xl">
          Wohin soll es gehen?
        </h1>
        <p className="mt-2.5 text-base text-ocean-900/70">
          Echte Live-Angebote mit 3 Ein-Klick-Filtern – direkt bei specials.de prüfen und buchen.
        </p>
        <div className="mt-4">
          <Link
            href="/brueckentage"
            className="inline-flex items-center gap-2 rounded-full border border-sand-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-ocean-900/80 transition hover:border-ocean-900/30 hover:text-ocean-900"
          >
            <CalendarDays className="h-3.5 w-3.5 text-terracotta-500" />
            <span>Neu: Brückentage-Rechner 2027 →</span>
          </Link>
        </div>
      </section>

      <DealFeed deals={deals} />
    </div>
  );
}
