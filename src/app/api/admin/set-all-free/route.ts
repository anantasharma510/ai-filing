import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import User from '@/models/User';
import { connect } from '@/lib/mongodb';

interface ExtendedUser {
  role?: string;
  isBlocked?: boolean;
}

export async function POST(request: NextRequest) {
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

    // Update all users to free plan
    const result = await User.updateMany(
      {}, // Update all users
      {
        'plan.type': 'free',
        'plan.startDate': new Date(),
        'plan.endDate': null,
        'plan.isActive': true,
      }
    );

    return NextResponse.json({
      success: true,
      message: `Updated ${result.modifiedCount} users to free plan`,
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    console.error('Error setting all users to free plan:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
