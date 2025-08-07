import { NextRequest, NextResponse } from 'next/server';
import {
  getDailyRewardSettings,
  updateConfigSettings,
} from '@/lib/configSettings';

export async function GET(request: NextRequest) {
  try {
    const settings = await getDailyRewardSettings();

    return NextResponse.json({
      dailyRewardDay1To3: settings.dailyRewardDay1To3,
      dailyRewardDay4To6: settings.dailyRewardDay4To6,
      dailyRewardDay7Plus: settings.dailyRewardDay7Plus,
    });
  } catch (error) {
    console.error('Error fetching daily reward settings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch daily reward settings' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { dailyRewardDay1To3, dailyRewardDay4To6, dailyRewardDay7Plus } =
      body;

    // Validate input
    if (typeof dailyRewardDay1To3 !== 'number' || dailyRewardDay1To3 < 0) {
      return NextResponse.json(
        { error: 'Invalid day 1-3 reward amount' },
        { status: 400 }
      );
    }

    if (typeof dailyRewardDay4To6 !== 'number' || dailyRewardDay4To6 < 0) {
      return NextResponse.json(
        { error: 'Invalid day 4-6 reward amount' },
        { status: 400 }
      );
    }

    if (typeof dailyRewardDay7Plus !== 'number' || dailyRewardDay7Plus < 0) {
      return NextResponse.json(
        { error: 'Invalid day 7+ reward amount' },
        { status: 400 }
      );
    }

    // Update settings
    const updatedSettings = await updateConfigSettings({
      dailyRewardDay1To3,
      dailyRewardDay4To6,
      dailyRewardDay7Plus,
    });

    return NextResponse.json({
      success: true,
      dailyRewardDay1To3: updatedSettings.dailyRewardDay1To3,
      dailyRewardDay4To6: updatedSettings.dailyRewardDay4To6,
      dailyRewardDay7Plus: updatedSettings.dailyRewardDay7Plus,
    });
  } catch (error) {
    console.error('Error updating daily reward settings:', error);
    return NextResponse.json(
      { error: 'Failed to update daily reward settings' },
      { status: 500 }
    );
  }
}
