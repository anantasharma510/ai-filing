import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import User from '@/models/User';
import { connect } from '@/lib/mongodb';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    await connect();
    const user = (await User.findOne({
      email: session.user.email,
    })
      .select(
        '_id name email role coins isVerified plan isBlocked gender interestedIn birthday preferredCharacterType profilePicture createdAt lastLogin dailyReward'
      )
      .lean()) as Record<string, unknown>;

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const responseData = {
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        coins: user.coins,
        isVerified: user.isVerified,
        plan: user.plan,
        isBlocked: user.isBlocked,
        gender: user.gender,
        interestedIn: user.interestedIn,
        birthday: user.birthday,
        preferredCharacterType: user.preferredCharacterType,
        profilePicture: user.profilePicture,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin,
      },
    };

    return NextResponse.json({ user: user as Record<string, unknown> });
  } catch (error) {
    console.error('Error fetching user data:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
