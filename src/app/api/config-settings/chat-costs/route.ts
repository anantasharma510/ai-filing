import { NextRequest, NextResponse } from 'next/server';
import { getChatCosts } from '@/lib/configSettings';

export async function GET(request: NextRequest) {
  try {
    const chatCostsData = await getChatCosts();

    return NextResponse.json({
      unlockSingleChatImageCost: chatCostsData.unlockSingleChatImageCost,
      perChatCost: chatCostsData.perChatCost,
    });
  } catch (error) {
    console.error('Error fetching chat costs:', error);
    return NextResponse.json(
      { error: 'Failed to fetch chat costs' },
      { status: 500 }
    );
  }
}
