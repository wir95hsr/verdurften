import { NextRequest, NextResponse } from 'next/server';
import { searchLiveSpecialsOffers } from '@/services/dealsService';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const vibe = searchParams.get('vibe') || 'alle';
  const wann = searchParams.get('wann') || 'egal';
  const budget = searchParams.get('budget') || 'alle';

  const result = await searchLiveSpecialsOffers({ vibe, wann, budget });

  return NextResponse.json(result, {
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}
