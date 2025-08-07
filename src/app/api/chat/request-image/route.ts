import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Chat from '@/models/Chat';
import Character from '@/models/Character';
import { connect } from '@/lib/mongodb';
import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { chatId } = await request.json();

    if (!chatId) {
      return NextResponse.json(
        { error: 'Chat ID is required' },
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

    // Get character info
    const character = await Character.findById(chat.characterId);
    const characterName = character?.name || 'Character';

    // Use the provided Unsplash image URL
    const originalImageUrl =
      'https://images.unsplash.com/photo-1497818875354-a68df22da828';

    // Upload image to Cloudinary
    let cloudinaryUrl = originalImageUrl;
    try {
      const uploadResult = await cloudinary.uploader.upload(originalImageUrl, {
        folder: 'chat-images',
        public_id: `chat_${Date.now()}`,
        transformation: [
          { width: 800, height: 600, crop: 'fill' },
          { quality: 'auto' },
        ],
      });
      cloudinaryUrl = uploadResult.secure_url;
    } catch (error) {
      console.error('Failed to upload to Cloudinary:', error);
      // Continue with original URL if Cloudinary fails
    }

    // Random text responses for image requests
    const imageResponses = [
      "Here's a beautiful picture for you! 💕",
      'I thought you might like this image! 😊',
      'Look what I found for you! ✨',
      'This reminded me of you! 🌟',
      'I hope you like this picture! 💖',
      "Here's something special for you! 🎀",
      'I wanted to share this with you! 💫',
      'This image made me think of you! 🌸',
      'I hope this brings you joy! 💝',
      "Here's a little something for you! 🎁",
    ];

    const randomText =
      imageResponses[Math.floor(Math.random() * imageResponses.length)];

    // Create image message
    const imageMessage = {
      id: Date.now().toString(),
      text: randomText,
      sender: 'character' as const,
      timestamp: new Date(),
      image: cloudinaryUrl,
      isImageRequest: true,
    };

    // Add message to chat
    chat.messages.push(imageMessage);
    chat.lastMessage = 'Generated an image';
    chat.lastMessageTime = new Date();

    await chat.save();

    return NextResponse.json({
      success: true,
      message: imageMessage,
      chat: {
        id: chat._id,
        characterId: chat.characterId,
        messages: chat.messages,
        lastMessage: chat.lastMessage,
        lastMessageTime: chat.lastMessageTime,
        unreadCount: chat.unreadCount,
        isActive: chat.isActive,
      },
    });
  } catch (error) {
    console.error('Error requesting image:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
