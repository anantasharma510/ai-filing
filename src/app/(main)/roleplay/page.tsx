'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  ChevronRight,
  Sparkles,
  Users,
  X,
  ArrowLeft,
  MessageSquare,
  Crown,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Image from 'next/image';
import CookieConsent from '@/components/global/CookieConsent';

interface RoleplayScenario {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  duration: string;
  tags: string[];
}

interface Character {
  id: string;
  name: string;
  age: string | number;
  images: string[];
  description: string;
  tags: string[];
  interactions: string;
  characterType?: 'realistic' | 'fantasy';
  voice?: string;
  scenario?: string;
  openingSentence?: string;
}

const roleplayScenarios: RoleplayScenario[] = [
  {
    id: '1',
    title: 'Romantic Dinner Date',
    description:
      'Experience a romantic evening with candlelight, fine dining, and intimate conversation.',
    image: '/homepage1.png',
    category: 'Romance',
    difficulty: 'easy',
    duration: '30-45 min',
    tags: ['Romantic', 'Intimate', 'Dinner', 'Candlelight'],
  },
  {
    id: '2',
    title: 'Beach Vacation',
    description:
      'Enjoy a tropical getaway with sun, sand, and ocean adventures.',
    image: '/homepage2.png',
    category: 'Adventure',
    difficulty: 'medium',
    duration: '45-60 min',
    tags: ['Beach', 'Tropical', 'Vacation', 'Sunset'],
  },
  {
    id: '3',
    title: 'Office Romance',
    description:
      'Navigate the complexities of workplace relationships and professional boundaries.',
    image: '/homepage3.png',
    category: 'Drama',
    difficulty: 'hard',
    duration: '60-90 min',
    tags: ['Office', 'Professional', 'Drama', 'Workplace'],
  },
  {
    id: '4',
    title: 'Fantasy Adventure',
    description:
      'Embark on a magical journey through enchanted forests and mystical realms.',
    image: '/homepage4.png',
    category: 'Fantasy',
    difficulty: 'medium',
    duration: '45-75 min',
    tags: ['Fantasy', 'Magic', 'Adventure', 'Enchanted'],
  },
  {
    id: '5',
    title: 'High School Sweethearts',
    description:
      'Relive the innocence and excitement of young love in a school setting.',
    image: '/homepage5.png',
    category: 'Romance',
    difficulty: 'easy',
    duration: '30-45 min',
    tags: ['School', 'Young Love', 'Innocent', 'Sweet'],
  },
  {
    id: '6',
    title: 'Mystery Detective',
    description:
      'Solve crimes and uncover secrets in a thrilling detective adventure.',
    image: '/homepage6.png',
    category: 'Mystery',
    difficulty: 'hard',
    duration: '75-90 min',
    tags: ['Mystery', 'Detective', 'Crime', 'Suspense'],
  },
];

