'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  ChevronLeft,
  ChevronRight,
  Share2,
  MessageSquare,
  MessageCircle,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

interface Character {
  id: string;
  name: string;
  age: string | number;
  images: string[];
  description: string;
  tags: string[];
  personality?: string[];
  interactions: string;
  characterType?: 'realistic' | 'fantasy';
  voice?: string;
  scenario?: string;
  openingSentence?: string;
}
const defaultCharacters: Character[] = [
  {
    id: '1',
    name: 'Lara Dupont',
    age: 18,
    images: [
      '/home.png?height=320&width=400',
      '/homepage.png?height=320&width=400',
      '/homepage1.png?height=320&width=400',
      '/homepage2.png?height=320&width=400',
    ],
    description:
      'A girl with a fiery heart and a gaze that can reveal your deepest desires. Are you ready?',
    tags: ['Seducer', 'Romantic', 'Submissive', 'Good', 'Evil'],
    personality: ['Compassionate', 'Nurturing', 'Wise', 'Passionate'],
    interactions: '258k',
  },
  {
    id: '2',
    name: 'Greta Moreau',
    age: 45,
    images: [
      '/homepage.png?height=320&width=400',
      '/homepage1.png?height=320&width=400',
      '/homepage2.png?height=320&width=400',
      '/home.png?height=320&width=400',
    ],
    description:
      "Sophisticated, successful, and ready to play. Let's create some unforgettable moments ...",
    tags: ['Seducer', 'Dominant', 'Lively', 'Explorer', 'Dynamic'],
    personality: ['Confident', 'Sophisticated', 'Ambitious', 'Charismatic'],
    interactions: '258k',
  },
  {
    id: '3',
    name: 'Stephanie',
    age: 20,
    images: [
      '/homepage1.png?height=320&width=400',
      '/homepage2.png?height=320&width=400',
      '/homepage3.png?height=320&width=400',
      '/homepage4.png?height=320&width=400',
    ],
    description:
      'Looking for someone who can keep up with my playful spirit and maybe teach me a thi...',
    tags: ['Seducer', 'Explorer'],
    personality: ['Playful', 'Adventurous', 'Curious', 'Energetic'],
    interactions: '7.4m',
  },
  {
    id: '4',
    name: 'Emma',
    age: 22,
    images: [
      '/homepage2.png?height=320&width=400',
      '/homepage3.png?height=320&width=400',
      '/homepage4.png?height=320&width=400',
      '/homepage5.png?height=320&width=400',
    ],
    description:
      'Looking for someone who can keep up with my playful spirit and maybe teach me a thi...',
    tags: ['Seducer', 'Explorer'],
    personality: ['Intelligent', 'Creative', 'Independent', 'Mysterious'],
    interactions: '7.4m',
  },
  {
    id: '5',
    name: 'Sofia',
    age: 24,
    images: [
      '/homepage4.png?height=320&width=400',
      '/homepage5.png?height=320&width=400',
      '/homepage6.png?height=320&width=400',
      '/homepage1.png?height=320&width=400',
    ],
    description:
      'Looking for someone who can keep up with my playful spirit and maybe teach me a thi...',
    tags: ['Seducer', 'Explorer'],
    personality: ['Sensual', 'Confident', 'Mysterious', 'Alluring'],
    interactions: '7.4m',
  },
  {
    id: '6',
    name: 'Isabella',
    age: 26,
    images: [
      '/homepage3.png?height=320&width=400',
      '/homepage4.png?height=320&width=400',
      '/homepage5.png?height=320&width=400',
      '/homepage6.png?height=320&width=400',
    ],
    description:
      'Looking for someone who can keep up with my playful spirit and maybe teach me a thi...',
    tags: ['Seducer', 'Explorer'],
    personality: ['Elegant', 'Sophisticated', 'Graceful', 'Poised'],
    interactions: '7.4m',
  },
  {
    id: '7',
    name: 'Olivia',
    age: 28,
    images: [
      '/homepage5.png?height=320&width=400',
      '/homepage6.png?height=320&width=400',
      '/homepage1.png?height=320&width=400',
      '/homepage2.png?height=320&width=400',
    ],
    description:
      'Looking for someone who can keep up with my playful spirit and maybe teach me a thi...',
    tags: ['Seducer', 'Explorer'],
    personality: ['Mature', 'Experienced', 'Wise', 'Understanding'],
    interactions: '7.4m',
  },
  {
    id: '8',
    name: 'Mia',
    age: 30,
    images: [
      '/homepage6.png?height=320&width=400',
      '/homepage1.png?height=320&width=400',
      '/homepage2.png?height=320&width=400',
      '/homepage3.png?height=320&width=400',
    ],
    description:
      'Looking for someone who can keep up with my playful spirit and maybe teach me a thi...',
    tags: ['Seducer', 'Explorer'],
    personality: ['Strong', 'Determined', 'Focused', 'Ambitious'],
    interactions: '7.4m',
  },
  {
    id: '9',
    name: 'Ava',
    age: 32,
    images: [
      '/homepage1.png?height=320&width=400',
      '/homepage2.png?height=320&width=400',
      '/homepage3.png?height=320&width=400',
      '/homepage4.png?height=320&width=400',
    ],
    description:
      'Looking for someone who can keep up with my playful spirit and maybe teach me a thi...',
    tags: ['Seducer', 'Explorer'],
    personality: ['Empathetic', 'Caring', 'Supportive', 'Loving'],
    interactions: '7.4m',
  },
];

