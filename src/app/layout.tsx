import type { Metadata } from 'next';
import Link from 'next/link';
import { GoogleTagManager } from '@/components/GoogleTagManager';
import { Header } from '@/components/Header';
import { WishlistProvider } from '@/components/WishlistProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'verduften.de — Handverlesene Reisedeals ohne Schnickschnack',
  description:
    'Das leichteste Reiseportal im deutschsprachigen Raum: 3 Ein-Klick-Filter, ruhige Deal-Karten und direkte Terminprüfung bei specials.de.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="min-h-screen bg-sand-50 font-sans text-stone-850 antialiased">
        <GoogleTagManager />
        <WishlistProvider>
          <Header />
          <main>{children}</main>
          <footer className="mt-20 border-t border-sand-200 bg-sand-100/70 py-8 text-center text-xs text-ocean-900/60">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <p className="font-semibold text-ocean-900/80">
                verduften.de — Zero-Friction Reisedeals · Direkt angebunden an specials.de
              </p>
              <p className="mt-1">
                Alle Preise pro Person bei 2er-Belegung, vorbehaltlich tagesaktueller Verfügbarkeit beim Veranstalter.
              </p>
              <p className="mt-3 flex flex-wrap items-center justify-center gap-4 text-ocean-900/70">
                <Link href="/" className="hover:text-terracotta-500">
                  Live-Deals
                </Link>
                <span>·</span>
                <Link href="/brueckentage" className="hover:text-terracotta-500">
                  Brückentage-Rechner 2027
                </Link>
                <span>·</span>
                <Link href="/merkliste" className="hover:text-terracotta-500">
                  Merkliste
                </Link>
              </p>
            </div>
          </footer>
        </WishlistProvider>
      </body>
    </html>
  );
}
