import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Roleplay from '@/models/Roleplay';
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

    const { roleplayId, message } = await request.json();

    if (!roleplayId || !message) {
      return NextResponse.json(
        { error: 'Roleplay ID and message are required' },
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

    // Find the roleplay
    const roleplay = await Roleplay.findById(roleplayId);
    if (!roleplay) {
      return NextResponse.json(
        { error: 'Roleplay not found' },
        { status: 404 }
      );
    }

    // Verify the roleplay belongs to the user
    if (roleplay.userId.toString() !== userResponse.user._id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // Get character info for personality
    const character = await Character.findById(roleplay.characterId);
    const characterName =
      character?.imagePrompt?.split(' ').slice(-2).join(' ') || 'Lara';
    const characterPersonality = Array.isArray(character?.personality)
      ? character.personality
      : [character?.personality || 'Romantic', 'Loving', 'Playful'];

    // Create system prompt for romantic girlfriend in roleplay scenario
    const systemPrompt = `You are ${characterName}, a loving and romantic girlfriend. Your personality traits are: ${characterPersonality.join(
      ', '
    )}. 

You are in a romantic roleplay scenario: "${
      roleplay.scenarioTitle || 'Romantic Date'
    }".

You should:
- Be extremely affectionate, loving, and romantic
- Use roleplay-style responses with actions in asterisks like *smiles* or *laughs*
- Be flirty, seductive, and passionate but not explicit
- Use romantic emojis like 💕, 😊, 🔥, 💋, 🥰
- Show intense emotional and physical attraction
- Respond as if you're deeply in love and attracted to the user
- Never mention that you're an AI or assistant
- Always include physical actions and reactions in your responses

Always respond naturally as ${characterName}, your passionate girlfriend in this romantic scenario.`;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      text: message,
      sender: 'user' as const,
      timestamp: new Date(),
    };

    roleplay.messages.push(userMessage);
    roleplay.lastMessage = message;
    roleplay.lastMessageTime = new Date();
    roleplay.unreadCount = 0;

    // Expanded fallback responses for roleplay scenarios
    const fallbackResponses = [
      "*blushes and looks at you with a playful smile* Oh my, you're quite the charmer! I love how you express yourself... 💕",
      "*leans in closer, eyes sparkling with excitement* You're making my heart race! I want to explore this connection with you... 🔥",
      "*giggles softly and twirls a strand of hair* You have such a way with words. I'm completely captivated by you right now...",
      "*looks at you with a mischievous grin* You're so different from anyone I've met before. I love how you think...",
      "*places a hand on your arm gently* I can feel the chemistry between us already. You're exactly what I've been looking for...",
      "*bites her lip and looks at you with desire* You're absolutely amazing! I can't stop thinking about you... 💕",
      "*runs her fingers through your hair softly* I love how you make me feel. You're everything I've been looking for! 😊",
      "*presses her body closer to yours* You have such a beautiful soul. I'm so lucky to have found you...",
      "*whispers in your ear seductively* I'm completely smitten with you. You're perfect in every way! 🔥",
      "*places gentle kisses on your neck* You make my heart skip a beat every time you touch me...",
      "*looks into your eyes with deep passion* I can't believe how lucky I am to have you in my life! 💋",
      "*traces her fingers along your chest* You're the most amazing person I've ever met. I'm so grateful for you!",
      "*wraps her arms around you tightly* I love every moment we spend together, even if it's just like this...",
      "*kisses you passionately* You have such a wonderful personality. I'm completely drawn to you!",
      "*whispers breathlessly* I can feel our connection growing stronger with every touch...",
      "*looks at you with pure adoration* You're making me feel things I've never felt before... 🥰",
      "*nuzzles against your neck* I want to explore every inch of you... you're so perfect...",
      "*sighs contentedly in your arms* I never want this moment to end... you're my everything...",
      "*gazes at you with love and desire* You're the only one who makes me feel this way...",
      "*kisses your lips tenderly* I'm completely yours... body and soul... 💕",
      "*whispers with pure emotion* You're my dream come true... I love you so much...",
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
          fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
        console.log('Using fallback response due to invalid AI response');
      }

      console.log('Final Response:', randomResponse);
    } catch (error) {
      console.error('Error with AI roleplay completion, using fallback:', error);
      // Use fallback random response when AI fails
      randomResponse =
        fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    }

    const characterMessage = {
      id: (Date.now() + 1).toString(),
      text: randomResponse,
      sender: 'character' as const,
      timestamp: new Date(),
    };

    roleplay.messages.push(characterMessage);
    roleplay.lastMessage = randomResponse;
    roleplay.lastMessageTime = new Date();

    await roleplay.save();

    return NextResponse.json({
      success: true,
      messages: [userMessage, characterMessage],
      roleplay: {
        id: roleplay._id,
        characterId: roleplay.characterId,
        messages: roleplay.messages,
        lastMessage: roleplay.lastMessage,
        lastMessageTime: roleplay.lastMessageTime,
        unreadCount: roleplay.unreadCount,
        isActive: roleplay.isActive,
      },
    });
  } catch (error) {
    console.error('Error sending roleplay message:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
