import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Roleplay from '@/models/Roleplay';
import { connect } from '@/lib/mongodb';

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connect();

    // Get user ID from session
    const userResponse = await fetch(
      `${process.env.NEXTAUTH_URL}/api/auth/me`,
      {
        headers: {
          cookie: request.headers.get('cookie') || '',
        },
      }
    ).then((res) => res.json());

    if (!userResponse?.user?._id) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Delete all roleplays for the user
    const result = await Roleplay.deleteMany({
      userId: userResponse.user._id,
    });

    return NextResponse.json({
      success: true,
      message: `Successfully deleted ${result.deletedCount} roleplay sessions`,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error('Error deleting all roleplays:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
