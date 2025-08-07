import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Roleplay from '@/models/Roleplay';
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

    // Get all roleplays for the user with character details
    const roleplays = await Roleplay.find({
      userId: userResponse.user._id,
      isActive: true,
    }).sort({ lastMessageTime: -1 });

    // Get character details for each roleplay
    const roleplaysWithCharacters = await Promise.all(
      roleplays.map(async (roleplay) => {
        const character = await Character.findById(roleplay.characterId);
        return {
          id: roleplay._id,
          characterId: roleplay.characterId,
          characterName: character
            ? character.imagePrompt.split(' ').slice(-2).join(' ')
            : 'Unknown',
          characterImage: character ? character.image : '/placeholder.svg',
          characterType: character ? character.characterType : 'realistic',
          scenarioId: roleplay.scenarioId,
          scenarioTitle: roleplay.scenarioTitle,
          scenarioDescription: roleplay.scenarioDescription,
          messages: roleplay.messages,
          lastMessage: roleplay.lastMessage,
          lastMessageTime: roleplay.lastMessageTime,
          unreadCount: roleplay.unreadCount,
          isActive: roleplay.isActive,
          createdAt: roleplay.createdAt,
          updatedAt: roleplay.updatedAt,
        };
      })
    );

    return NextResponse.json({
      success: true,
      roleplays: roleplaysWithCharacters,
    });
  } catch (error) {
    console.error('Error fetching user roleplays:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
