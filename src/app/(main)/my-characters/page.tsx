'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Plus,
  Star,
  MessageCircle,
  Heart,
  Crown,
  Sparkles,
  User,
  Settings,
  BarChart3,
} from 'lucide-react';
import CookieConsent from '@/components/global/CookieConsent';
import { useRouter } from 'next/navigation';

interface Character {
  id: string;
  imagePrompt: string;
  gender: string;
  image: string;
  voice: string;
  personality: string;
  dob: string;
  bio: string;
  scenario: string;
  openingSentence: string;
  isPublic: boolean;
  characterType: 'realistic' | 'fantasy';
  createdAt: string;
}

const MyCharacter = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/characters/my-characters');

      if (!response.ok) {
        throw new Error('Failed to fetch characters');
      }

      const data = await response.json();

      if (data.success) {
        setCharacters(data.characters);
      } else {
        throw new Error(data.error || 'Failed to fetch characters');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching characters:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCharacter = () => {
    router.push('/create-creator');
  };

  const stats = {
    total: characters.length,
    public: characters.filter((c) => c.isPublic).length,
    private: characters.filter((c) => !c.isPublic).length,
    realistic: characters.filter((c) => c.characterType === 'realistic').length,
    fantasy: characters.filter((c) => c.characterType === 'fantasy').length,
  };

  const getPersonalityDisplay = (personality: string) => {
    const personalityMap: { [key: string]: string } = {
      romantic: 'Romantic • Loving',
      dominant: 'Dominant • Confident',
      submissive: 'Submissive • Gentle',
      playful: 'Playful • Energetic',
      mysterious: 'Mysterious • Enigmatic',
      caring: 'Caring • Nurturing',
    };
    return personalityMap[personality] || personality;
  };

  const getVoiceDisplay = (voice: string) => {
    const voiceMap: { [key: string]: string } = {
      voice1: 'Sweet & Caring',
      voice2: 'Confident & Bold',
      voice3: 'Mysterious & Deep',
      voice4: 'Playful & Energetic',
      voice5: 'Romantic & Soft',
      voice6: 'Dominant & Strong',
    };
    return voiceMap[voice] || voice;
  };

  if (loading) {
    return (
      <div className='min-h-screen bg-prprimary text-white p-4 lg:p-6 xl:p-10'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center py-12'>
            <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4'></div>
            <p className='text-white/70'>Loading your characters...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='min-h-screen bg-prprimary text-white p-4 lg:p-6 xl:p-10'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center py-12'>
            <div className='w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4'>
              <Settings size={40} />
            </div>
            <h3 className='text-white text-lg font-semibold mb-2'>
              Error Loading Characters
            </h3>
            <p className='text-white/60 mb-4'>{error}</p>
            <Button
              onClick={fetchCharacters}
              className='bg-prshade/50 text-white hover:bg-prshade/70'
            >
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-prprimary text-white p-4 lg:p-6 xl:p-10'>
      {/* Header */}
      <div className='max-w-7xl mx-auto'>
        <div className='mb-8 lg:mb-12'>
          <h1 className='text-3xl lg:text-4xl font-bold mb-2'>My Characters</h1>
          <p className='text-gray-400 text-base lg:text-lg'>
            Manage and track your created characters
          </p>
        </div>

        {/* Stats Cards */}
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8'>
          <Card className='bg-prshade/30 border-prshade/50 p-4 lg:p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-white/60 text-sm lg:text-base'>
                  Total Characters
                </p>
                <p className='text-white text-xl lg:text-2xl font-bold'>
                  {stats.total}
                </p>
              </div>
              <div className='w-10 h-10 lg:w-12 lg:h-12 bg-purple-500/20 rounded-lg flex items-center justify-center'>
                <User size={20} className='lg:hidden' />
                <User size={24} className='hidden lg:block' />
              </div>
            </div>
          </Card>

          <Card className='bg-prshade/30 border-prshade/50 p-4 lg:p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-white/60 text-sm lg:text-base'>Public</p>
                <p className='text-green-400 text-xl lg:text-2xl font-bold'>
                  {stats.public}
                </p>
              </div>
              <div className='w-10 h-10 lg:w-12 lg:h-12 bg-green-500/20 rounded-lg flex items-center justify-center'>
                <Star size={20} className='lg:hidden' />
                <Star size={24} className='hidden lg:block' />
              </div>
            </div>
          </Card>

          <Card className='bg-prshade/30 border-prshade/50 p-4 lg:p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-white/60 text-sm lg:text-base'>Realistic</p>
                <p className='text-blue-400 text-xl lg:text-2xl font-bold'>
                  {stats.realistic}
                </p>
              </div>
              <div className='w-10 h-10 lg:w-12 lg:h-12 bg-blue-500/20 rounded-lg flex items-center justify-center'>
                <User size={20} className='lg:hidden' />
                <User size={24} className='hidden lg:block' />
              </div>
            </div>
          </Card>

          <Card className='bg-prshade/30 border-prshade/50 p-4 lg:p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-white/60 text-sm lg:text-base'>Fantasy</p>
                <p className='text-purple-400 text-xl lg:text-2xl font-bold'>
                  {stats.fantasy}
                </p>
              </div>
              <div className='w-10 h-10 lg:w-12 lg:h-12 bg-purple-500/20 rounded-lg flex items-center justify-center'>
                <Sparkles size={20} className='lg:hidden' />
                <Sparkles size={24} className='hidden lg:block' />
              </div>
            </div>
          </Card>
        </div>

        {/* Add New Character Card */}
        <div className='mb-6 lg:mb-8'>
          <Card className='relative overflow-hidden bg-gradient-to-br from-purple-600/20 via-pink-500/20 to-indigo-600/20 border border-purple-500/30 hover:border-purple-400/50 transition-all duration-500 group hover:shadow-2xl hover:shadow-purple-500/20'>
            {/* Animated background elements */}
            <div className='absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
            <div className='absolute -top-4 -right-4 w-24 h-24 bg-purple-500/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700'></div>
            <div className='absolute -bottom-4 -left-4 w-20 h-20 bg-pink-500/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700'></div>

            <div className='relative p-6 lg:p-8 text-center'>
              {/* Icon with animation */}
              <div className='w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300'>
                <Plus size={24} className='lg:hidden text-white' />
                <Plus size={28} className='hidden lg:block text-white' />
              </div>

              <h3 className='text-white text-xl lg:text-2xl font-bold mb-3 group-hover:text-purple-200 transition-colors duration-300'>
                Create New Character
              </h3>

              <p className='text-white/80 text-sm lg:text-base mb-6 leading-relaxed max-w-md mx-auto'>
                Design and bring to life a new AI companion with unique
                personality, voice, and appearance
              </p>

              {/* Feature highlights */}
              <div className='flex flex-wrap justify-center gap-2 mb-6'>
                <Badge className='bg-purple-500/30 text-purple-200 border-purple-400/50 text-xs'>
                  Custom Personality
                </Badge>
                <Badge className='bg-pink-500/30 text-pink-200 border-pink-400/50 text-xs'>
                  AI Voice
                </Badge>
                <Badge className='bg-indigo-500/30 text-indigo-200 border-indigo-400/50 text-xs'>
                  Unique Design
                </Badge>
              </div>

              <Button
                onClick={handleCreateCharacter}
                className='relative overflow-hidden bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary px-8 py-3 text-base font-semibold group-hover:scale-105 transition-all duration-300'
              >
                <span className='relative z-10 flex items-center'>
                  <Plus size={18} className='mr-2' />
                  Create Character
                </span>
                <div className='absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
              </Button>

              {/* Decorative elements */}
              <div className='absolute top-4 right-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300'>
                <Sparkles size={16} className='text-purple-300' />
              </div>
              <div className='absolute bottom-4 left-4 opacity-20 group-hover:opacity-40 transition-opacity duration-300'>
                <Heart size={16} className='text-pink-300' />
              </div>
            </div>
          </Card>
        </div>

        {/* Character Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6'>
          {characters.map((character) => (
            <Card
              key={character.id}
              className='bg-prshade/30 border-prshade/50 overflow-hidden group hover:scale-105 transition-transform duration-300'
            >
              {/* Character Image */}
              <div className='relative h-48 lg:h-56 bg-prshade overflow-hidden'>
                {character.image ? (
                  <img
                    src={character.image}
                    alt='Generated character'
                    className='w-full h-full object-cover'
                  />
                ) : (
                  <div className='w-full h-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center'>
                    <Sparkles size={40} className='text-white opacity-60' />
                  </div>
                )}
                <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent'></div>

                {/* Type Badge */}
                <div className='absolute top-3 right-3'>
                  <Badge className='bg-black/50 text-white border-white/20 flex items-center space-x-1'>
                    {character.characterType === 'fantasy' ? (
                      <Sparkles size={12} />
                    ) : (
                      <User size={12} />
                    )}
                    <span className='text-xs capitalize'>
                      {character.characterType}
                    </span>
                  </Badge>
                </div>

                {/* Public/Private Badge */}
                <div className='absolute bottom-3 left-3'>
                  <Badge
                    className={`${
                      character.isPublic
                        ? 'bg-green-500/20 text-green-400 border-green-500/30'
                        : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                    }`}
                  >
                    {character.isPublic ? 'Public' : 'Private'}
                  </Badge>
                </div>
              </div>

              {/* Character Info */}
              <div className='p-4 lg:p-6'>
                <div className='flex items-start justify-between mb-2'>
                  <h3 className='text-white text-lg lg:text-xl font-bold truncate'>
                    {character.gender === 'female' ? 'Female' : 'Male'}{' '}
                    Character
                  </h3>
                </div>

                <p className='text-white/70 text-sm lg:text-base mb-3 line-clamp-2'>
                  {character.bio}
                </p>

                <p className='text-purple-400 text-xs lg:text-sm font-medium mb-2'>
                  {getPersonalityDisplay(character.personality)}
                </p>

                <p className='text-blue-400 text-xs lg:text-sm font-medium mb-4'>
                  {getVoiceDisplay(character.voice)}
                </p>

                {/* Stats */}
                <div className='flex items-center justify-between text-xs lg:text-sm text-white/60 mb-4'>
                  <div className='text-xs'>
                    Created {new Date(character.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {characters.length === 0 && (
          <div className='text-center py-12 lg:py-16'>
            <div className='w-20 h-20 lg:w-24 lg:h-24 bg-prshade/50 rounded-full flex items-center justify-center mx-auto mb-4'>
              <User size={40} className='lg:hidden' />
              <User size={48} className='hidden lg:block' />
            </div>
            <h3 className='text-white text-lg lg:text-xl font-semibold mb-2'>
              No characters found
            </h3>
            <p className='text-white/60 text-sm lg:text-base mb-6'>
              Create your first character to get started!
            </p>
            <Button
              onClick={handleCreateCharacter}
              className='bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'
            >
              <Plus size={16} className='mr-2' />
              Create Your First Character
            </Button>
          </div>
        )}
      </div>

      <CookieConsent />
    </div>
  );
};

export default MyCharacter;
