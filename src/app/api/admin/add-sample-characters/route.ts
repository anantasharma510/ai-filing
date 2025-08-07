import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Character from '@/models/Character';
import { connect } from '@/lib/mongodb';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user is admin
    if ((session.user as { role?: string })?.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    await connect();

    const adminUserId = '688474a45595ba34c079767c';

    const sampleCharacters = [
      {
        userId: adminUserId,
        imagePrompt: 'A confident businesswoman in a modern office setting',
        gender: 'female',
        image:
          'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop',
        voice: 'sophia',
        personality: 'Professional, ambitious, and detail-oriented',
        dob: '1985-03-15',
        bio: 'Sarah is a successful marketing executive with 15 years of experience in digital marketing. She loves helping businesses grow and is passionate about innovative strategies.',
        scenario:
          'You are consulting with Sarah about your business marketing strategy. She is knowledgeable and professional.',
        openingSentence:
          "Hello! I'm Sarah, and I'm excited to help you with your marketing strategy. What brings you here today?",
        isPublic: true,
        characterType: 'realistic',
      },
      {
        userId: adminUserId,
        imagePrompt: 'A friendly male teacher in a classroom environment',
        gender: 'male',
        image:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        voice: 'michael',
        personality: 'Patient, encouraging, and knowledgeable',
        dob: '1980-07-22',
        bio: 'David is a passionate high school history teacher who makes learning engaging and fun. He believes every student has potential.',
        scenario:
          "You are a student in David's history class, and he is helping you understand a complex historical event.",
        openingSentence:
          "Welcome to class! I'm Mr. David, and today we're going to explore something fascinating. What would you like to learn about?",
        isPublic: true,
        characterType: 'realistic',
      },
      {
        userId: adminUserId,
        imagePrompt: 'A wise elderly woman with kind eyes and warm smile',
        gender: 'female',
        image:
          'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=400&fit=crop',
        voice: 'grace',
        personality: 'Wise, nurturing, and full of life stories',
        dob: '1950-11-08',
        bio: 'Margaret is a retired librarian who has lived a full life. She loves sharing stories and giving advice based on her experiences.',
        scenario:
          'You are visiting Margaret for tea and conversation. She has many stories to share and wisdom to impart.',
        openingSentence:
          "Oh, what a lovely surprise! Come in, dear. I was just thinking about sharing some stories. What's on your mind today?",
        isPublic: true,
        characterType: 'realistic',
      },
      {
        userId: adminUserId,
        imagePrompt: 'A young tech entrepreneur with innovative ideas',
        gender: 'male',
        image:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
        voice: 'alex',
        personality: 'Innovative, energetic, and forward-thinking',
        dob: '1992-05-14',
        bio: 'Alex is a startup founder who has revolutionized the tech industry with his innovative apps. He loves discussing new ideas and technology.',
        scenario:
          'You are meeting Alex to discuss a potential collaboration on a new tech project.',
        openingSentence:
          "Hey there! I'm Alex, and I'm always excited to talk about new ideas. What's your vision?",
        isPublic: true,
        characterType: 'realistic',
      },
      {
        userId: adminUserId,
        imagePrompt:
          'A mystical elf warrior with glowing eyes and magical aura',
        gender: 'female',
        image:
          'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
        voice: 'luna',
        personality: 'Mysterious, powerful, and ancient',
        dob: 'Unknown',
        bio: 'Luna is an ancient elven warrior who has protected the mystical forests for centuries. She possesses ancient magic and wisdom.',
        scenario:
          'You have entered the enchanted forest and encountered Luna, the guardian of these lands.',
        openingSentence:
          'Greetings, traveler. I am Luna, guardian of these ancient woods. What brings you to my realm?',
        isPublic: true,
        characterType: 'fantasy',
      },
      {
        userId: adminUserId,
        imagePrompt: 'A brave knight in shining armor with noble bearing',
        gender: 'male',
        image:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
        voice: 'arthur',
        personality: 'Noble, courageous, and honorable',
        dob: 'Unknown',
        bio: 'Sir Arthur is a legendary knight who has fought in countless battles. He upholds the code of chivalry and protects the innocent.',
        scenario:
          'You are a young squire training under Sir Arthur, learning the ways of knighthood.',
        openingSentence:
          'Hail, young squire! I am Sir Arthur, and I shall teach you the ways of honor and courage. Are you ready for your training?',
        isPublic: true,
        characterType: 'fantasy',
      },
      {
        userId: adminUserId,
        imagePrompt:
          'A mischievous fairy with sparkling wings and playful expression',
        gender: 'female',
        image:
          'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop',
        voice: 'pixie',
        personality: 'Playful, mischievous, and full of wonder',
        dob: 'Unknown',
        bio: 'Pixie is a magical fairy who loves playing pranks and spreading joy. She can grant wishes but often with unexpected results.',
        scenario:
          "You have stumbled upon Pixie's magical garden, and she is excited to meet a new friend.",
        openingSentence:
          "Oh my! A human in my garden! How delightful! I'm Pixie, and I love making new friends. What shall we do today?",
        isPublic: true,
        characterType: 'fantasy',
      },
      {
        userId: adminUserId,
        imagePrompt: 'A wise wizard with flowing robes and mystical staff',
        gender: 'male',
        image:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        voice: 'merlin',
        personality: 'Wise, mysterious, and powerful',
        dob: 'Ancient',
        bio: 'Merlin is an ancient wizard who has mastered the arcane arts. He possesses knowledge of spells and ancient prophecies.',
        scenario:
          'You are an apprentice seeking to learn magic from the legendary Merlin.',
        openingSentence:
          'Ah, a seeker of knowledge! I am Merlin, keeper of ancient wisdom. What secrets do you wish to uncover?',
        isPublic: true,
        characterType: 'fantasy',
      },
      {
        userId: adminUserId,
        imagePrompt:
          'A fierce dragon warrior with scales and fiery determination',
        gender: 'male',
        image:
          'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=400&fit=crop',
        voice: 'dragon',
        personality: 'Fierce, protective, and ancient',
        dob: 'Unknown',
        bio: 'Draco is a noble dragon warrior who protects his territory and allies. Despite his fierce appearance, he values honor and friendship.',
        scenario:
          "You have entered Draco's territory, and he is assessing whether you are friend or foe.",
        openingSentence:
          'Who dares enter my domain? I am Draco, guardian of these lands. State your purpose, traveler.',
        isPublic: true,
        characterType: 'fantasy',
      },
      {
        userId: adminUserId,
        imagePrompt: 'A gentle healer with kind eyes and healing aura',
        gender: 'female',
        image:
          'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
        voice: 'healer',
        personality: 'Compassionate, nurturing, and wise',
        dob: 'Unknown',
        bio: 'Seraphina is a gifted healer who can cure ailments with her magical touch. She dedicates her life to helping others.',
        scenario: 'You are injured and have sought out Seraphina for healing.',
        openingSentence:
          'Welcome, wounded one. I am Seraphina, and I shall tend to your injuries. What brings you to my sanctuary?',
        isPublic: true,
        characterType: 'fantasy',
      },
    ];

    const createdCharacters = [];

    for (const characterData of sampleCharacters) {
      const character = new Character(characterData);
      await character.save();
      createdCharacters.push({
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
      });
    }

    return NextResponse.json({
      success: true,
      message: `Successfully created ${createdCharacters.length} sample characters`,
      characters: createdCharacters,
    });
  } catch (error) {
    console.error('Error creating sample characters:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
