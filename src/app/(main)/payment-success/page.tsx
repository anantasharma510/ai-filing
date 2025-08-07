'use client';

import { Button } from '@/components/ui/button';
import { CheckCircle, Sparkles, Coins, ArrowRight, Home } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function PaymentSuccessPage() {
  const [searchParams, setSearchParams] = useState<{
    coins?: string;
    plan?: string;
  }>({});

  useEffect(() => {
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    setSearchParams({
      coins: urlParams.get('coins') || undefined,
      plan: urlParams.get('plan') || undefined,
    });
  }, []);

  return (
    <div className='min-h-screen bg-gradient-to-br from-emerald-500 via-green-600 to-emerald-700 flex items-center justify-center p-4'>
      <div className='max-w-2xl w-full'>
        {/* Success Card */}
        <div className='bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 text-center relative overflow-hidden'>
          {/* Animated Background Elements */}
          <div className='absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none'>
            <div className='absolute top-10 left-10 w-20 h-20 bg-emerald-200/30 rounded-full animate-pulse'></div>
            <div className='absolute top-20 right-16 w-12 h-12 bg-green-200/40 rounded-full animate-bounce'></div>
            <div className='absolute bottom-16 left-20 w-16 h-16 bg-emerald-300/20 rounded-full animate-ping'></div>
          </div>

          {/* Success Icon */}
          <div className='relative z-10 mb-8'>
            <div className='w-24 h-24 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg'>
              <CheckCircle className='w-12 h-12 text-white' />
            </div>

            {/* Sparkles Animation */}
            <div className='absolute -top-2 -right-2'>
              <Sparkles className='w-6 h-6 text-yellow-400 animate-pulse' />
            </div>
            <div className='absolute -bottom-2 -left-2'>
              <Sparkles className='w-5 h-5 text-yellow-400 animate-pulse delay-300' />
            </div>
          </div>

          {/* Success Message */}
          <div className='relative z-10'>
            <h1 className='text-4xl font-bold text-gray-800 mb-4'>
              Payment Successful!
            </h1>

            <p className='text-xl text-gray-600 mb-8'>
              Welcome to Premium! Your subscription is now active.
            </p>

            {/* Plan Details */}
            {searchParams.plan && (
              <div className='bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-6 mb-8 border border-emerald-200'>
                <div className='flex items-center justify-center mb-4'>
                  <Coins className='w-8 h-8 text-emerald-600 mr-3' />
                  <h3 className='text-2xl font-bold text-emerald-700'>
                    {searchParams.plan === 'monthly' ? 'Monthly' : 'Yearly'}{' '}
                    Plan
                  </h3>
                </div>

                {searchParams.coins && (
                  <div className='text-center'>
                    <p className='text-lg text-gray-700 mb-2'>
                      You&apos;ve received
                    </p>
                    <div className='text-3xl font-bold text-emerald-600 mb-2'>
                      {searchParams.coins} Coins
                    </div>
                    <p className='text-sm text-gray-500'>
                      Start chatting with your favorite characters!
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Benefits List */}
            <div className='bg-white/80 rounded-2xl p-6 mb-8'>
              <h3 className='text-lg font-semibold text-gray-800 mb-4'>
                What you get with Premium:
              </h3>
              <div className='space-y-3 text-left'>
                <div className='flex items-center'>
                  <div className='w-2 h-2 bg-emerald-500 rounded-full mr-3'></div>
                  <span className='text-gray-700'>
                    Unlimited character creation
                  </span>
                </div>
                <div className='flex items-center'>
                  <div className='w-2 h-2 bg-emerald-500 rounded-full mr-3'></div>
                  <span className='text-gray-700'>
                    Premium character access
                  </span>
                </div>
                <div className='flex items-center'>
                  <div className='w-2 h-2 bg-emerald-500 rounded-full mr-3'></div>
                  <span className='text-gray-700'>Advanced chat features</span>
                </div>
                <div className='flex items-center'>
                  <div className='w-2 h-2 bg-emerald-500 rounded-full mr-3'></div>
                  <span className='text-gray-700'>Priority support</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link href='/chat'>
                <Button className='bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-8 py-3 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300'>
                  Start Chatting
                  <ArrowRight className='w-5 h-5 ml-2' />
                </Button>
              </Link>

              <Link href='/'>
                <Button className='bg-transparent border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-3 rounded-xl font-semibold text-lg transition-all duration-300'>
                  <Home className='w-5 h-5 mr-2' />
                  Back to Home
                </Button>
              </Link>
            </div>

            {/* Thank You Message */}
            <div className='mt-8 pt-6 border-t border-gray-200'>
              <p className='text-gray-500 text-sm'>
                Thank you for choosing our platform! 🎉
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
