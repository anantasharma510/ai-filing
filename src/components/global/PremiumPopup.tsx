'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { X, Crown, Sparkles, Heart, Star, Coins } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface PremiumPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onContinue: (plan: 'yearly' | 'weekly') => void;
}

interface PricingData {
  monthlyPrice: number;
  yearlyPrice: number;
  monthlyCoins: number;
  yearlyCoins: number;
}

const PremiumPopup: React.FC<PremiumPopupProps> = ({
  isOpen,
  onClose,
  onContinue,
}) => {
  const router = useRouter();
  const [pricingData, setPricingData] = useState<PricingData | null>(null);
  const [loading, setLoading] = useState(true);

  // Background images for the slider
  const backgroundImages = [
    '/homepage.png',
    '/homepage1.png',
    '/homepage2.png',
    '/homepage3.png',
    '/homepage4.png',
    '/homepage5.png',
    '/homepage6.png',
  ];

  const [selectedPlan, setSelectedPlan] = useState<'yearly' | 'weekly'>(
    'yearly'
  );
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageLoadingStates, setImageLoadingStates] = useState<boolean[]>(
    backgroundImages.map(() => true)
  );

  // Fetch pricing data
  useEffect(() => {
    const fetchPricingData = async () => {
      try {
        const response = await fetch('/api/config-settings/pricing');
        if (response.ok) {
          const data = await response.json();
          setPricingData(data);
        } else {
          console.error('Failed to fetch pricing data');
        }
      } catch (error) {
        console.error('Error fetching pricing data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (isOpen) {
      fetchPricingData();
    }
  }, [isOpen]);

  // Handle image load completion
  const handleImageLoad = (index: number) => {
    setImageLoadingStates((prev) => {
      const newStates = [...prev];
      newStates[index] = false;
      return newStates;
    });
  };

  // Auto-slide background images
  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) =>
        prev === backgroundImages.length - 1 ? 0 : prev + 1
      );
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [isOpen, backgroundImages.length]);

  // Close popup when pressing Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when popup is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Handle backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    // Only close if clicking the backdrop itself, not the popup content
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Handle continue button click
  const handleContinue = () => {
    onClose(); // Close the popup
    // Navigate to payment page with selected plan
    const planParam = selectedPlan === 'yearly' ? 'yearly' : 'monthly';
    router.push(`/payment?plan=${planParam}`);
  };

  // Calculate yearly savings
  const yearlySavings = pricingData
    ? (pricingData.monthlyPrice * 12 - pricingData.yearlyPrice).toFixed(2)
    : '0.00';

  return (
    <div
      className='fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex items-center justify-center p-4 transition-opacity duration-300'
      onClick={handleBackdropClick}
      aria-label='Close popup by clicking outside'
    >
      <div
        className='bg-prprimary rounded-2xl max-w-md w-full max-h-[90vh] relative shadow-2xl transform transition-all duration-300 scale-100 overflow-hidden flex flex-col'
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside popup
      >
        {/* Background Image Slider */}
        <div className='relative h-32 sm:h-40 md:h-48 overflow-hidden flex-shrink-0'>
          {backgroundImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {/* Skeleton loader while image is loading */}
              {imageLoadingStates[index] && (
                <Skeleton className='w-full h-full absolute inset-0' />
              )}

              <Image
                src={image}
                alt={`Premium background ${index + 1}`}
                fill
                className='object-cover'
                priority={index === 0} // Prioritize first image
                onLoad={() => handleImageLoad(index)}
                sizes='(max-width: 640px) 100vw, (max-width: 768px) 100vw, 448px'
              />

              {/* Black overlay */}
              <div className='absolute inset-0 bg-black/50'></div>
            </div>
          ))}

          {/* Gradient overlay for better text readability */}
          <div className='absolute inset-0 bg-gradient-to-t from-prprimary via-transparent to-transparent'></div>

          {/* Header content over background */}
          <div className='relative z-10 p-4 sm:p-6 pb-4'>
            {/* Enhanced Close Button */}
            <Button
              size='icon'
              onClick={onClose}
              className='absolute top-3 right-3 text-white hover:bg-white/20 active:bg-white/30 w-8 h-8 lg:w-10 lg:h-10 rounded-lg border border-white/20 hover:border-white/40 transition-all duration-200 z-10 bg-black/30 backdrop-blur-sm border-0 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-prprimary'
              aria-label='Close popup'
            >
              <X size={18} strokeWidth={2} className='lg:hidden' />
              <X size={20} strokeWidth={2} className='hidden lg:block' />
            </Button>

            {/* Premium Badge */}
            <div className='flex justify-center mb-4'>
              <div className='bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full font-bold text-sm flex items-center space-x-2'>
                <Crown size={16} />
                <span>PREMIUM</span>
                <Sparkles size={16} />
              </div>
            </div>

            {/* Title */}
            <h2 className='text-white text-xl sm:text-2xl font-bold text-center mb-2'>
              Unlock Premium Features
            </h2>
            <p className='text-white/80 text-center text-xs sm:text-sm'>
              Experience the full potential of Fling
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className='p-4 sm:p-6 pt-4 flex-1 overflow-y-auto'>
          {/* Features List */}
          <div className='space-y-3 sm:space-y-4 mb-4 sm:mb-6'>
            <div className='flex items-center space-x-3'>
              <div className='w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center'>
                <Heart size={16} className='text-white' />
              </div>
              <div>
                <span className='text-white font-medium'>
                  Receive photos & videos
                </span>
                <p className='text-white/60 text-xs'>
                  Get exclusive content from creators
                </p>
              </div>
            </div>
            <div className='flex items-center space-x-3'>
              <div className='w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center'>
                <Star size={16} className='text-white' />
              </div>
              <div>
                <span className='text-white font-medium'>
                  Send gifts and get closer
                </span>
                <p className='text-white/60 text-xs'>
                  Build deeper connections
                </p>
              </div>
            </div>
            <div className='flex items-center space-x-3'>
              <div className='w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center'>
                <Sparkles size={16} className='text-white' />
              </div>
              <div>
                <span className='text-white font-medium'>
                  Unlimited messaging
                </span>
                <p className='text-white/60 text-xs'>
                  Chat without restrictions
                </p>
              </div>
            </div>
          </div>

          {/* Subscription Plans */}
          {loading ? (
            <div className='space-y-3 mb-4 sm:mb-6'>
              <div className='p-3 sm:p-4 rounded-xl bg-prshade/50 border-2 border-transparent'>
                <div className='animate-pulse'>
                  <div className='h-4 bg-white/20 rounded mb-2'></div>
                  <div className='h-6 bg-white/20 rounded mb-2'></div>
                  <div className='h-4 bg-white/20 rounded'></div>
                </div>
              </div>
              <div className='p-3 sm:p-4 rounded-xl bg-prshade/50 border-2 border-transparent'>
                <div className='animate-pulse'>
                  <div className='h-4 bg-white/20 rounded mb-2'></div>
                  <div className='h-6 bg-white/20 rounded mb-2'></div>
                  <div className='h-4 bg-white/20 rounded'></div>
                </div>
              </div>
            </div>
          ) : pricingData ? (
            <div className='space-y-3 mb-4 sm:mb-6'>
              {/* Yearly Plan */}
              <div
                className={`p-3 sm:p-4 rounded-xl cursor-pointer transition-all duration-200 hover:bg-prshade/70 border-2 ${
                  selectedPlan === 'yearly'
                    ? 'bg-prshade border-purple-400'
                    : 'bg-prshade/50 border-transparent hover:border-purple-400/50'
                }`}
                onClick={() => setSelectedPlan('yearly')}
              >
                <div className='flex justify-between items-start'>
                  <div>
                    <div className='flex items-center space-x-2 mb-1'>
                      <h3 className='text-white font-semibold text-base sm:text-lg'>
                        Yearly
                      </h3>
                      <span className='bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs px-2 py-1 rounded-full font-bold'>
                        BEST VALUE
                      </span>
                    </div>
                    <p className='text-white/70 text-xs sm:text-sm mb-1 flex items-center'>
                      Get Free {pricingData.yearlyCoins.toLocaleString()}{' '}
                      <Coins size={14} className='ml-1' />
                    </p>
                    <p className='text-white font-bold text-base sm:text-lg'>
                      ${pricingData.yearlyPrice}/year
                    </p>
                    <p className='text-white/50 text-xs line-through'>
                      ${pricingData.monthlyPrice * 12}/year
                    </p>
                  </div>
                  <div className='flex flex-col space-y-1'>
                    <span className='bg-purple-500 text-white text-xs px-2 py-1 rounded'>
                      SPECIAL OFFER
                    </span>
                    <span className='bg-teal-500 text-white text-xs px-2 py-1 rounded'>
                      Save ${yearlySavings}
                    </span>
                  </div>
                </div>
              </div>

              {/* Monthly Plan */}
              <div
                className={`p-3 sm:p-4 rounded-xl cursor-pointer transition-all duration-200 hover:bg-prshade/70 border-2 ${
                  selectedPlan === 'weekly'
                    ? 'bg-prshade border-purple-400'
                    : 'bg-prshade/50 border-transparent hover:border-purple-400/50'
                }`}
                onClick={() => setSelectedPlan('weekly')}
              >
                <div className='flex justify-between items-start'>
                  <div>
                    <h3 className='text-white font-semibold text-base sm:text-lg'>
                      Monthly
                    </h3>
                    <p className='text-white/70 text-xs sm:text-sm mb-1 flex items-center'>
                      Get Free {pricingData.monthlyCoins.toLocaleString()}{' '}
                      <Coins size={14} className='ml-1' />
                    </p>
                    <p className='text-white font-bold text-base sm:text-lg'>
                      ${pricingData.monthlyPrice}/month
                    </p>
                  </div>
                  <div className='flex flex-col space-y-1'>
                    <span className='bg-blue-500 text-white text-xs px-2 py-1 rounded'>
                      FLEXIBLE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className='text-center text-white/60 text-sm mb-4'>
              Unable to load pricing data
            </div>
          )}

          {/* Continue Button */}
          <Button
            onClick={handleContinue}
            disabled={loading || !pricingData}
            className='w-full bg-gradient-to-r from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white font-semibold py-3 sm:py-4 rounded-xl text-base sm:text-lg transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed'
          >
            <Crown size={18} className='mr-2 sm:w-5 sm:h-5' />
            {loading ? 'Loading...' : 'Upgrade to Premium'}
          </Button>

          {/* Footer Text */}
          <div className='text-center mt-3 sm:mt-4 space-y-1 sm:space-y-2'>
            <p className='text-white/50 text-xs'>
              Auto-renewable. Cancel anytime.
            </p>
            <p className='text-white/40 text-xs'>
              Press Escape or click outside to close
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumPopup;
