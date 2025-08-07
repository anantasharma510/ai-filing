import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Chat from '@/models/Chat';
import { connect } from '@/lib/mongodb';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { chatId, imageUrl } = await request.json();

    if (!chatId || !imageUrl) {
      return NextResponse.json(
        { error: 'Chat ID and image URL are required' },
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

    // Find the chat
    const chat = await Chat.findById(chatId);
    if (!chat) {
      return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
    }

    // Verify the chat belongs to the user
    if (chat.userId.toString() !== userResponse.user._id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // Add image URL to unblurred images array if not already present
    if (!chat.unblurredImages.includes(imageUrl)) {
      chat.unblurredImages.push(imageUrl);
      await chat.save();
    }

    return NextResponse.json({
      success: true,
      unblurredImages: chat.unblurredImages,
    });
  } catch (error) {
    console.error('Error updating unblurred images:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
