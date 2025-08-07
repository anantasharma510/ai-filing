'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import PremiumPopup from '@/components/global/PremiumPopup';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Star,
  Sparkles,
  User,
  Coins,
} from 'lucide-react';

// Character Type Selection Modal
function CharacterTypeModal({
  isOpen,

  onSelect,
}: {
  isOpen: boolean;

  onSelect: (type: 'realistic' | 'fantasy') => void;
}) {
  if (!isOpen) return null;

  return (
    <div className='w-full inset-0  backdrop-blur-sm z-50 flex items-center justify-center p-4 '>
      <div className='bg-prprimary border border-prshade/20 rounded-2xl p-6 lg:p-8 max-w-4xl w-full shadow-2xl'>
        <div className='flex items-center justify-between mb-4 lg:mb-6'>
          <h2 className='text-xl lg:text-2xl font-bold text-white'>
            Choose Character Type
          </h2>
        </div>

        <p className='text-gray-300 mb-6 lg:mb-8 text-center text-sm lg:text-base'>
          What type of character would you like to create?
        </p>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6'>
          {/* Realistic Character Option */}
          <div className='relative group cursor-pointer overflow-hidden rounded-xl'>
            <div className='relative h-64 lg:h-80 overflow-hidden'>
              {/* Background Image */}
              <Image
                src='/homepage.png'
                alt='Realistic Character'
                fill
                className='object-cover transition-transform duration-500 group-hover:scale-110'
                sizes='(max-width: 1024px) 100vw, 50vw'
                priority
              />
              {/* Black overlay */}
              <div className='absolute inset-0 bg-black/50'></div>
              {/* Gradient overlay for better text readability */}
              <div className='absolute inset-0 bg-gradient-to-t from-prprimary via-transparent to-transparent'></div>

              {/* Content */}
              <div className='absolute inset-0 flex flex-col justify-end p-6'>
                <div className='flex items-center space-x-3 mb-3'>
                  <div className='w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center'>
                    <User size={24} className='text-white' />
                  </div>
                  <div>
                    <h3 className='text-white text-xl font-bold'>Realistic</h3>
                    <p className='text-white/80 text-sm'>
                      Real-world inspired characters
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className='space-y-2 mb-4'>
                  <div className='flex items-center space-x-2'>
                    <div className='w-2 h-2 bg-blue-400 rounded-full'></div>
                    <span className='text-white/90 text-sm'>
                      Human-like appearance
                    </span>
                  </div>
                  <div className='flex items-center space-x-2'>
                    <div className='w-2 h-2 bg-blue-400 rounded-full'></div>
                    <span className='text-white/90 text-sm'>
                      Relatable personalities
                    </span>
                  </div>
                  <div className='flex items-center space-x-2'>
                    <div className='w-2 h-2 bg-blue-400 rounded-full'></div>
                    <span className='text-white/90 text-sm'>
                      Everyday scenarios
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Click overlay */}
            <div
              className='absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center'
              onClick={() => onSelect('realistic')}
            >
              <div className='bg-white/20 backdrop-blur-sm rounded-full p-4'>
                <ArrowRight size={24} className='text-white' />
              </div>
            </div>
          </div>

          {/* Fantasy Character Option */}
          <div className='relative group cursor-pointer overflow-hidden rounded-xl'>
            <div className='relative h-64 lg:h-80 overflow-hidden'>
              {/* Background Image */}
              <Image
                src='/homepage2.png'
                alt='Fantasy Character'
                fill
                className='object-cover transition-transform duration-500 group-hover:scale-110'
                sizes='(max-width: 1024px) 100vw, 50vw'
                priority
              />
              {/* Black overlay */}
              <div className='absolute inset-0 bg-black/50'></div>
              {/* Gradient overlay for better text readability */}
              <div className='absolute inset-0 bg-gradient-to-t from-prprimary via-transparent to-transparent'></div>

              {/* Content */}
              <div className='absolute inset-0 flex flex-col justify-end p-6'>
                <div className='flex items-center space-x-3 mb-3'>
                  <div className='w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center'>
                    <Sparkles size={24} className='text-white' />
                  </div>
                  <div>
                    <h3 className='text-white text-xl font-bold'>Fantasy</h3>
                    <p className='text-white/80 text-sm'>
                      Magical beings & creatures
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className='space-y-2 mb-4'>
                  <div className='flex items-center space-x-2'>
                    <div className='w-2 h-2 bg-purple-400 rounded-full'></div>
                    <span className='text-white/90 text-sm'>
                      Magical abilities
                    </span>
                  </div>
                  <div className='flex items-center space-x-2'>
                    <div className='w-2 h-2 bg-purple-400 rounded-full'></div>
                    <span className='text-white/90 text-sm'>
                      Unique appearances
                    </span>
                  </div>
                  <div className='flex items-center space-x-2'>
                    <div className='w-2 h-2 bg-purple-400 rounded-full'></div>
                    <span className='text-white/90 text-sm'>
                      Fantasy worlds
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Click overlay */}
            <div
              className='absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center'
              onClick={() => onSelect('fantasy')}
            >
              <div className='bg-white/20 backdrop-blur-sm rounded-full p-4'>
                <ArrowRight size={24} className='text-white' />
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className='mt-6 lg:mt-8 text-center'>
          <p className='text-white/60 text-sm'>
            Click on either option to start creating your character
          </p>
        </div>
      </div>
    </div>
  );
}

