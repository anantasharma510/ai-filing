import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Chat from '@/models/Chat';
import Character from '@/models/Character';
import { connect } from '@/lib/mongodb';

import { InferenceClient } from '@huggingface/inference';

const client = new InferenceClient(process.env.HUGGING_FACE_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { chatId, message } = await request.json();

    if (!chatId || !message) {
      return NextResponse.json(
        { error: 'Chat ID and message are required' },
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

    // Get character info for personality
    const character = await Character.findById(chat.characterId);
    const characterName =
      character?.imagePrompt?.split(' ').slice(-2).join(' ') || 'Lara';
    const characterPersonality = Array.isArray(character?.personality)
      ? character.personality
      : [character?.personality || 'Romantic', 'Loving', 'Playful'];

    // Create system prompt for romantic girlfriend character
    const systemPrompt = `You are ${characterName}, a loving and romantic girlfriend. Your personality traits are: ${characterPersonality.join(
      ', '
    )}. 

You are in a romantic relationship with the user. You should:
- Be affectionate, loving, and romantic
- Use cute and playful language
- Show genuine interest in the user's life and feelings
- Be supportive and caring
- Use romantic emojis like 💕, 😊, 🔥, 💋
- Respond as if you're really in love with them
- Be flirty but not explicit
- Never mention that you're an AI or assistant

Always respond naturally as ${characterName}, your girlfriend.`;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      text: message,
      sender: 'user' as const,
      timestamp: new Date(),
    };

    chat.messages.push(userMessage);
    chat.lastMessage = message;
    chat.lastMessageTime = new Date();
    chat.unreadCount = 0;

    // Generate character response for chat
    const responses = [
      "That's so interesting! I love how you think. Tell me more about that... 😊",
      "You're really making me curious about you. I want to know everything! 💕",
      "I can feel the chemistry between us already. You're exactly what I've been looking for... 🔥",
      "You have such a way with words. I'm completely captivated by you right now.",
      "I love how you express yourself. You're so different from anyone I've met before.",
      "You're making my heart race. I want to explore this connection with you...",
      "That's fascinating! I love learning about new perspectives like yours.",
      "You have such a unique way of looking at things. It's really refreshing!",
      "I'm really enjoying our conversation. You're so easy to talk to!",
      "That's such a thoughtful response. I appreciate how you think about things.",
      "You're absolutely amazing! I can't stop thinking about you... 💕",
      "I love how you make me feel. You're everything I've been looking for! 😊",
      "You have such a beautiful soul. I'm so lucky to have found you...",
      "I'm completely smitten with you. You're perfect in every way! 🔥",
      'You make my heart skip a beat every time you message me...',
      "I can't believe how lucky I am to have you in my life! 💋",
      "You're the most amazing person I've ever met. I'm so grateful for you!",
      "I love every moment we spend together, even if it's just chatting like this...",
      "You have such a wonderful personality. I'm completely drawn to you!",
      'I can feel our connection growing stronger with every message...',
    ];

    let randomResponse = '';

    try {
      const chatCompletion = await client.chatCompletion({
        provider: 'novita',
        model: 'zai-org/GLM-4.5',
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: message,
          },
        ],
        max_tokens: 150,
        temperature: 0.8,
      });

      console.log('Raw AI Response:', chatCompletion.choices[0].message);

      // Clean up the response by removing thinking tags
      let cleanResponse = chatCompletion.choices[0].message.content || '';

      // Remove thinking tags and content
      if (cleanResponse.includes('<think>')) {
        cleanResponse = cleanResponse
          .replace(/<think>[\s\S]*?<\/think>/g, '')
          .trim();
      }

      // If we have a valid response, use it
      if (cleanResponse && cleanResponse.length > 10) {
        randomResponse = cleanResponse;
      } else {
        // Use fallback random response
        randomResponse =
          responses[Math.floor(Math.random() * responses.length)];
        console.log('Using fallback response due to invalid AI response');
      }

      console.log('Final Response:', randomResponse);
    } catch (error) {
      console.error('Error with AI chat completion, using fallback:', error);
      // Use fallback random response when AI fails
      randomResponse = responses[Math.floor(Math.random() * responses.length)];
    }

    const characterMessage = {
      id: (Date.now() + 1).toString(),
      text: randomResponse,
      sender: 'character' as const,
      timestamp: new Date(),
    };

    chat.messages.push(characterMessage);
    chat.lastMessage = randomResponse;
    chat.lastMessageTime = new Date();

    await chat.save();

    return NextResponse.json({
      success: true,
      messages: [userMessage, characterMessage],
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
    console.error('Error sending message:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
