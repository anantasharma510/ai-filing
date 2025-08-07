import { NextRequest, NextResponse } from 'next/server';
import { getCharacterCosts } from '@/lib/configSettings';

export async function GET(request: NextRequest) {
  try {
    const characterCosts = await getCharacterCosts();

    return NextResponse.json({
      success: true,
      costs: {
        realisticCharacterCost: characterCosts.realisticCharacterCost,
        animeCharacterCost: characterCosts.animeCharacterCost,
      },
    });
  } catch (error) {
    console.error('Error fetching character costs:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
