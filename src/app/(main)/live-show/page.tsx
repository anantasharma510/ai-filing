'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';

interface Interaction {
  id: string;
  name: string;
  background: string;
}

const interactions: Interaction[] = [
  { id: 'hi', name: 'Hi', background: '/homepage.png' },
  { id: 'body-caress', name: 'Body Caress', background: '/homepage1.png' },
  {
    id: 'playful-tongue',
    name: 'Playful Tongue',
    background: '/homepage2.png',
  },
  { id: 'bouncy-walk', name: 'Bouncy Walk', background: '/homepage3.png' },
  { id: 'slow-turn', name: 'Slow Turn Around', background: '/homepage4.png' },
  { id: 'soft-reveal', name: 'Soft Reveal', background: '/homepage5.png' },
  { id: 'jump', name: 'Jump', background: '/homepage5.png' },
  { id: 'hip-roll', name: 'Hip Roll', background: '/homepage.png' },
  { id: 'sensual-dance', name: 'Sensual Dance', background: '/homepage1.png' },
  {
    id: 'seductive-gaze',
    name: 'Seductive Gaze',
    background: '/homepage2.png',
  },
  { id: 'whisper', name: 'Whisper', background: '/homepage3.png' },
  { id: 'embrace', name: 'Embrace', background: '/homepage4.png' },
];

export default function LiveShowPage() {
  const [api, setApi] = useState<CarouselApi>();
  const [cardInteractions, setCardInteractions] = useState<{
    [key: number]: string;
  }>({});

  // Effect to handle carousel API setup
  useEffect(() => {
    if (!api) return;

    const onSelect = (carouselApi: CarouselApi) => {
      if (!carouselApi) return;
      // Handle carousel selection if needed in the future
    };

    api.on('select', onSelect);
    return () => {
      api.off('select', onSelect);
    };
  }, [api]);

  const handleInteractionClick = (cardIndex: number, interactionId: string) => {
    setCardInteractions((prev) => ({
      ...prev,
      [cardIndex]: interactionId,
    }));
  };

  const getCardInteraction = (cardIndex: number) => {
    return cardInteractions[cardIndex] || interactions[0].id;
  };

  const getCardImage = (cardIndex: number) => {
    const selectedInteractionId = getCardInteraction(cardIndex);
    const selectedInteraction = interactions.find(
      (i) => i.id === selectedInteractionId
    );
    return selectedInteraction?.background || interactions[0].background;
  };

  return (
    <div className='min-h-screen pt-20 bg-prprimary relative flex flex-col items-center w-full'>
      {/* Character name */}

      {/* Vertical Carousel for Multiple Cards */}
      <Carousel
        setApi={setApi}
        className='w-full max-w-md'
        orientation='vertical'
        opts={{
          align: 'start',
          loop: true,
          dragFree: true,
          containScroll: false,
          skipSnaps: true,
        }}
      >
        <CarouselContent className='-mt-4'>
          {interactions.map((interaction, index) => (
            <CarouselItem key={interaction.id} className='pt-4'>
              <div className='w-full aspect-[3/5] relative rounded-xl overflow-hidden bg-black'>
                <Image
                  src={getCardImage(index)}
                  alt={interaction.name}
                  fill
                  priority={index < 3}
                  className='object-cover'
                  sizes='(max-width: 500px) 100vw, 500px'
                />

                {/* Navigation */}
                <div className='absolute top-4 right-4 text-white/70 text-sm bg-black/30 px-2 py-1 rounded-full'>
                  {index + 1} / {interactions.length}
                </div>

                {/* Swipe Hint */}
                <div className='absolute top-4 left-4 text-white/50 text-xs'>
                  Scroll to change
                </div>

                {/* Interaction Buttons on Each Card */}
                <div className='absolute bottom-4 left-0 right-0 px-4'>
                  <div className='flex gap-2 overflow-x-auto py-2 max-w-full'>
                    {interactions.map((btnInteraction) => (
                      <Button
                        key={btnInteraction.id}
                        onClick={() =>
                          handleInteractionClick(index, btnInteraction.id)
                        }
                        className={`flex-shrink-0 text-white px-3 py-1 rounded-lg border transition-all duration-150 text-xs whitespace-nowrap ${
                          getCardInteraction(index) === btnInteraction.id
                            ? 'bg-purple-600 border-purple-500'
                            : 'bg-prshade/20 border-transparent hover:border-white/20'
                        } border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-black`}
                      >
                        {btnInteraction.name}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
