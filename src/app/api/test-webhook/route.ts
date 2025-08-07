import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import User from '@/models/User';
import { connect } from '@/lib/mongodb';
import { getPricingSettings } from '@/lib/configSettings';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connect();

    const { amount } = await request.json();

    // Get user
    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Get pricing settings
    const pricingSettings = await getPricingSettings();
    console.log('Pricing settings:', pricingSettings);
    console.log('Payment amount:', amount);

    // Determine coins based on amount
    let coinsToAdd = 0;
    if (amount === pricingSettings.monthlyPrice) {
      coinsToAdd = pricingSettings.monthlyCoins;
    } else if (amount === pricingSettings.yearlyPrice) {
      coinsToAdd = pricingSettings.yearlyCoins;
    } else {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
    }

    // Update user coins
    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      {
        $inc: { coins: coinsToAdd },
        $push: { processedPayments: `test_${Date.now()}` },
      },
      { new: true }
    );

    return NextResponse.json({
      success: true,
      coinsAdded: coinsToAdd,
      totalCoins: updatedUser?.coins,
      message: 'Test webhook processed successfully',
    });
  } catch (error) {
    console.error('Test webhook error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
