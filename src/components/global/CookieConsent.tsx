'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

/**
 * Renders a cookie consent banner that can be dismissed.
 */
export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <div className='fixed bottom-4 right-4 bg-prshade text-white p-6 rounded-xl shadow-2xl max-w-sm z-50'>
      <button
        onClick={() => setIsVisible(false)}
        className='absolute top-3 right-3 text-gray-400 hover:text-white'
        aria-label='Close cookie consent'
      >
        <X className='w-5 h-5' />
      </button>
      <p className='text-sm mb-4'>
        We use cookies to enhance your experience, analyze site traffic and
        deliver personalized content. Read our{' '}
        <Link href='#' className='text-purple-400 hover:underline'>
          Cookie Policy
        </Link>
      </p>
      <div className='flex gap-3'>
        <Button
          variant='outline'
          onClick={() => setIsVisible(false)}
          className='flex-1 border-gray-600  text-prprimary'
        >
          Reject
        </Button>
        <Button
          onClick={() => setIsVisible(false)}
          className='flex-1 bg-gradient-to-r from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white font-semibold'
        >
          Accept
        </Button>
      </div>
    </div>
  );
}
