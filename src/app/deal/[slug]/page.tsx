import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DealDetailClient } from '@/components/DealDetailClient';
import { formatEuro } from '@/lib/specials';
import { getAllDealSlugs, getDealBySlug } from '@/services/dealsService';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getAllDealSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const deal = await getDealBySlug(slug);
  if (!deal) {
    return { title: 'Angebot nicht gefunden | verduften.de' };
  }
  return {
    title: `${deal.title} (${deal.destination}) ab ${formatEuro(deal.pricePerPerson)} | verduften.de`,
    description: `${deal.nights} Nächte in ${deal.destination} (${deal.country}) mit ${deal.boardType} ab ${formatEuro(deal.pricePerPerson)} p. P.`,
  };
}

export default async function DealDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const deal = await getDealBySlug(slug);

  if (!deal) {
    notFound();
  }

  return <DealDetailClient deal={deal} />;
}
