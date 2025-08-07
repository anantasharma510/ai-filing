'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { ArrowLeft, Check, Settings } from 'lucide-react';

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
];

const AppLanguage = () => {
  const { data: session } = useSession();
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isLoading, setIsLoading] = useState(false);

  const handleLanguageSelect = (languageCode: string) => {
    setSelectedLanguage(languageCode);
  };

  const handleSave = async () => {
    setIsLoading(true);

    try {
      // TODO: Implement actual language update API call
      console.log('Updating app language to:', selectedLanguage);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Show success message or redirect
      console.log('App language updated successfully');
    } catch (error) {
      console.error('Error updating app language:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-prprimary p-4 lg:p-6'>
      <div className='max-w-2xl mx-auto space-y-6 lg:space-y-8'>
        {/* Header */}
        <div className='flex items-center space-x-4'>
          <Link href='/profile'>
            <Button
              size='icon'
              className='text-white hover:bg-white/20 w-10 h-10 rounded-lg border border-white/20 hover:border-white/40 transition-all duration-200 bg-transparent border-0 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-prprimary'
            >
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <div>
            <h1 className='text-white text-2xl lg:text-3xl font-bold'>
              App Language
            </h1>
            <p className='text-white/60 text-sm lg:text-base'>
              Choose your preferred language for the app interface
            </p>
          </div>
        </div>

        {/* Language Selection */}
        <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
          <div className='space-y-4'>
            <div className='flex items-center space-x-2 mb-6'>
              <Settings size={20} className='text-purple-400' />
              <h2 className='text-white text-lg font-semibold'>
                Select Interface Language
              </h2>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
              {languages.map((language) => (
                <Button
                  key={language.code}
                  onClick={() => handleLanguageSelect(language.code)}
                  className={`p-4 h-auto flex items-center justify-between text-left border-2 transition-all duration-200 ${
                    selectedLanguage === language.code
                      ? 'bg-purple-600/20 border-purple-500 text-white'
                      : 'bg-prshade/50 border-prshade text-white hover:bg-prshade/70 hover:border-purple-400/50'
                  } border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary`}
                >
                  <div className='flex items-center space-x-3'>
                    <span className='text-2xl'>{language.flag}</span>
                    <div>
                      <div className='font-medium'>{language.name}</div>
                      <div className='text-sm opacity-70'>
                        {language.nativeName}
                      </div>
                    </div>
                  </div>
                  {selectedLanguage === language.code && (
                    <Check size={20} className='text-purple-400' />
                  )}
                </Button>
              ))}
            </div>

            {/* Current Selection Info */}
            <div className='mt-6 p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg'>
              <div className='flex items-center space-x-3'>
                <span className='text-2xl'>
                  {
                    languages.find((lang) => lang.code === selectedLanguage)
                      ?.flag
                  }
                </span>
                <div>
                  <div className='text-white font-medium'>
                    Selected:{' '}
                    {
                      languages.find((lang) => lang.code === selectedLanguage)
                        ?.name
                    }
                  </div>
                  <div className='text-white/60 text-sm'>
                    App interface will be displayed in this language
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className='flex space-x-4 pt-6'>
              <Link href='/profile' className='flex-1'>
                <Button
                  type='button'
                  variant='outline'
                  className='w-full border-prshade text-white hover:bg-prshade/20 bg-transparent focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'
                >
                  Cancel
                </Button>
              </Link>
              <Button
                onClick={handleSave}
                disabled={isLoading}
                className='flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'
              >
                {isLoading ? (
                  <div className='flex items-center space-x-2'>
                    <div className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin'></div>
                    <span>Saving...</span>
                  </div>
                ) : (
                  <span>Save Language</span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppLanguage;
