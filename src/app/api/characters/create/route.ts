import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Character from '@/models/Character';
import User from '@/models/User';
import { connect } from '@/lib/mongodb';
import { getCharacterCosts } from '@/lib/configSettings';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connect();

    const body = await request.json();
    const {
      imagePrompt,
      gender,
      image,
      voice,
      personality,
      dob,
      bio,
      scenario,
      openingSentence,
      isPublic,
      characterType,
    } = body;

    // Validate required fields
    if (
      !imagePrompt ||
      !gender ||
      !image ||
      !voice ||
      !personality ||
      !dob ||
      !bio ||
      !scenario ||
      !openingSentence ||
      !characterType
    ) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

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

    // Get user and check coin balance
    const user = await User.findById(userResponse.user._id);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Get character costs from config
    const characterCosts = await getCharacterCosts();
    const characterCost =
      characterType === 'realistic'
        ? characterCosts.realisticCharacterCost
        : characterCosts.animeCharacterCost;

    if (user.coins < characterCost) {
      return NextResponse.json(
        {
          error: 'Insufficient coins',
          requiredCoins: characterCost,
          currentCoins: user.coins,
        },
        { status: 402 } // Payment Required
      );
    }

    // Deduct coins from user
    user.coins -= characterCost;
    await user.save();

    // Create new character
    const character = new Character({
      userId: userResponse.user._id,
      imagePrompt,
      gender,
      image,
      voice,
      personality,
      dob,
      bio,
      scenario,
      openingSentence,
      isPublic: isPublic || false,
      characterType,
    });

    await character.save();

    return NextResponse.json({
      success: true,
      character: {
        id: character._id,
        imagePrompt: character.imagePrompt,
        gender: character.gender,
        image: character.image,
        voice: character.voice,
        personality: character.personality,
        dob: character.dob,
        bio: character.bio,
        scenario: character.scenario,
        openingSentence: character.openingSentence,
        isPublic: character.isPublic,
        characterType: character.characterType,
        createdAt: character.createdAt,
      },
      coinsDeducted: characterCost,
      remainingCoins: user.coins,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
