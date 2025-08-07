import { NextRequest, NextResponse } from 'next/server';
import Character from '@/models/Character';
import { connect } from '@/lib/mongodb';

export async function GET(request: NextRequest) {
  try {
    await connect();

    // Fetch all public characters
    const characters = await Character.find({ isPublic: true })
      .sort({ createdAt: -1 }) // Most recent first
      .limit(20); // Limit to 20 characters

    const formattedCharacters = characters.map((character) => ({
      id: character._id,
      name: character.imagePrompt.split(' ').slice(-2).join(' '), // Use last 2 words of image prompt as name
      age: character.dob
        ? new Date().getFullYear() - new Date(character.dob).getFullYear()
        : 'Unknown',
      images: [character.image], // Single image for now
      description: character.bio,
      tags: [character.characterType], // Remove personality from tags since it's now separate
      personality: Array.isArray(character.personality)
        ? character.personality
        : [character.personality], // Handle both array and string
      interactions: '1.2k', // Placeholder
      characterType: character.characterType,
      voice: character.voice,
      scenario: character.scenario,
      openingSentence: character.openingSentence,
    }));

    return NextResponse.json({
      success: true,
      characters: formattedCharacters,
    });
  } catch (error) {
    console.error('Error fetching public characters:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
