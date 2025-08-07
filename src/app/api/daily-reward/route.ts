import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { connect } from '@/lib/mongodb';
import User from '@/models/User';
import { authOptions } from '@/lib/auth';

export async function POST() {
  try {
    await connect();

    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await User.findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Check if user can collect daily reward
    if (!user.canCollectDailyReward()) {
      const lastCollected = user.dailyReward.lastCollected;
      const now = new Date();
      const timeDifference = now.getTime() - lastCollected.getTime();
      const hoursRemaining = 24 - timeDifference / (1000 * 60 * 60);

      const nextReward = await user.getDailyRewardAmount();

      return NextResponse.json(
        {
          error: 'Cannot collect yet',
          canCollect: false,
          consecutiveDays: user.dailyReward.consecutiveDays,
          hoursRemaining: Math.ceil(hoursRemaining),
          nextReward,
        },
        { status: 400 }
      );
    }

    // Collect the daily reward
    const rewardAmount = await user.getDailyRewardAmount();

    // Add the reward amount to user's coins
    user.coins += rewardAmount;
    user.dailyReward.consecutiveDays += 1;
    user.dailyReward.lastCollected = new Date();
    user.dailyReward.canCollect = false;

    // Save the user
    await user.save();

    return NextResponse.json({
      success: true,
      coins: rewardAmount,
      consecutiveDays: user.dailyReward.consecutiveDays,
      totalCoins: user.coins,
      message: `Collected ${rewardAmount} coins! Day ${user.dailyReward.consecutiveDays}`,
    });
  } catch (error) {
    console.error('Daily reward collection error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connect();

    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await User.findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const canCollect = user.canCollectDailyReward();
    const nextReward = await user.getDailyRewardAmount();

    let hoursRemaining = 0;
    if (!canCollect && user.dailyReward.lastCollected) {
      const now = new Date();
      const lastCollected = new Date(user.dailyReward.lastCollected);
      const timeDifference = now.getTime() - lastCollected.getTime();
      hoursRemaining = Math.ceil(24 - timeDifference / (1000 * 60 * 60));
    }

    return NextResponse.json({
      canCollect,
      consecutiveDays: user.dailyReward.consecutiveDays,
      lastCollected: user.dailyReward.lastCollected,
      nextReward,
      totalCoins: user.coins,
      hoursRemaining: hoursRemaining > 0 ? hoursRemaining : 0,
    });
  } catch (error) {
    console.error('Daily reward status error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
