import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getConfigSettings, updateConfigSettings } from '@/lib/configSettings';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user is admin
    if ((session.user as { role?: string })?.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    const config = await getConfigSettings();

    return NextResponse.json({
      success: true,
      currentDailyRewardSettings: {
        dailyRewardDay1To3: config.dailyRewardDay1To3,
        dailyRewardDay4To6: config.dailyRewardDay4To6,
        dailyRewardDay7Plus: config.dailyRewardDay7Plus,
      },
      fullConfig: config,
    });
  } catch (error) {
    console.error('Error testing daily reward settings:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user is admin
    if ((session.user as { role?: string })?.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { dailyRewardDay1To3, dailyRewardDay4To6, dailyRewardDay7Plus } =
      body;

    console.log('Test endpoint - Updating daily reward settings:', {
      dailyRewardDay1To3,
      dailyRewardDay4To6,
      dailyRewardDay7Plus,
    });

    // Update only daily reward settings
    const updatedConfig = await updateConfigSettings({
      dailyRewardDay1To3,
      dailyRewardDay4To6,
      dailyRewardDay7Plus,
    });

    console.log('Test endpoint - Updated config:', updatedConfig);

    return NextResponse.json({
      success: true,
      message: 'Daily reward settings updated successfully',
      updatedSettings: {
        dailyRewardDay1To3: updatedConfig.dailyRewardDay1To3,
        dailyRewardDay4To6: updatedConfig.dailyRewardDay4To6,
        dailyRewardDay7Plus: updatedConfig.dailyRewardDay7Plus,
      },
    });
  } catch (error) {
    console.error('Error testing daily reward settings update:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
