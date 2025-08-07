import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connect } from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(request: NextRequest) {
  try {
    await connect();

    // Create admin user if it doesn't exist
    const adminEmail = 'admin@fling.com';
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 12);
      await User.create({
        name: 'Admin User',
        email: adminEmail,
        password: hashedPassword,
        role: 'admin',
        coins: 1000,
        isVerified: true,
        profilePicture: '',
        gender: 'male',
        interestedIn: 'both',
        birthday: new Date('1990-01-01'),
        plan: {
          type: 'yearly',
          isActive: true,
        },
        isBlocked: false,
        dailyReward: {
          lastCollected: null,
          consecutiveDays: 0,
          canCollect: true,
        },
      });
    }

    // Find all users that don't have a plan field at all
    const usersWithoutPlan = await User.find({
      plan: { $exists: false },
    });

    console.log(`Found ${usersWithoutPlan.length} users without plan field`);

    // Update users without plan field
    for (const user of usersWithoutPlan) {
      const updateData: Record<string, unknown> = {
        plan: {
          type: 'free',
          startDate: new Date(),
          endDate: null, // Free plan has no end date
          isActive: true,
        },
      };

      // Also add other missing fields
      if (user.isBlocked === undefined) {
        updateData.isBlocked = false;
      }

      if (!user.gender) {
        updateData.gender = 'male';
      }

      if (!user.interestedIn) {
        updateData.interestedIn = 'both';
      }

      if (!user.birthday) {
        updateData.birthday = new Date('1990-01-01');
      }

      await User.findByIdAndUpdate(user._id, updateData);
      console.log(`Updated user ${user.email} with plan and missing fields`);
    }

    // Also update users who have plan field but need to be set to free
    const usersWithPlan = await User.find({
      plan: { $exists: true },
    });

    console.log(`Found ${usersWithPlan.length} users with existing plan field`);

    for (const user of usersWithPlan) {
      // Skip admin user
      if (user.role === 'admin') {
        console.log(`Skipping admin user ${user.email}`);
        continue;
      }

      const planUpdate = {
        'plan.type': 'free',
        'plan.startDate': new Date(),
        'plan.endDate': null,
        'plan.isActive': true,
      };

      await User.findByIdAndUpdate(user._id, planUpdate);
      console.log(`Updated user ${user.email} to free plan`);
    }

    const totalUsers = usersWithoutPlan.length + usersWithPlan.length;

    return NextResponse.json({
      success: true,
      message: 'Migration completed successfully',
      adminCreated: !existingAdmin,
      usersWithoutPlan: usersWithoutPlan.length,
      usersWithPlan: usersWithPlan.length,
      totalUsers: totalUsers,
    });
  } catch (error) {
    console.error('Migration error:', error);
    return NextResponse.json({ error: 'Migration failed' }, { status: 500 });
  }
}
