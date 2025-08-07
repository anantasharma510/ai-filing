import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getConfigSettings, updateConfigSettings } from '@/lib/configSettings';

export async function POST() {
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

    // Get current config
    const currentConfig = await getConfigSettings();
    console.log('Current config before update:', currentConfig);

    // Check if daily reward fields exist, if not set defaults
    const needsUpdate =
      !currentConfig.dailyRewardDay1To3 ||
      !currentConfig.dailyRewardDay4To6 ||
      !currentConfig.dailyRewardDay7Plus;

    if (needsUpdate) {
      console.log('Initializing daily reward settings...');

      const updatedConfig = await updateConfigSettings({
        ...currentConfig,
        dailyRewardDay1To3: currentConfig.dailyRewardDay1To3 || 5,
        dailyRewardDay4To6: currentConfig.dailyRewardDay4To6 || 10,
        dailyRewardDay7Plus: currentConfig.dailyRewardDay7Plus || 15,
      });

      console.log('Updated config with daily reward settings:', updatedConfig);

      return NextResponse.json({
        success: true,
        message: 'Daily reward settings initialized successfully',
        config: updatedConfig,
      });
    } else {
      return NextResponse.json({
        success: true,
        message: 'Daily reward settings already exist',
        config: currentConfig,
      });
    }
  } catch (error) {
    console.error('Error initializing daily reward settings:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
