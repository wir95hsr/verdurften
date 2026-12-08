import type { Metadata } from 'next';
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
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MZ6L9Q6Q" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="min-h-screen bg-sand-50 font-sans text-stone-850 antialiased">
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
            </div>
          </footer>
        </WishlistProvider>
      </body>
    </html>
  );
}
