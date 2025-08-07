'use client';

import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw, Home, CreditCard, Shield } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function PaymentFailurePage() {
  const [searchParams, setSearchParams] = useState<{
    error?: string;
  }>({});

  useEffect(() => {
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    setSearchParams({
      error: urlParams.get('error') || undefined,
    });
  }, []);

  return (
    <div className='min-h-screen bg-gradient-to-br from-red-500 via-red-600 to-red-700 flex items-center justify-center p-4'>
      <div className='max-w-2xl w-full'>
        {/* Failure Card */}
        <div className='bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 text-center relative overflow-hidden'>
          {/* Animated Background Elements */}
          <div className='absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none'>
            <div className='absolute top-10 left-10 w-20 h-20 bg-red-200/30 rounded-full animate-pulse'></div>
            <div className='absolute top-20 right-16 w-12 h-12 bg-red-300/40 rounded-full animate-bounce'></div>
            <div className='absolute bottom-16 left-20 w-16 h-16 bg-red-400/20 rounded-full animate-ping'></div>
          </div>

          {/* Failure Icon */}
          <div className='relative z-10 mb-8'>
            <div className='w-24 h-24 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg'>
              <AlertCircle className='w-12 h-12 text-white' />
            </div>
          </div>

          {/* Failure Message */}
          <div className='relative z-10'>
            <h1 className='text-4xl font-bold text-gray-800 mb-4'>
              Payment Failed
            </h1>

            <p className='text-xl text-gray-600 mb-8'>
              We couldn&apos;t process your payment. Don&apos;t worry, this
              happens sometimes!
            </p>

            {/* Error Details */}
            {searchParams.error && (
              <div className='bg-gradient-to-r from-red-50 to-red-100 rounded-2xl p-6 mb-8 border border-red-200'>
                <div className='flex items-center justify-center mb-3'>
                  <AlertCircle className='w-6 h-6 text-red-600 mr-2' />
                  <h3 className='text-lg font-semibold text-red-700'>
                    Error Details
                  </h3>
                </div>
                <p className='text-red-600 text-sm bg-white/80 rounded-lg p-3'>
                  {searchParams.error}
                </p>
              </div>
            )}

            {/* Common Issues */}
            <div className='bg-white/80 rounded-2xl p-6 mb-8'>
              <h3 className='text-lg font-semibold text-gray-800 mb-4'>
                Common reasons for payment failure:
              </h3>
              <div className='space-y-3 text-left'>
                <div className='flex items-center'>
                  <div className='w-2 h-2 bg-red-500 rounded-full mr-3'></div>
                  <span className='text-gray-700'>
                    Insufficient funds in your account
                  </span>
                </div>
                <div className='flex items-center'>
                  <div className='w-2 h-2 bg-red-500 rounded-full mr-3'></div>
                  <span className='text-gray-700'>
                    Card declined by your bank
                  </span>
                </div>
                <div className='flex items-center'>
                  <div className='w-2 h-2 bg-red-500 rounded-full mr-3'></div>
                  <span className='text-gray-700'>
                    Network connectivity issues
                  </span>
                </div>
                <div className='flex items-center'>
                  <div className='w-2 h-2 bg-red-500 rounded-full mr-3'></div>
                  <span className='text-gray-700'>Payment timeout</span>
                </div>
                <div className='flex items-center'>
                  <div className='w-2 h-2 bg-red-500 rounded-full mr-3'></div>
                  <span className='text-gray-700'>
                    Invalid card information
                  </span>
                </div>
              </div>
            </div>

            {/* Security Notice */}
            <div className='bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-8 border border-blue-200'>
              <div className='flex items-center justify-center mb-3'>
                <Shield className='w-6 h-6 text-blue-600 mr-2' />
                <h3 className='text-lg font-semibold text-blue-700'>
                  Security Notice
                </h3>
              </div>
              <p className='text-blue-600 text-sm'>
                Your payment information is secure and encrypted. No charges
                were made to your account.
              </p>
            </div>

            {/* Action Buttons */}
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link href='/payment'>
                <Button className='bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-3 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300'>
                  <RefreshCw className='w-5 h-5 mr-2' />
                  Try Again
                </Button>
              </Link>

              <Link href='/'>
                <Button className='bg-transparent border-2 border-red-600 text-red-600 hover:bg-red-50 px-8 py-3 rounded-xl font-semibold text-lg transition-all duration-300'>
                  <Home className='w-5 h-5 mr-2' />
                  Back to Home
                </Button>
              </Link>
            </div>

            {/* Help Section */}
            <div className='mt-8 pt-6 border-t border-gray-200'>
              <div className='flex items-center justify-center mb-3'>
                <CreditCard className='w-5 h-5 text-gray-500 mr-2' />
                <p className='text-gray-500 text-sm'>
                  Need help? Contact our support team
                </p>
              </div>
              <p className='text-gray-400 text-xs'>
                We&apos;re here to help you complete your purchase
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
