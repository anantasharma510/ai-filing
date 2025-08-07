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
    console.log('Admin GET - Config from database:', config);

    const responseData = {
      success: true,
      config: {
        monthlyPrice: config.monthlyPrice,
        yearlyPrice: config.yearlyPrice,
        monthlyCoins: config.monthlyCoins,
        yearlyCoins: config.yearlyCoins,
        realisticCharacterCost: config.realisticCharacterCost,
        animeCharacterCost: config.animeCharacterCost,
        unlockSingleChatImageCost: config.unlockSingleChatImageCost,
        perChatCost: config.perChatCost,
        dailyRewardDay1To3: config.dailyRewardDay1To3,
        dailyRewardDay4To6: config.dailyRewardDay4To6,
        dailyRewardDay7Plus: config.dailyRewardDay7Plus,
      },
    };

    console.log('Admin GET - Response data:', responseData);
    return NextResponse.json(responseData);
  } catch (error) {
    console.error('Error fetching config settings:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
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
    console.log('Admin PUT - Received body:', body);

    const {
      monthlyPrice,
      yearlyPrice,
      monthlyCoins,
      yearlyCoins,
      realisticCharacterCost,
      animeCharacterCost,
      unlockSingleChatImageCost,
      perChatCost,
      dailyRewardDay1To3,
      dailyRewardDay4To6,
      dailyRewardDay7Plus,
    } = body;

    // Validate required fields
    const requiredFields = [
      'monthlyPrice',
      'yearlyPrice',
      'monthlyCoins',
      'yearlyCoins',
      'realisticCharacterCost',
      'animeCharacterCost',
      'unlockSingleChatImageCost',
      'perChatCost',
      'dailyRewardDay1To3',
      'dailyRewardDay4To6',
      'dailyRewardDay7Plus',
    ];

    for (const field of requiredFields) {
      if (body[field] === undefined || body[field] === null) {
        console.error(`Missing required field: ${field}`);
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    // Validate numeric values
    const numericFields = [
      { field: 'monthlyPrice', value: monthlyPrice, min: 0 },
      { field: 'yearlyPrice', value: yearlyPrice, min: 0 },
      { field: 'monthlyCoins', value: monthlyCoins, min: 0 },
      { field: 'yearlyCoins', value: yearlyCoins, min: 0 },
      {
        field: 'realisticCharacterCost',
        value: realisticCharacterCost,
        min: 0,
      },
      { field: 'animeCharacterCost', value: animeCharacterCost, min: 0 },
      {
        field: 'unlockSingleChatImageCost',
        value: unlockSingleChatImageCost,
        min: 0,
      },
      { field: 'perChatCost', value: perChatCost, min: 0 },
      { field: 'dailyRewardDay1To3', value: dailyRewardDay1To3, min: 0 },
      { field: 'dailyRewardDay4To6', value: dailyRewardDay4To6, min: 0 },
      { field: 'dailyRewardDay7Plus', value: dailyRewardDay7Plus, min: 0 },
    ];

    for (const { field, value, min } of numericFields) {
      if (typeof value !== 'number' || value < min) {
        console.error(`Invalid ${field}: ${value}`);
        return NextResponse.json(
          {
            error: `${field} must be a number greater than or equal to ${min}`,
          },
          { status: 400 }
        );
      }
    }

    console.log('Admin PUT - Updating config with:', {
      monthlyPrice,
      yearlyPrice,
      monthlyCoins,
      yearlyCoins,
      realisticCharacterCost,
      animeCharacterCost,
      unlockSingleChatImageCost,
      perChatCost,
      dailyRewardDay1To3,
      dailyRewardDay4To6,
      dailyRewardDay7Plus,
    });

    // Update config settings
    const updatedConfig = await updateConfigSettings({
      monthlyPrice,
      yearlyPrice,
      monthlyCoins,
      yearlyCoins,
      realisticCharacterCost,
      animeCharacterCost,
      unlockSingleChatImageCost,
      perChatCost,
      dailyRewardDay1To3,
      dailyRewardDay4To6,
      dailyRewardDay7Plus,
    });

    console.log('Admin PUT - Updated config:', updatedConfig);

    const responseData = {
      success: true,
      message: 'Config settings updated successfully',
      config: {
        monthlyPrice: updatedConfig.monthlyPrice,
        yearlyPrice: updatedConfig.yearlyPrice,
        monthlyCoins: updatedConfig.monthlyCoins,
        yearlyCoins: updatedConfig.yearlyCoins,
        realisticCharacterCost: updatedConfig.realisticCharacterCost,
        animeCharacterCost: updatedConfig.animeCharacterCost,
        unlockSingleChatImageCost: updatedConfig.unlockSingleChatImageCost,
        perChatCost: updatedConfig.perChatCost,
        dailyRewardDay1To3: updatedConfig.dailyRewardDay1To3,
        dailyRewardDay4To6: updatedConfig.dailyRewardDay4To6,
        dailyRewardDay7Plus: updatedConfig.dailyRewardDay7Plus,
      },
    };

    console.log('Admin PUT - Response data:', responseData);
    return NextResponse.json(responseData);
  } catch (error) {
    console.error('Error updating config settings:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
