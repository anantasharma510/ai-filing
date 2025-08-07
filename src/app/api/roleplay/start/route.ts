import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Roleplay from '@/models/Roleplay';
import Character from '@/models/Character';
import { connect } from '@/lib/mongodb';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { characterId, scenarioId, scenarioTitle, scenarioDescription } =
      await request.json();

    if (!characterId) {
      return NextResponse.json(
        { error: 'Character ID is required' },
        { status: 400 }
      );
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

    // Check if character exists
    const character = await Character.findById(characterId);
    if (!character) {
      return NextResponse.json(
        { error: 'Character not found' },
        { status: 404 }
      );
    }

    // Check if roleplay already exists
    let roleplay = await Roleplay.findOne({
      userId: userResponse.user._id,
      characterId: characterId,
    });

    if (roleplay) {
      // Roleplay exists, return it
      return NextResponse.json({
        success: true,
        roleplay: {
          id: roleplay._id,
          characterId: roleplay.characterId,
          messages: roleplay.messages,
          lastMessage: roleplay.lastMessage,
          lastMessageTime: roleplay.lastMessageTime,
          unreadCount: roleplay.unreadCount,
          isActive: roleplay.isActive,
          createdAt: roleplay.createdAt,
          updatedAt: roleplay.updatedAt,
        },
      });
    }

    // Create new roleplay with scenario-specific initial message
    const initialMessage = {
      id: Date.now().toString(),
      text: scenarioTitle
        ? `*smiles warmly and looks at you with excitement* Hello! I'm so excited to roleplay the "${scenarioTitle}" scenario with you! ${
            scenarioDescription || "Let's create an amazing story together!"
          } 💕`
        : character.openingSentence ||
          "*smiles warmly and looks at you with interest* Hello! I'm so excited to roleplay with you! What kind of scenario would you like to explore together? 💕",
      sender: 'character' as const,
      timestamp: new Date(),
    };

    roleplay = new Roleplay({
      userId: userResponse.user._id,
      characterId: characterId,
      scenarioId: scenarioId,
      scenarioTitle: scenarioTitle,
      scenarioDescription: scenarioDescription,
      messages: [initialMessage],
      lastMessage: initialMessage.text,
      lastMessageTime: initialMessage.timestamp,
      unreadCount: 0,
      isActive: true,
    });

    await roleplay.save();

    return NextResponse.json({
      success: true,
      roleplay: {
        id: roleplay._id,
        characterId: roleplay.characterId,
        messages: roleplay.messages,
        lastMessage: roleplay.lastMessage,
        lastMessageTime: roleplay.lastMessageTime,
        unreadCount: roleplay.unreadCount,
        isActive: roleplay.isActive,
        createdAt: roleplay.createdAt,
        updatedAt: roleplay.updatedAt,
      },
    });
  } catch (error) {
    console.error('Error starting roleplay:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
