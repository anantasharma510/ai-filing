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
    const { planType } = await request.json();
    if (!['free', 'monthly', 'yearly'].includes(planType)) {
      return NextResponse.json({ error: 'Invalid plan type' }, { status: 400 });
    }
    await connect();
    const newPlan = {
      type: planType,
      isActive: true,
      startDate: new Date(),
      endDate:
        planType === 'free'
          ? null
          : (() => {
              const endDate = new Date();
              endDate.setDate(endDate.getDate() + 30);
              return endDate;
            })(),
    };
    const resolvedParams = await params;
    const user = (await User.findByIdAndUpdate(
      resolvedParams.id,
      { plan: newPlan },
      { new: true }
    )
      .select('_id name email role plan isBlocked')
      .lean()) as Record<string, unknown>;
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    const responseData = {
      message: `User plan updated to ${planType}`,
      plan: user.plan,
    };
    return NextResponse.json(responseData);
  } catch (error) {
    console.error('Error updating user plan:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
