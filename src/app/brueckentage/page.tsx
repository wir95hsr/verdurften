import type { Metadata } from 'next';
import { BrueckentageClient } from '@/components/BrueckentageClient';
import { getBundeslandInfo } from '@/data/holidays-2027';
import { getAllDeals } from '@/services/dealsService';

interface BrueckentagePageProps {
  searchParams: Promise<{ bundesland?: string }>;
}

const FAQ_ITEMS = [
  {
    question: 'Wie bekomme ich 2027 mit wenig Urlaubstagen besonders viel frei?',
    answer:
      'Den besten Hebel 2027 bieten Christi Himmelfahrt (6. Mai, mit 1 Urlaubstag am 7. Mai werden es 4 freie Tage), Ostern (mit 4 Urlaubstagen werden es 10 Tage am Stück) und Pfingsten (mit 4 Urlaubstagen werden es 9 freie Tage). In Bundesländern mit Fronleichnam, Heilige Drei Könige, Allerheiligen oder Buß- und Bettag entstehen zusätzliche Brücken.',
  },
  {
    question: 'Wann ist Christi Himmelfahrt und Fronleichnam 2027?',
    answer:
      'Christi Himmelfahrt fällt 2027 bundeseinheitlich auf Donnerstag, den 6. Mai 2027. Fronleichnam fällt auf Donnerstag, den 27. Mai 2027 und ist in Baden-Württemberg, Bayern, Hessen, Nordrhein-Westfalen, Rheinland-Pfalz und im Saarland ein gesetzlicher Feiertag.',
  },
  {
    question: 'Lohnen sich Brückentage rund um Weihnachten und Neujahr 2027?',
    answer:
      'Ja: Der 25. und 26. Dezember 2027 fallen zwar auf Samstag und Sonntag, aber mit 5 Urlaubstagen vom 27. bis 31. Dezember 2027 sicherst du dir insgesamt 9 freie Tage am Stück bis einschließlich Sonntag, den 2. Januar 2028.',
  },
  {
    question: 'Wie übernehme ich die Brückentage 2027 in meinen Kalender?',
    answer:
      'Auf jeder Brückentag-Karte genügt ein Klick auf „In Kalender speichern (.ics)“. Die heruntergeladene Kalenderdatei lässt sich direkt in Apple Kalender, Google Calendar oder Outlook importieren.',
  },
];

export async function generateMetadata({
  searchParams,
}: BrueckentagePageProps): Promise<Metadata> {
  const params = await searchParams;
  const stateInfo = getBundeslandInfo(params?.bundesland);
  const isFiltered = stateInfo.code !== 'all';

  const title = isFiltered
    ? `Brückentage 2027 ${stateInfo.name} — Urlaubsplaner & Reisedeals | verduften.de`
    : 'Brückentage 2027 Urlaubsplaner — Wenig Urlaubstage, viel frei | verduften.de';

  const description = isFiltered
    ? `Alle Brückentage 2027 für ${stateInfo.name}: wenig Urlaubstage einsetzen, viel frei haben, als .ics exportieren und passende Kurzurlaub-Deals bei specials.de prüfen.`
    : 'Brückentage 2027 Urlaubsplaner für alle 16 Bundesländer: Wenig Urlaubstage, viel frei! Mit Mini-Kalender, .ics-Export und passenden Reisedeals.';

  return {
    title,
    description,
    keywords: [
      'Brückentage 2027 Urlaubsplaner',
      'Wenig Urlaubstage viel frei 2027',
      'Brückentage 2027 Deutschland',
      ...(isFiltered ? [`Brückentage 2027 ${stateInfo.name}`] : []),
    ],
    alternates: {
      canonical: isFiltered
        ? `https://verduften.de/brueckentage?bundesland=${stateInfo.code}`
        : 'https://verduften.de/brueckentage',
    },
    openGraph: {
      title,
      description,
      url: 'https://verduften.de/brueckentage',
      type: 'website',
      locale: 'de_DE',
    },
  };
}

export default async function BrueckentagePage({
  searchParams,
}: BrueckentagePageProps) {
  const params = await searchParams;
  const initialState = getBundeslandInfo(params?.bundesland).code;
  const deals = await getAllDeals();

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="mb-8 max-w-3xl">
        <p className="text-xs font-bold tracking-widest text-terracotta-500 uppercase">
          Brückentage-Rechner 2027
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ocean-900 sm:text-4xl">
          Wenig Urlaubstage, viel frei 2027
        </h1>
        <p className="mt-2.5 text-base text-ocean-900/70">
          Bundesland per Klick wählen, optimale Brückentage 2027 im Mini-Kalender sehen, als .ics speichern und direkt passende Kurzurlaube bei specials.de prüfen.
        </p>
      </section>

      <BrueckentageClient deals={deals} initialState={initialState} />

      <section aria-label="Häufige Fragen zu Brückentagen 2027" className="mt-14">
        <h2 className="text-xl font-extrabold tracking-tight text-ocean-900">
          Häufige Fragen zu den Brückentagen 2027
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {FAQ_ITEMS.map((item) => (
            <div
              key={item.question}
              className="rounded-3xl border border-sand-200 bg-white p-6"
            >
              <h3 className="text-sm font-bold text-ocean-900">{item.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ocean-900/70">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
