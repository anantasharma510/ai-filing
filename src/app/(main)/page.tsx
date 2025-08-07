'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import CardComponent from './_components/Card';
import PremiumPopup from '@/components/global/PremiumPopup';
import {
  usePersistentState,
  useOneTimePopup,
  useSessionPopup,
} from '@/hooks/usePersistentState';

export default function Home() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [showPremium, setShowPremium] = useSessionPopup(
    'main-page-premium-popup-shown',
    false
  );
  const [searchTerm, setSearchTerm] = useState('');

  const handlePremiumContinue = (plan: 'yearly' | 'weekly') => {
    console.log('Selected plan:', plan);
    setShowPremium(true); // Mark as shown so it never shows again
    // TODO: Implement premium subscription logic
  };

  // Show premium popup once when user enters the website
  useEffect(() => {
    if (session && !showPremium) {
      // Show premium popup after a delay
      const timer = setTimeout(() => {
        setShowPremium(false); // Show the popup (false means not shown yet)
      }, 3000); // 3 second delay

      return () => clearTimeout(timer);
    }
  }, [session, showPremium]);

  return (
    <div className='min-h-screen bg-prprimary pt-20'>
      {/* Centered Tab Navigation */}
      <div className='flex justify-center items-center pt-2 pb-4 lg:pb-6 px-4'>
        <div className='flex space-x-4 lg:space-x-8'>
          <Link href='/'>
            <div className='relative group cursor-pointer'>
              <div className='flex items-center text-white/80 hover:text-white transition-colors py-2'>
                <span className='text-sm lg:text-base font-medium'>
                  Explore
                </span>
              </div>
              {pathname === '/' && (
                <div className='absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full'></div>
              )}
              <div className='absolute bottom-0 left-0 right-0 h-0.5 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity'></div>
            </div>
          </Link>
          <Link href='/my-characters'>
            <div className='relative group cursor-pointer'>
              <div className='flex items-center text-white/80 hover:text-white transition-colors py-2'>
                <span className='text-sm lg:text-base font-medium'>
                  My Characters
                </span>
              </div>
              {pathname === '/my-characters' && (
                <div className='absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full'></div>
              )}
              <div className='absolute bottom-0 left-0 right-0 h-0.5 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity'></div>
            </div>
          </Link>
        </div>
      </div>

      {/* Functional Search Field */}
      <div className='flex justify-center px-4 lg:px-6 mb-6 lg:mb-8'>
        <div className='relative w-full max-w-md'>
          <Search
            className='absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60'
            size={14}
          />
          <input
            type='text'
            placeholder='Search characters...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='w-full pl-9 pr-3 py-2.5 lg:py-3 bg-white/10 border border-white/20 rounded-md text-white placeholder-white/50 focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/40 transition-all duration-200 text-sm lg:text-base'
          />
        </div>
      </div>

      {/* Card Component with Search Filter */}
      <div className='px-4 lg:px-6'>
        <CardComponent searchTerm={searchTerm} />
      </div>

      {/* Popups */}
      <PremiumPopup
        isOpen={!showPremium}
        onClose={() => setShowPremium(true)}
        onContinue={handlePremiumContinue}
      />
    </div>
  );
}