// Multi-step Form Component
function CreateCharacterForm({
  characterType,
  onClose,
}: {
  characterType: 'realistic' | 'fantasy';
  onClose: () => void;
}) {
  const router = useRouter();
  const { update: updateSession } = useSession();
  const [currentStep, setCurrentStep] = useState(1);
  const [configSettings, setConfigSettings] = useState({
    realisticCharacterCost: 100,
    animeCharacterCost: 150,
  });
  const [loadingConfig, setLoadingConfig] = useState(true);

  // Fetch config settings on component mount
  useEffect(() => {
    const fetchConfigSettings = async () => {
      try {
        const response = await fetch('/api/character-costs');
        if (response.ok) {
          const data = await response.json();
          setConfigSettings({
            realisticCharacterCost: data.costs.realisticCharacterCost,
            animeCharacterCost: data.costs.animeCharacterCost,
          });
        } else {
          console.error('Failed to fetch character costs');
        }
      } catch (error) {
        console.error('Error fetching character costs:', error);
      } finally {
        setLoadingConfig(false);
      }
    };

    fetchConfigSettings();
  }, []);

  const [formData, setFormData] = useState({
    imagePrompt: '',
    gender: '',
    voice: '',
    personality: '',
    birthday: '',
    bio: '',
    scenario: '',
    openingSentence: '',
  });
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const [showPremiumPopup, setShowPremiumPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const voices = [
    { id: 'voice1', name: 'Sweet & Caring', sample: '🎵' },
    { id: 'voice2', name: 'Confident & Bold', sample: '🎵' },
    { id: 'voice3', name: 'Mysterious & Deep', sample: '🎵' },
    { id: 'voice4', name: 'Playful & Energetic', sample: '🎵' },
    { id: 'voice5', name: 'Romantic & Soft', sample: '🎵' },
    { id: 'voice6', name: 'Dominant & Strong', sample: '🎵' },
  ];

  const personalities = [
    {
      id: 'romantic',
      name: 'Romantic',
      icon: '💕',
      description: 'Loving and affectionate',
    },
    {
      id: 'dominant',
      name: 'Dominant',
      icon: '👑',
      description: 'Confident and in control',
    },
    {
      id: 'submissive',
      name: 'Submissive',
      icon: '🌸',
      description: 'Gentle and yielding',
    },
    {
      id: 'playful',
      name: 'Playful',
      icon: '🎮',
      description: 'Fun and energetic',
    },
    {
      id: 'mysterious',
      name: 'Mysterious',
      icon: '🌙',
      description: 'Enigmatic and intriguing',
    },
    {
      id: 'caring',
      name: 'Caring',
      icon: '🤗',
      description: 'Nurturing and supportive',
    },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const generateImage = async (prompt: string) => {
    try {
      setIsGeneratingImage(true);
      setImageError(null);
      console.log('Generating image with prompt:', prompt);

      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      if (!response.ok) {
        const errorData = await response.json();
        console.error('API Error:', errorData);
        throw new Error(
          errorData.error || `HTTP error! status: ${response.status}`
        );
      }

      const result = await response.json();
      console.log('Image generation result:', result);

      if (result.success && result.image) {
        console.log('Setting generated image');
        setGeneratedImage(result.image);
      } else {
        console.error('No image data in result:', result);
        throw new Error('No image data received from API');
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'An error occurred';
      console.error('Error generating image:', err);
      setImageError(errorMessage);

      // Set fallback image when generation fails
      setGeneratedImage(
        'https://cdn.goenhance.ai/user/2024/07/19/c0c1400b-abc2-4541-a849-a7e4f361d28d_0.jpg'
      );

      // Show a more user-friendly message instead of an error toast
      toast.info('Using default image due to generation issues');
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 6) {
      // If moving to step 2 and we have an image prompt, generate the image
      if (currentStep === 1 && formData.imagePrompt.trim()) {
        generateImage(formData.imagePrompt);
      }
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);

      // Validate required fields
      const requiredFields = {
        imagePrompt: formData.imagePrompt,
        gender: formData.gender,
        voice: formData.voice,
        personality: formData.personality,
        birthday: formData.birthday,
        bio: formData.bio,
        scenario: formData.scenario,
        openingSentence: formData.openingSentence,
      };

      const missingFields = Object.entries(requiredFields)
        .filter(([key, value]) => !value || value.trim() === '')
        .map(([key]) => key);

      if (missingFields.length > 0) {
        toast.error(
          `Please fill in all required fields: ${missingFields.join(', ')}`
        );
        return;
      }

      if (!generatedImage) {
        toast.error('Please generate an image for your character first');
        return;
      }

      // Prepare character data
      const characterData = {
        imagePrompt: formData.imagePrompt,
        gender: formData.gender,
        image: generatedImage,
        voice: formData.voice,
        personality: formData.personality,
        dob: formData.birthday,
        bio: formData.bio,
        scenario: formData.scenario,
        openingSentence: formData.openingSentence,
        isPublic: false, // Default to private
        characterType: characterType,
        coinCost:
          characterType === 'realistic'
            ? configSettings.realisticCharacterCost
            : configSettings.animeCharacterCost,
      };

      console.log('Submitting character data:', characterData);

      // Save character to database
      const response = await fetch('/api/characters/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(characterData),
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      if (!response.ok) {
        const errorData = await response.json();

        if (
          response.status === 402 &&
          errorData.error === 'Insufficient coins'
        ) {
          // Show premium popup for insufficient coins
          setShowPremiumPopup(true);
          return;
        }

        throw new Error(
          `Failed to create character: ${response.status} ${
            errorData.error || 'Unknown error'
          }`
        );
      }

      const result = await response.json();
      console.log('Response result:', result);

      if (result.success) {
        console.log('Character created successfully:', result.character);

        // Update session to reflect new coin count
        await updateSession();

        toast.success(
          `Character created successfully! ${result.coinsDeducted} coins deducted. Remaining: ${result.remainingCoins} coins.`
        );
        onClose();
        router.push('/my-characters');
      } else {
        throw new Error(result.error || 'Failed to create character');
      }
    } catch (error) {
      console.error('Error creating character:', error);
      toast.error(
        `Error creating character: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePremiumContinue = (plan: 'yearly' | 'weekly') => {
    console.log('Selected plan:', plan);
    setShowPremiumPopup(false);
    // TODO: Implement premium subscription logic
    toast.info('Premium subscription feature coming soon!');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className='space-y-4 lg:space-y-6'>
            <div>
              <h3 className='text-white text-lg lg:text-xl font-semibold mb-2'>
                Step 1: Basic Information
              </h3>
              <p className='text-white/70 text-sm'>
                Let&apos;s start with the basics
              </p>
            </div>

            <div className='space-y-4'>
              <div>
                <label className='text-white font-medium mb-2 block'>
                  Image Prompt
                </label>
                <Textarea
                  placeholder="Describe how your character should look (e.g., 'A beautiful woman with long brown hair, green eyes, wearing a red dress')"
                  value={formData.imagePrompt}
                  onChange={(e) =>
                    handleInputChange('imagePrompt', e.target.value)
                  }
                  className='bg-prshade/50 border-prshade text-white placeholder-white/50'
                  rows={3}
                />
              </div>

              <div>
                <label className='text-white font-medium mb-2 block'>
                  Gender
                </label>
                <div className='flex space-x-3'>
                  <Button
                    variant={
                      formData.gender === 'female' ? 'default' : 'outline'
                    }
                    onClick={() => handleInputChange('gender', 'female')}
                    className={`flex-1 ${
                      formData.gender === 'female'
                        ? 'bg-white text-prprimary hover:bg-white/90'
                        : 'bg-prshade/50 border-prshade text-white hover:bg-prshade/70'
                    }`}
                  >
                    Female
                  </Button>
                  <Button
                    variant={formData.gender === 'male' ? 'default' : 'outline'}
                    onClick={() => handleInputChange('gender', 'male')}
                    className={`flex-1 ${
                      formData.gender === 'male'
                        ? 'bg-white text-prprimary hover:bg-white/90'
                        : 'bg-prshade/50 border-prshade text-white hover:bg-prshade/70'
                    }`}
                  >
                    Male
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className='space-y-4 lg:space-y-6'>
            <div>
              <h3 className='text-white text-lg lg:text-xl font-semibold mb-2'>
                Step 2: Generated Image
              </h3>
              <p className='text-white/70 text-sm'>
                Here&apos;s your character based on your prompt
              </p>
            </div>

            <div className='bg-prshade/30 rounded-xl p-4 lg:p-6 border-2 border-dashed border-prshade/50'>
              {isGeneratingImage ? (
                <div className='aspect-square bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg flex items-center justify-center'>
                  <div className='text-center text-white'>
                    <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4'></div>
                    <p className='text-base lg:text-lg font-medium'>
                      Generating Image...
                    </p>
                    <p className='text-xs lg:text-sm opacity-70'>
                      This may take a few moments
                    </p>
                  </div>
                </div>
              ) : generatedImage ? (
                <div className='space-y-4'>
                  <div className='aspect-square rounded-lg overflow-hidden'>
                    <img
                      src={generatedImage}
                      alt='Generated character'
                      className='w-full h-full object-cover'
                    />
                  </div>
                  <div className='flex space-x-3'>
                    <Button
                      onClick={() => generateImage(formData.imagePrompt)}
                      disabled={isGeneratingImage}
                      className='flex-1 bg-prshade/50 border-prshade text-white hover:bg-prshade/70'
                    >
                      {isGeneratingImage ? 'Generating...' : 'Regenerate Image'}
                    </Button>
                    <Button
                      onClick={() => setCurrentStep(1)}
                      variant='outline'
                      className='flex-1 bg-transparent border-prshade text-white hover:bg-prshade/20'
                    >
                      Edit Prompt
                    </Button>
                  </div>
                </div>
              ) : (
                <div className='aspect-square bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg flex items-center justify-center'>
                  <div className='text-center text-white'>
                    <Sparkles
                      size={40}
                      className='mx-auto mb-3 opacity-60 lg:hidden'
                    />
                    <Sparkles
                      size={48}
                      className='mx-auto mb-4 opacity-60 hidden lg:block'
                    />
                    <p className='text-base lg:text-lg font-medium'>
                      No Image Generated
                    </p>
                    <p className='text-xs lg:text-sm opacity-70'>
                      Go back to step 1 to add a prompt
                    </p>
                    <Button
                      onClick={() => setCurrentStep(1)}
                      className='mt-4 bg-prshade/50 border-prshade text-white hover:bg-prshade/70'
                    >
                      Back to Step 1
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {imageError && (
              <div className='p-4 bg-red-500/20 border border-red-500/30 rounded-lg'>
                <p className='text-red-300 text-sm'>{imageError}</p>
              </div>
            )}
          </div>
        );

      case 3:
        return (
          <div className='space-y-4 lg:space-y-6'>
            <div>
              <h3 className='text-white text-lg lg:text-xl font-semibold mb-2'>
                Step 3: Voice Selection
              </h3>
              <p className='text-white/70 text-sm'>
                Choose the perfect voice for your character
              </p>
            </div>

            <div className='grid grid-cols-1 gap-3'>
              {voices.map((voice) => (
                <div
                  key={voice.id}
                  className={`p-3 lg:p-4 rounded-xl cursor-pointer transition-all duration-200 border-2 ${
                    formData.voice === voice.id
                      ? 'bg-prshade border-white'
                      : 'bg-prshade/50 border-transparent hover:bg-prshade/70'
                  }`}
                  onClick={() => handleInputChange('voice', voice.id)}
                >
                  <div className='flex items-center space-x-3'>
                    <div className='text-xl lg:text-2xl'>{voice.sample}</div>
                    <div>
                      <div className='text-white font-medium text-sm lg:text-base'>
                        {voice.name}
                      </div>
                      <div className='text-white/60 text-xs lg:text-sm'>
                        Tap to preview
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className='space-y-4 lg:space-y-6'>
            <div>
              <h3 className='text-white text-lg lg:text-xl font-semibold mb-2'>
                Step 4: Personality
              </h3>
              <p className='text-white/70 text-sm'>
                Define your character&apos;s personality
              </p>
            </div>

            <div className='grid grid-cols-1 gap-3'>
              {personalities.map((personality) => (
                <div
                  key={personality.id}
                  className={`p-3 lg:p-4 rounded-xl cursor-pointer transition-all duration-200 border-2 ${
                    formData.personality === personality.id
                      ? 'bg-prshade border-white'
                      : 'bg-prshade/50 border-transparent hover:bg-prshade/70'
                  }`}
                  onClick={() =>
                    handleInputChange('personality', personality.id)
                  }
                >
                  <div className='flex items-center space-x-3'>
                    <div className='text-xl lg:text-2xl'>
                      {personality.icon}
                    </div>
                    <div>
                      <div className='text-white font-medium text-sm lg:text-base'>
                        {personality.name}
                      </div>
                      <div className='text-white/60 text-xs lg:text-sm'>
                        {personality.description}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className='space-y-4 lg:space-y-6'>
            <div>
              <h3 className='text-white text-lg lg:text-xl font-semibold mb-2'>
                Step 5: Personal Information
              </h3>
              <p className='text-white/70 text-sm'>Add the final details</p>
            </div>

            <div className='space-y-4'>
              <div>
                <label className='text-white font-medium mb-2 block'>
                  Birthday
                </label>
                <Input
                  type='date'
                  value={formData.birthday}
                  onChange={(e) =>
                    handleInputChange('birthday', e.target.value)
                  }
                  className='bg-prshade/50 border-prshade text-white'
                />
              </div>

              <div>
                <label className='text-white font-medium mb-2 block'>Bio</label>
                <Textarea
                  placeholder='Write a short bio for your character...'
                  value={formData.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  className='bg-prshade/50 border-prshade text-white placeholder-white/50'
                  rows={2}
                />
              </div>

              <div>
                <label className='text-white font-medium mb-2 block'>
                  Scenario
                </label>
                <Textarea
                  placeholder='Describe the scenario or setting for your character...'
                  value={formData.scenario}
                  onChange={(e) =>
                    handleInputChange('scenario', e.target.value)
                  }
                  className='bg-prshade/50 border-prshade text-white placeholder-white/50'
                  rows={2}
                />
              </div>

              <div>
                <label className='text-white font-medium mb-2 block'>
                  Opening Sentence
                </label>
                <Textarea
                  placeholder='The first message your character will send...'
                  value={formData.openingSentence}
                  onChange={(e) =>
                    handleInputChange('openingSentence', e.target.value)
                  }
                  className='bg-prshade/50 border-prshade text-white placeholder-white/50'
                  rows={2}
                />
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className='space-y-4 lg:space-y-6'>
            <div>
              <h3 className='text-white text-lg lg:text-xl font-semibold mb-2'>
                Step 6: Summary
              </h3>
              <p className='text-white/70 text-sm'>
                Review your character before creating
              </p>
            </div>

            {/* Character Preview with Generated Image */}
            <div className='relative h-48 lg:h-64 rounded-xl overflow-hidden'>
              {generatedImage ? (
                <img
                  src={generatedImage}
                  alt='Generated character'
                  className='w-full h-full object-cover'
                />
              ) : (
                <Image
                  src={
                    characterType === 'realistic'
                      ? '/homepage.png'
                      : '/homepage2.png'
                  }
                  alt={`${characterType} character preview`}
                  fill
                  className='object-cover'
                  sizes='(max-width: 1024px) 100vw, 448px'
                />
              )}
              {/* Black overlay */}
              <div className='absolute inset-0 bg-black/50'></div>
              {/* Gradient overlay */}
              <div className='absolute inset-0 bg-gradient-to-t from-prprimary via-transparent to-transparent'></div>

              {/* Character Info Overlay */}
              <div className='absolute inset-0 flex flex-col justify-end p-4 lg:p-6'>
                <div className='flex items-center space-x-3 mb-3'>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      characterType === 'realistic'
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500'
                        : 'bg-gradient-to-r from-purple-500 to-pink-500'
                    }`}
                  >
                    {characterType === 'realistic' ? (
                      <User size={20} className='text-white' />
                    ) : (
                      <Sparkles size={20} className='text-white' />
                    )}
                  </div>
                  <div>
                    <h4 className='text-white text-lg font-bold capitalize'>
                      {characterType} Character
                    </h4>
                    <p className='text-white/80 text-sm'>Ready to be created</p>
                  </div>
                </div>
              </div>
            </div>

            <div className='bg-prshade/30 rounded-xl p-4 lg:p-6 space-y-4'>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4 text-sm'>
                <div>
                  <span className='text-white/60'>Type:</span>
                  <span className='text-white ml-2 capitalize'>
                    {characterType}
                  </span>
                </div>
                <div>
                  <span className='text-white/60'>Gender:</span>
                  <span className='text-white ml-2 capitalize'>
                    {formData.gender || 'Not selected'}
                  </span>
                </div>
                <div>
                  <span className='text-white/60'>Personality:</span>
                  <span className='text-white ml-2 capitalize'>
                    {formData.personality}
                  </span>
                </div>
                <div>
                  <span className='text-white/60'>Voice:</span>
                  <span className='text-white ml-2'>
                    {voices.find((v) => v.id === formData.voice)?.name}
                  </span>
                </div>
              </div>

              <div className='border-t border-prshade/50 pt-4'>
                <div className='text-white/60 text-sm mb-2'>Bio:</div>
                <div className='text-white text-sm'>{formData.bio}</div>
              </div>
            </div>

            <div className='bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-xl p-4'>
              <div className='flex items-center space-x-2 text-yellow-400 mb-2'>
                <Star size={18} className='lg:hidden' />
                <Star size={20} className='hidden lg:block' />
                <span className='font-medium text-sm lg:text-base'>
                  Add to Public Library
                </span>
              </div>
              <p className='text-white/70 text-xs lg:text-sm'>
                Share your character with the community for{' '}
                {configSettings.realisticCharacterCost} coins
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Show loading while config is being fetched
  if (loadingConfig) {
    return (
      <div className='fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4'>
        <div className='bg-prprimary rounded-2xl w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] flex flex-col shadow-2xl'>
          <div className='flex items-center justify-center h-full'>
            <div className='text-center'>
              <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4'></div>
              <p className='text-white'>Loading character creation costs...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4'>
      <div className='bg-prprimary rounded-2xl w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] flex flex-col shadow-2xl'>
        {/* Header - Fixed */}
        <div className='flex-shrink-0 bg-prprimary border-b border-prshade/20 p-4 sm:p-6 rounded-t-2xl'>
          <div className='flex items-center justify-between mb-3 sm:mb-4'>
            <div>
              <h2 className='text-white text-lg sm:text-xl font-bold'>
                Create {characterType === 'realistic' ? 'Realistic' : 'Fantasy'}{' '}
                Character
              </h2>
              <p className='text-white/60 text-xs sm:text-sm'>
                Step {currentStep} of 6
              </p>
            </div>
            <Button
              size='icon'
              onClick={onClose}
              className='text-white hover:bg-white/20 w-8 h-8 sm:w-10 sm:h-10 bg-transparent border-0 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-prprimary'
            >
              <X size={18} className='sm:hidden' />
              <X size={20} className='hidden sm:block' />
            </Button>
          </div>

          {/* Progress Bar */}
          <div className='w-full bg-prshade/30 rounded-full h-2'>
            <div
              className='bg-gradient-to-r from-purple-400 to-pink-400 h-2 rounded-full transition-all duration-300'
              style={{ width: `${(currentStep / 6) * 100}%` }}
            />
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className='flex-1 overflow-y-auto p-4 sm:p-6'>{renderStep()}</div>

        {/* Footer - Fixed */}
        <div className='flex-shrink-0 bg-prprimary border-t border-prshade/20 p-4 sm:p-6 rounded-b-2xl'>
          <div className='flex justify-between items-center'>
            <Button
              onClick={prevStep}
              disabled={currentStep === 1}
              className='border-prshade text-white hover:bg-prshade/20 disabled:opacity-50 text-sm sm:text-base px-3 sm:px-4 bg-transparent border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'
            >
              <ArrowLeft size={14} className='mr-1 sm:mr-2 sm:hidden' />
              <ArrowLeft size={16} className='mr-2 hidden sm:block' />
              <span className='hidden sm:inline'>Previous</span>
              <span className='sm:hidden'>Prev</span>
            </Button>

            {currentStep === 6 ? (
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className='bg-gradient-to-r from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white px-4 sm:px-8 text-sm sm:text-base'
              >
                {isSubmitting ? (
                  <>
                    <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2'></div>
                    <span className='hidden sm:inline'>Creating...</span>
                    <span className='sm:hidden'>Creating...</span>
                  </>
                ) : (
                  <>
                    <Star size={14} className='mr-1 sm:mr-2 sm:hidden' />
                    <Star size={16} className='mr-2 hidden sm:block' />
                    <span className='hidden sm:inline flex items-center'>
                      Create Character (
                      {characterType === 'realistic'
                        ? configSettings.realisticCharacterCost
                        : configSettings.animeCharacterCost}{' '}
                      <Coins size={14} className='ml-1' />)
                    </span>
                    <span className='sm:hidden flex items-center'>
                      Create (
                      {characterType === 'realistic'
                        ? configSettings.realisticCharacterCost
                        : configSettings.animeCharacterCost}
                      <Coins size={14} className='ml-1' />)
                    </span>
                  </>
                )}
              </Button>
            ) : (
              <Button
                onClick={nextStep}
                className='bg-gradient-to-r from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white px-4 sm:px-8 text-sm sm:text-base'
              >
                <span className='hidden sm:inline'>Continue</span>
                <span className='sm:hidden'>Next</span>
                <ArrowRight size={14} className='ml-1 sm:ml-2 sm:hidden' />
                <ArrowRight size={16} className='ml-2 hidden sm:block' />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Premium Popup */}
      <PremiumPopup
        isOpen={showPremiumPopup}
        onClose={() => setShowPremiumPopup(false)}
        onContinue={handlePremiumContinue}
      />
    </div>
  );
}

export default function CreateCreatorPage() {
  const [showTypeModal, setShowTypeModal] = useState(true);
  const [selectedType, setSelectedType] = useState<
    'realistic' | 'fantasy' | null
  >(null);
  const [showForm, setShowForm] = useState(false);

  const handleTypeSelect = (type: 'realistic' | 'fantasy') => {
    setSelectedType(type);
    setShowTypeModal(false);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedType(null);
    setShowTypeModal(true);
  };

  return (
    <div className='min-h-screen pt-20 bg-prprimary text-white  flex flex-col items-center'>
      <CharacterTypeModal isOpen={showTypeModal} onSelect={handleTypeSelect} />

      {showForm && selectedType && (
        <CreateCharacterForm
          characterType={selectedType}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}