export default function RoleplayPage() {
  const [scenarios, setScenarios] = useState<RoleplayScenario[]>([]);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [myCharacters, setMyCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedScenario, setSelectedScenario] =
    useState<RoleplayScenario | null>(null);
  const [showCharacterModal, setShowCharacterModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'my' | 'public'>('public');
  const [startingRoleplay, setStartingRoleplay] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch public characters
      const publicResponse = await fetch('/api/characters/public');
      if (publicResponse.ok) {
        const publicData = await publicResponse.json();
        setCharacters(publicData.characters);
      }

      // Fetch my characters
      const myResponse = await fetch('/api/characters/my-characters');
      if (myResponse.ok) {
        const myData = await myResponse.json();
        // Transform my characters to match the expected structure
        const transformedMyCharacters = (myData.characters || []).map(
          (char: {
            id: string;
            gender: string;
            dob?: string;
            image?: string;
            bio?: string;
            personality?: string;
            characterType?: 'realistic' | 'fantasy';
            voice?: string;
            scenario?: string;
            openingSentence?: string;
          }) => ({
            id: char.id,
            name: `${char.gender === 'female' ? 'Female' : 'Male'} Character`,
            age: char.dob || 'Unknown',
            images: [char.image || '/placeholder.svg'],
            description: char.bio || 'No description available',
            tags: [char.personality || 'Unknown'],
            interactions: '0',
            characterType: char.characterType || 'realistic',
            voice: char.voice,
            scenario: char.scenario,
            openingSentence: char.openingSentence,
          })
        );
        setMyCharacters(transformedMyCharacters);
      }

      // Set scenarios
      setScenarios(roleplayScenarios);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleScenarioSelect = (scenario: RoleplayScenario) => {
    setSelectedScenario(scenario);
    setShowCharacterModal(true);
  };

  const handleCharacterSelect = (character: Character) => {
    if (selectedScenario) {
      startRoleplay(selectedScenario.id, character.id);
    }
  };

  const startRoleplay = async (scenarioId: string, characterId: string) => {
    try {
      setStartingRoleplay(characterId);

      const response = await fetch('/api/roleplay/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ characterId, scenarioId }),
      });

      if (response.ok) {
        toast.success('Roleplay started successfully!');
        router.push('/roleplay-chat');
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || 'Failed to start roleplay');
      }
    } catch (error) {
      console.error('Error starting roleplay:', error);
      toast.error('Failed to start roleplay');
    } finally {
      setStartingRoleplay(null);
      setShowCharacterModal(false);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'hard':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  if (loading) {
    return (
      <div className='min-h-screen pt-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'>
        {/* Background Image with Overlay */}
        <div
          className='absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40'
          style={{
            backgroundImage: 'url(/homepage1.png)',
          }}
        />
        <div className='absolute inset-0 bg-gradient-to-br from-black/70 via-purple-900/50 to-black/70' />

        {/* Content Container */}
        <div className='relative z-10 min-h-screen'>
          <div className='container mx-auto px-4 py-8'>
            <div className='mb-8'>
              <h1 className='text-4xl lg:text-5xl font-bold text-white mb-4'>
                Roleplay Scenarios
              </h1>
              <p className='text-white/80 text-lg lg:text-xl'>
                Choose a scenario and character to start your immersive roleplay
                experience
              </p>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6 max-w-7xl mx-auto px-2 sm:px-0 pb-8'>
              {[...Array(6)].map((_, index) => (
                <Card
                  key={index}
                  className='overflow-hidden border-0 rounded-2xl'
                  style={{ backgroundColor: 'rgba(51, 65, 85, 0.4)' }}
                >
                  <div className='relative h-48 sm:h-56 lg:h-64'>
                    <Skeleton className='w-full h-full' />
                  </div>
                  <CardContent className='p-4'>
                    <Skeleton className='h-4 w-3/4 mb-2' />
                    <Skeleton className='h-3 w-1/2 mb-3' />
                    <Skeleton className='h-3 w-full mb-2' />
                    <Skeleton className='h-3 w-2/3' />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
        <CookieConsent />
      </div>
    );
  }

  return (
    <div className='min-h-screen pt-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'>
      {/* Background Image with Overlay */}
      <div
        className='absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40'
        style={{
          backgroundImage: 'url(/homepage1.png)',
        }}
      />
      <div className='absolute inset-0 bg-gradient-to-br from-black/70 via-purple-900/50 to-black/70' />

      {/* Content Container */}
      <div className='relative z-10 min-h-screen'>
        <div className='container mx-auto px-4 py-8'>
          <div className='mb-8'>
            <h1 className='text-4xl lg:text-5xl font-bold text-white mb-4'>
              Roleplay Scenarios
            </h1>
            <p className='text-white/80 text-lg lg:text-xl'>
              Choose a scenario and character to start your immersive roleplay
              experience
            </p>
          </div>

          {/* Scenarios Grid */}
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto px-2 sm:px-0 pb-8'>
            {scenarios.map((scenario) => (
              <Card
                key={scenario.id}
                className='overflow-hidden group border-0 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105'
                style={{ backgroundColor: 'rgba(51, 65, 85, 0.4)' }}
                onClick={() => handleScenarioSelect(scenario)}
              >
                <div className='relative h-64 lg:h-72 overflow-hidden'>
                  <Image
                    src={scenario.image}
                    alt={scenario.title}
                    fill
                    className='object-cover transition-all duration-300 group-hover:scale-110'
                    sizes='(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw'
                  />

                  {/* Overlay */}
                  <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent' />

                  {/* Difficulty Badge */}
                  <div className='absolute top-3 left-3'>
                    <Badge
                      className={`${getDifficultyColor(
                        scenario.difficulty
                      )} text-xs capitalize`}
                    >
                      {scenario.difficulty}
                    </Badge>
                  </div>

                  {/* Duration Badge */}
                  <div className='absolute top-3 right-3'>
                    <Badge className='bg-purple-500/20 text-purple-300 border-purple-500/30 text-xs'>
                      {scenario.duration}
                    </Badge>
                  </div>
                </div>

                <CardContent className='p-4 lg:p-6'>
                  <div className='space-y-3'>
                    {/* Title and Arrow */}
                    <div className='flex items-center justify-between'>
                      <h3 className='text-white font-bold text-lg lg:text-xl line-clamp-1'>
                        {scenario.title}
                      </h3>
                      <Button
                        size='icon'
                        className='w-8 h-8 lg:w-10 lg:h-10 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 hover:text-purple-200 border border-purple-500/30 hover:border-purple-400/50 transition-all duration-200 rounded-full'
                      >
                        <ChevronRight size={16} className='lg:hidden' />
                        <ChevronRight size={18} className='hidden lg:block' />
                      </Button>
                    </div>

                    {/* Description */}
                    <p className='text-white/80 text-sm lg:text-base line-clamp-2 leading-relaxed'>
                      {scenario.description}
                    </p>

                    {/* Category */}
                    <div className='flex items-center space-x-2'>
                      <Sparkles size={14} className='text-purple-400' />
                      <span className='text-purple-400 text-sm font-medium'>
                        {scenario.category}
                      </span>
                    </div>

                    {/* Tags */}
                    <div className='flex flex-wrap gap-1'>
                      {scenario.tags.slice(0, 3).map((tag, index) => (
                        <Badge
                          key={index}
                          className='text-[10px] lg:text-xs px-2 py-0.5 rounded-full border-0 text-white/70'
                          style={{
                            backgroundColor: 'rgba(100, 116, 139, 0.4)',
                          }}
                        >
                          {tag}
                        </Badge>
                      ))}
                      {scenario.tags.length > 3 && (
                        <Badge className='text-[10px] lg:text-xs px-2 py-0.5 rounded-full border-0 text-white/50'>
                          +{scenario.tags.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Character Selection Modal */}
      {showCharacterModal && selectedScenario && (
        <div className='fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4'>
          <div className='bg-prshade/95 backdrop-blur-sm border border-prshade/30 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden'>
            {/* Modal Header */}
            <div className='p-6 border-b border-prshade/30'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center space-x-4'>
                  <div className='relative w-16 h-16 rounded-xl overflow-hidden'>
                    <Image
                      src={selectedScenario.image}
                      alt={selectedScenario.title}
                      fill
                      className='object-cover'
                    />
                  </div>
                  <div>
                    <h2 className='text-white font-bold text-xl lg:text-2xl'>
                      {selectedScenario.title}
                    </h2>
                    <p className='text-white/70 text-sm lg:text-base mt-1'>
                      {selectedScenario.description}
                    </p>
                  </div>
                </div>
                <Button
                  size='icon'
                  onClick={() => setShowCharacterModal(false)}
                  className='text-white hover:bg-prprimary/20 w-8 h-8 bg-transparent border-0'
                >
                  <X size={18} />
                </Button>
              </div>
            </div>

            {/* Tabs */}
            <div className='p-6 border-b border-prshade/30'>
              <div className='flex bg-prprimary/20 rounded-lg p-1'>
                <button
                  onClick={() => setActiveTab('public')}
                  className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === 'public'
                      ? 'bg-purple-500 text-white shadow-sm'
                      : 'text-white/70 hover:text-white hover:bg-prprimary/30'
                  }`}
                >
                  <Users size={16} />
                  <span>Public Characters</span>
                </button>
                <button
                  onClick={() => setActiveTab('my')}
                  className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === 'my'
                      ? 'bg-purple-500 text-white shadow-sm'
                      : 'text-white/70 hover:text-white hover:bg-prprimary/30'
                  }`}
                >
                  <Crown size={16} />
                  <span>My Characters</span>
                </button>
              </div>
            </div>

            {/* Characters Grid */}
            <div className='p-4 lg:p-6 overflow-y-auto max-h-[60vh]'>
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4'>
                {(activeTab === 'public' ? characters : myCharacters).map(
                  (character) => (
                    <Card
                      key={character.id}
                      className='overflow-hidden group border-0 rounded-xl cursor-pointer transition-all duration-300 hover:scale-105'
                      style={{ backgroundColor: 'rgba(51, 65, 85, 0.4)' }}
                      onClick={() => handleCharacterSelect(character)}
                    >
                      <div className='relative h-40 sm:h-48 overflow-hidden'>
                        <Image
                          src={character.images[0] || '/placeholder.svg'}
                          alt={character.name}
                          fill
                          className='object-cover transition-all duration-300 group-hover:scale-110'
                          sizes='(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw'
                        />
                        <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent' />

                        {/* Character Type Badge */}
                        <div className='absolute top-2 right-2'>
                          <Badge className='bg-black/50 text-white border-white/20 text-xs'>
                            {character.characterType === 'fantasy'
                              ? 'Fantasy'
                              : 'Realistic'}
                          </Badge>
                        </div>
                      </div>

                      <CardContent className='p-3 lg:p-4'>
                        <div className='space-y-2'>
                          <div className='flex items-center justify-between'>
                            <h3 className='text-white font-semibold text-sm lg:text-base truncate'>
                              {character.name}
                            </h3>
                            <span className='text-white/60 text-xs flex-shrink-0 ml-2'>
                              {character.age}
                            </span>
                          </div>

                          <p className='text-white/70 text-xs line-clamp-2 leading-relaxed'>
                            {character.description}
                          </p>

                          <div className='flex items-center justify-between'>
                            <div className='flex flex-wrap gap-1'>
                              {character.tags.slice(0, 2).map((tag, index) => (
                                <Badge
                                  key={index}
                                  className='text-[10px] px-1.5 py-0.5 rounded-full border-0 text-white/60'
                                  style={{
                                    backgroundColor: 'rgba(100, 116, 139, 0.3)',
                                  }}
                                >
                                  {tag}
                                </Badge>
                              ))}
                            </div>

                            <div className='flex items-center space-x-1 text-white/50 text-xs'>
                              <MessageSquare size={12} />
                              <span>{character.interactions}</span>
                            </div>
                          </div>

                          {/* Start Button */}
                          <Button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCharacterSelect(character);
                            }}
                            disabled={startingRoleplay === character.id}
                            className='w-full mt-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-xs py-2 rounded-lg disabled:opacity-50'
                          >
                            {startingRoleplay === character.id ? (
                              <>
                                <div className='animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-2'></div>
                                Starting...
                              </>
                            ) : (
                              <>
                                Start Roleplay
                                <Sparkles size={12} className='ml-1' />
                              </>
                            )}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                )}
              </div>

              {/* Empty State */}
              {(activeTab === 'public' ? characters : myCharacters).length ===
                0 && (
                <div className='text-center py-8'>
                  <div className='w-16 h-16 bg-prprimary/20 rounded-full flex items-center justify-center mx-auto mb-4'>
                    {activeTab === 'public' ? (
                      <Users size={24} className='text-white/60' />
                    ) : (
                      <Crown size={24} className='text-white/60' />
                    )}
                  </div>
                  <h3 className='text-white font-semibold text-lg mb-2'>
                    No {activeTab === 'public' ? 'public' : 'my'} characters
                    found
                  </h3>
                  <p className='text-white/60 text-sm'>
                    {activeTab === 'public'
                      ? 'No public characters available for roleplay'
                      : 'Create your own characters to use in roleplay scenarios'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <CookieConsent />
    </div>
  );
}
