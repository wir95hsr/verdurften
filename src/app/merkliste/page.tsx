import type { Metadata } from 'next';
import { WishlistPageClient } from '@/components/WishlistPageClient';
import { getAllDeals } from '@/services/dealsService';

export const metadata: Metadata = {
  title: 'Merkliste | verduften.de',
  description: 'Deine gemerkten Reisedeals auf verduften.de – ohne Anmeldung gespeichert und direkt per WhatsApp teilbar.',
};

export default async function MerklistePage() {
  const allDeals = await getAllDeals();
  return <WishlistPageClient allDeals={allDeals} />;
}
