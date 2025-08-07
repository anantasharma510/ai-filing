import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import User from '@/models/User';
import { connect } from '@/lib/mongodb';

interface ExtendedUser {
  role?: string;
  isBlocked?: boolean;
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }
    if ((session.user as ExtendedUser)?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }
    const { isBlocked } = await request.json();
    if (typeof isBlocked !== 'boolean') {
      return NextResponse.json(
        { error: 'Invalid isBlocked value' },
        { status: 400 }
      );
    }
    await connect();
    const resolvedParams = await params;
    const existingUser = await User.findById(resolvedParams.id);
    if (!existingUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    await User.updateOne({ _id: resolvedParams.id }, { isBlocked });
    const user = await User.findById(resolvedParams.id).select('-password');
    if (!user) {
      return NextResponse.json(
        { error: 'User not found after update' },
        { status: 404 }
      );
    }
    const responseData = {
      message: `User ${isBlocked ? 'blocked' : 'unblocked'} successfully`,
      user: {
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
      },
    };
    return NextResponse.json(responseData);
  } catch (error) {
    console.error('Error updating user block status:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
