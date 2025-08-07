import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Chat from '@/models/Chat';
import Character from '@/models/Character';
import { connect } from '@/lib/mongodb';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { characterId } = await request.json();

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

    // Check if chat already exists
    let chat = await Chat.findOne({
      userId: userResponse.user._id,
      characterId: characterId,
    });

    if (chat) {
      // Chat exists, return it
      return NextResponse.json({
        success: true,
        chat: {
          id: chat._id,
          characterId: chat.characterId,
          messages: chat.messages,
          lastMessage: chat.lastMessage,
          lastMessageTime: chat.lastMessageTime,
          unreadCount: chat.unreadCount,
          isActive: chat.isActive,
          createdAt: chat.createdAt,
          updatedAt: chat.updatedAt,
        },
      });
    }

    // Create new chat with initial character message
    const initialMessage = {
      id: Date.now().toString(),
      text: character.openingSentence || "Hello! I'm excited to chat with you!",
      sender: 'character' as const,
      timestamp: new Date(),
    };

    chat = new Chat({
      userId: userResponse.user._id,
      characterId: characterId,
      messages: [initialMessage],
      lastMessage: initialMessage.text,
      lastMessageTime: initialMessage.timestamp,
      unreadCount: 0,
      isActive: true,
    });

    await chat.save();

    return NextResponse.json({
      success: true,
      chat: {
        id: chat._id,
        characterId: chat.characterId,
        messages: chat.messages,
        lastMessage: chat.lastMessage,
        lastMessageTime: chat.lastMessageTime,
        unreadCount: chat.unreadCount,
        isActive: chat.isActive,
        createdAt: chat.createdAt,
        updatedAt: chat.updatedAt,
      },
    });
  } catch (error) {
    console.error('Error starting chat:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
