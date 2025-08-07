import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connect } from '@/lib/mongodb';
import User from '@/models/User';

export async function PUT(request: NextRequest) {
  try {
    // Get the current session
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Connect to database
    await connect();

    // Get the request body
    const body = await request.json();
    const { name, birthday, gender, interestedIn, preferredCharacterType } =
      body;

    // Validate required fields
    if (
      !name ||
      !birthday ||
      !gender ||
      !interestedIn ||
      !preferredCharacterType
    ) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Validate gender values
    if (!['male', 'female', 'nonbinary'].includes(gender)) {
      return NextResponse.json(
        { error: 'Invalid gender value' },
        { status: 400 }
      );
    }

    // Validate interestedIn values
    if (!['male', 'female', 'both'].includes(interestedIn)) {
      return NextResponse.json(
        { error: 'Invalid interestedIn value' },
        { status: 400 }
      );
    }

    // Validate preferredCharacterType values
    if (!['realistic', 'fantasy'].includes(preferredCharacterType)) {
      return NextResponse.json(
        { error: 'Invalid preferredCharacterType value' },
        { status: 400 }
      );
    }

    // Update the user profile
    const updatedUser = await User.findOneAndUpdate(
      { email: session.user.email },
      {
        name,
        birthday: new Date(birthday),
        gender,
        interestedIn,
        preferredCharacterType,
      },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({
      message: 'Profile updated successfully',
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        coins: updatedUser.coins,
        isVerified: updatedUser.isVerified,
        plan: updatedUser.plan,
        isBlocked: updatedUser.isBlocked,
        gender: updatedUser.gender,
        interestedIn: updatedUser.interestedIn,
        birthday: updatedUser.birthday,
        preferredCharacterType: updatedUser.preferredCharacterType,
        profilePicture: updatedUser.profilePicture,
      },
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
