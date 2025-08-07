import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Chat from '@/models/Chat';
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

    // Get all chats for the user with character details
    const chats = await Chat.find({
      userId: userResponse.user._id,
      isActive: true,
    }).sort({ lastMessageTime: -1 });

    // Get character details for each chat
    const chatsWithCharacters = await Promise.all(
      chats.map(async (chat) => {
        const character = await Character.findById(chat.characterId);
        return {
          id: chat._id,
          characterId: chat.characterId,
          characterName: character
            ? character.imagePrompt.split(' ').slice(-2).join(' ')
            : 'Unknown',
          characterImage: character ? character.image : '/placeholder.svg',
          characterType: character ? character.characterType : 'realistic',
          messages: chat.messages,
          lastMessage: chat.lastMessage,
          lastMessageTime: chat.lastMessageTime,
          unreadCount: chat.unreadCount,
          isActive: chat.isActive,
          createdAt: chat.createdAt,
          updatedAt: chat.updatedAt,
        };
      })
    );

    return NextResponse.json({
      success: true,
      chats: chatsWithCharacters,
    });
  } catch (error) {
    console.error('Error fetching user chats:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
