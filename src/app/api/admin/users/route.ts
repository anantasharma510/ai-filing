import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import User from '@/models/User';
import { connect } from '@/lib/mongodb';

interface ExtendedUser {
  role?: string;
  isBlocked?: boolean;
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    // Check if user is admin
    if ((session.user as ExtendedUser)?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    await connect();
    const users = await User.find({})
      .select(
        '_id name email role coins isVerified plan isBlocked createdAt lastLogin'
      )
      .lean()
      .sort({ createdAt: -1 });

    console.log('Admin users API - Raw users:', users);
    console.log('Admin users API - First user plan:', users[0]?.plan);

    return NextResponse.json({
      users: users.map((user: Record<string, unknown>) => ({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        coins: user.coins,
        isVerified: user.isVerified,
        plan: user.plan,
        isBlocked: user.isBlocked,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin,
      })),
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
