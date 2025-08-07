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

    // Get detailed user information
    const users = await User.find({})
      .select('name email role plan isBlocked gender interestedIn birthday')
      .sort({ createdAt: -1 });

    // Analyze the data
    const analysis: {
      totalUsers: number;
      usersWithPlan: number;
      usersWithoutPlan: number;
      planTypes: {
        free: number;
        monthly: number;
        yearly: number;
        undefined: number;
      };
      missingFields: {
        gender: number;
        interestedIn: number;
        birthday: number;
        isBlocked: number;
      };
      userDetails: Array<{
        name: string;
        email: string;
        role: string;
        hasPlan: boolean;
        planType: string;
        planActive: boolean;
        missingFields: {
          gender: boolean;
          interestedIn: boolean;
          birthday: boolean;
          isBlocked: boolean;
        };
      }>;
    } = {
      totalUsers: users.length,
      usersWithPlan: 0,
      usersWithoutPlan: 0,
      planTypes: {
        free: 0,
        monthly: 0,
        yearly: 0,
        undefined: 0,
      },
      missingFields: {
        gender: 0,
        interestedIn: 0,
        birthday: 0,
        isBlocked: 0,
      },
      userDetails: [],
    };

    users.forEach((user) => {
      // Check plan status
      if (user.plan) {
        analysis.usersWithPlan++;
        if (user.plan.type) {
          analysis.planTypes[
            user.plan.type as keyof typeof analysis.planTypes
          ]++;
        } else {
          analysis.planTypes.undefined++;
        }
      } else {
        analysis.usersWithoutPlan++;
        analysis.planTypes.undefined++;
      }

      // Check missing fields
      if (!user.gender) analysis.missingFields.gender++;
      if (!user.interestedIn) analysis.missingFields.interestedIn++;
      if (!user.birthday) analysis.missingFields.birthday++;
      if (user.isBlocked === undefined) analysis.missingFields.isBlocked++;

      // Add user details
      analysis.userDetails.push({
        name: user.name,
        email: user.email,
        role: user.role,
        hasPlan: !!user.plan,
        planType: user.plan?.type || 'none',
        planActive: user.plan?.isActive || false,
        missingFields: {
          gender: !user.gender,
          interestedIn: !user.interestedIn,
          birthday: !user.birthday,
          isBlocked: user.isBlocked === undefined,
        },
      });
    });

    return NextResponse.json({
      success: true,
      analysis,
      users: analysis.userDetails,
    });
  } catch (error) {
    console.error('Error verifying plans:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
