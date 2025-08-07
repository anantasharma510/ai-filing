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

    // Get all users with their plan information
    const users = await User.find({})
      .select('name email plan')
      .sort({ createdAt: -1 });

    // Count plans by type
    const planCounts = {
      free: 0,
      monthly: 0,
      yearly: 0,
      noPlan: 0,
    };

    users.forEach((user) => {
      if (!user.plan) {
        planCounts.noPlan++;
      } else {
        planCounts[user.plan.type as keyof typeof planCounts]++;
      }
    });

    return NextResponse.json({
      success: true,
      totalUsers: users.length,
      planCounts,
      users: users.map((user) => ({
        name: user.name,
        email: user.email,
        plan: user.plan,
      })),
    });
  } catch (error) {
    console.error('Error checking plans:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
