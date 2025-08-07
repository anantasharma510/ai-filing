import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Character from '@/models/Character';
import { connect } from '@/lib/mongodb';

export async function GET(request: NextRequest) {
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

    // Fetch user's characters
    const characters = await Character.find({ userId: userResponse.user._id })
      .sort({ createdAt: -1 })
      .select('-__v')
      .lean();

    return NextResponse.json({
      success: true,
      characters: characters.map((char) => ({
        id: char._id,
        imagePrompt: char.imagePrompt,
        gender: char.gender,
        image: char.image,
        voice: char.voice,
        personality: char.personality,
        dob: char.dob,
        bio: char.bio,
        scenario: char.scenario,
        openingSentence: char.openingSentence,
        isPublic: char.isPublic,
        characterType: char.characterType,
        createdAt: char.createdAt,
      })),
    });
  } catch (error) {
    console.error('Error fetching characters:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