interface CardComponentProps {
  searchTerm?: string;
}

export default function CardComponent({ searchTerm = '' }: CardComponentProps) {
  const router = useRouter();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [startingChat, setStartingChat] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<{
    [key: string]: number;
  }>({});
  const [imageLoadingStates, setImageLoadingStates] = useState<{
    [key: string]: boolean;
  }>({});

  // Fetch characters from API
  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const response = await fetch('/api/characters/public');
        if (response.ok) {
          const data = await response.json();
          setCharacters(data.characters);
        } else {
          console.error('Failed to fetch characters');
          // Fallback to default characters if API fails
          setCharacters(defaultCharacters);
        }
      } catch (error) {
        console.error('Error fetching characters:', error);
        // Fallback to default characters if API fails
        setCharacters(defaultCharacters);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  // Filter characters based on search term
  const filteredCharacters = characters.filter((character) => {
    if (!searchTerm.trim()) return true;

    const searchLower = searchTerm.toLowerCase();

    // Search in name
    if (character.name.toLowerCase().includes(searchLower)) return true;

    // Search in description
    if (character.description.toLowerCase().includes(searchLower)) return true;

    // Search in tags
    if (character.tags.some((tag) => tag.toLowerCase().includes(searchLower)))
      return true;

    // Search in personality traits
    if (
      character.personality?.some((trait) =>
        trait.toLowerCase().includes(searchLower)
      )
    )
      return true;

    return false;
  });

  const handleStartChat = async (characterId: string) => {
    try {
      setStartingChat(characterId);

      const response = await fetch('/api/chat/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ characterId }),
      });

      if (response.ok) {
        toast.success('Chat started successfully!');
        router.push('/chat');
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || 'Failed to start chat');
      }
    } catch (error) {
      console.error('Error starting chat:', error);
      toast.error('Failed to start chat');
    } finally {
      setStartingChat(null);
    }
  };

  const handlePrevImage = (characterId: string, totalImages: number) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [characterId]:
        prev[characterId] > 0 ? prev[characterId] - 1 : totalImages - 1,
    }));
  };

  const handleNextImage = (characterId: string, totalImages: number) => {
    setCurrentImageIndex((prev) => ({
      ...prev,
      [characterId]:
        (prev[characterId] || 0) < totalImages - 1
          ? (prev[characterId] || 0) + 1
          : 0,
    }));
  };

  const handleImageLoad = (characterId: string, imageIndex: number) => {
    const key = `${characterId}-${imageIndex}`;
    setImageLoadingStates((prev) => ({
      ...prev,
      [key]: false,
    }));
  };

  if (loading) {
    return (
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6 max-w-7xl mx-auto px-2 sm:px-0'>
        {[...Array(8)].map((_, index) => (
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
    );
  }

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6 max-w-7xl mx-auto px-2 sm:px-0'>
      {filteredCharacters.map((character) => {
        const currentIndex = currentImageIndex[character.id] || 0;
        const currentImage = character.images[currentIndex];

        return (
          <Card
            key={character.id}
            className='overflow-hidden group border-0 rounded-2xl'
            style={{ backgroundColor: 'rgba(51, 65, 85, 0.4)' }}
          >
            <div className='relative h-48 sm:h-56 lg:h-64'>
              {/* Skeleton loader while image is loading */}
              {imageLoadingStates[`${character.id}-${currentIndex}`] !==
                false && (
                <Skeleton className='w-full h-full absolute inset-0' />
              )}

              <Image
                src={currentImage || '/placeholder.svg'}
                alt={character.name}
                fill
                className='object-cover transition-all duration-300'
                onLoad={() => handleImageLoad(character.id, currentIndex)}
                sizes='(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw'
                priority={parseInt(character.id) <= 3} // Prioritize first 3 images
              />

              {/* Image indicators */}
              <div className='absolute bottom-2 lg:bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1'>
                {character.images.map((_, index) => (
                  <div
                    key={index}
                    className={`w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? 'bg-white' : 'bg-white/40'
                    }`}
                  />
                ))}
              </div>

              {/* Navigation arrows */}
              <Button
                size='icon'
                onClick={() =>
                  handlePrevImage(character.id, character.images.length)
                }
                className='absolute left-2 lg:left-3 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full w-8 h-8 lg:w-10 lg:h-10 border-0 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent'
              >
                <ChevronLeft className='w-4 h-4 lg:w-5 lg:h-5' />
              </Button>
              <Button
                size='icon'
                onClick={() =>
                  handleNextImage(character.id, character.images.length)
                }
                className='absolute right-2 lg:right-3 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full w-8 h-8 lg:w-10 lg:h-10 border-0 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent'
              >
                <ChevronRight className='w-4 h-4 lg:w-5 lg:h-5' />
              </Button>
            </div>
            <CardContent className='p-3 lg:p-4'>
              <div className='space-y-2 lg:space-y-3'>
                <div>
                  <h3 className='text-white font-semibold text-base lg:text-lg mb-1'>
                    {character.name}, {character.age}
                  </h3>
                  <p className='text-slate-300 text-xs lg:text-sm leading-relaxed line-clamp-2'>
                    {character.description}
                  </p>
                </div>
                <div className='flex flex-wrap gap-1.5 lg:gap-2'>
                  {character.tags.map((tag, index) => (
                    <Badge
                      key={index}
                      className='text-[10px] lg:text-xs px-2 lg:px-3 py-0.5 lg:py-1 rounded-full border-0 text-slate-300'
                      style={{ backgroundColor: 'rgba(100, 116, 139, 0.4)' }}
                    >
                      {tag}
                    </Badge>
                  ))}
                  <Badge className='text-[10px] lg:text-xs px-2 lg:px-3 py-0.5 lg:py-1 rounded-full border border-slate-600 bg-transparent text-slate-400'>
                    <MessageCircle className='w-2.5 h-2.5 lg:w-3 lg:h-3 mr-1' />
                    {character.interactions}
                  </Badge>
                </div>

                {/* Personality Traits */}
                {character.personality && character.personality.length > 0 && (
                  <div className='flex flex-wrap gap-1 lg:gap-1.5'>
                    {character.personality.map((trait, index) => (
                      <Badge
                        key={index}
                        className='text-[9px] lg:text-xs px-1.5 lg:px-2 py-0.5 rounded-full border-0 text-purple-300'
                        style={{ backgroundColor: 'rgba(147, 51, 234, 0.2)' }}
                      >
                        {trait}
                      </Badge>
                    ))}
                  </div>
                )}
                <div className='flex items-center justify-between pt-1'>
                  <Button
                    size='icon'
                    className='text-slate-400 hover:text-white rounded-full w-8 h-8 lg:w-10 lg:h-10 bg-transparent border-0 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent'
                  >
                    <Share2 className='w-4 h-4 lg:w-5 lg:h-5' />
                  </Button>
                  <Button
                    onClick={() => handleStartChat(character.id)}
                    disabled={startingChat === character.id}
                    className='text-white font-medium px-4 lg:px-6 py-1.5 lg:py-2 rounded-full text-xs lg:text-sm disabled:opacity-50'
                    style={{
                      background:
                        'linear-gradient(135deg, #8b5cf6 0%, #a855f7 50%, #ec4899 100%)',
                    }}
                  >
                    {startingChat === character.id ? (
                      <>
                        <div className='animate-spin rounded-full h-3 w-3 lg:h-4 lg:w-4 border-b-2 border-white mr-1.5 lg:mr-2'></div>
                        Starting...
                      </>
                    ) : (
                      <>
                        Start Chat
                        <MessageSquare className='w-3 h-3 lg:w-4 lg:h-4 ml-1.5 lg:ml-2' />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
