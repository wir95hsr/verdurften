import { DealFeed } from '@/components/DealFeed';
import { getAllDeals } from '@/services/dealsService';

export default async function HomePage() {
  const deals = await getAllDeals();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12">
      <section className="mb-8 max-w-2xl">
        <p className="text-xs font-bold tracking-widest text-terracotta-500 uppercase">
          Zero-Friction Reisedeals
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ocean-900 sm:text-4xl">
          Wohin soll es gehen?
        </h1>
        <p className="mt-2.5 text-base text-ocean-900/70">
          Drei Klicks statt endloser Suchmasken: Vibe, Zeitraum und Budget wählen – und direkt bei specials.de buchen.
        </p>
      </section>

      <DealFeed deals={deals} />
    </div>
  );
}
