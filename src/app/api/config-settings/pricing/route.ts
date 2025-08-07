import { NextRequest, NextResponse } from 'next/server';
import { getPricingSettings } from '@/lib/configSettings';

export async function GET(request: NextRequest) {
  try {
    const pricingData = await getPricingSettings();

    return NextResponse.json({
      monthlyPrice: pricingData.monthlyPrice,
      yearlyPrice: pricingData.yearlyPrice,
      monthlyCoins: pricingData.monthlyCoins,
      yearlyCoins: pricingData.yearlyCoins,
    });
  } catch (error) {
    console.error('Error fetching pricing settings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch pricing settings' },
      { status: 500 }
    );
  }
}
