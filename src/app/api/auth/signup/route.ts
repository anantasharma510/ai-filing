import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connect } from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, gender, interestedIn, birthday } =
      await request.json();

    if (!name || !email || !password || !gender || !interestedIn || !birthday) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters long' },
        { status: 400 }
      );
    }

    await connect();

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: 'user',
      coins: 100,
      isVerified: false,
      profilePicture: '',
      gender,
      interestedIn,
      birthday: new Date(birthday),
      plan: {
        type: 'free',
        startDate: new Date(),
        endDate: null, // Free plan has no end date
        isActive: true,
      },
      isBlocked: false,
      dailyReward: {
        lastCollected: null,
        consecutiveDays: 0,
        canCollect: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Account created successfully',
        userId: user._id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
