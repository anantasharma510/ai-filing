'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSession } from 'next-auth/react';
import { X, Gift, Clock, Coins } from 'lucide-react';

interface DailyRewardPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onClaim: () => void;
}

interface DailyRewardData {
  canCollect: boolean;
  consecutiveDays: number;
  lastCollected: string | null;
  nextReward: number;
  totalCoins: number;
  hoursRemaining: number;
}

const DailyRewardPopup: React.FC<DailyRewardPopupProps> = ({
  isOpen,
  onClose,
  onClaim,
}) => {
  const { update: updateSession } = useSession();
  const [rewardData, setRewardData] = useState<DailyRewardData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [claimResult, setClaimResult] = useState<{
    success: boolean;
    message: string;
    coins: number;
  } | null>(null);

  // Fetch daily reward status
  const fetchRewardStatus = async () => {
    try {
      const response = await fetch('/api/daily-reward');
      if (response.ok) {
        const data = await response.json();
        setRewardData(data);
      }
    } catch (error) {
      console.error('Error fetching reward status:', error);
    }
  };

  // Collect daily reward
  const handleClaim = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/daily-reward', {
        method: 'POST',
      });

      const result = await response.json();

      if (response.ok) {
        setClaimResult({
          success: true,
          message: result.message,
          coins: result.coins,
        });
        // Update the reward data
        setRewardData((prev) =>
          prev
            ? {
                ...prev,
                canCollect: false,
                consecutiveDays: result.consecutiveDays,
                totalCoins: result.totalCoins,
              }
            : null
        );

        // Update the session with new coin count
        try {
          await updateSession();
          console.log('Session updated with new coins:', result.totalCoins);
        } catch (sessionError) {
          console.error('Error updating session:', sessionError);
        }

        onClaim();
      } else {
        setClaimResult({
          success: false,
          message: result.error,
          coins: 0,
        });
      }
    } catch (error) {
      setClaimResult({
        success: false,
        message: 'Failed to collect reward',
        coins: 0,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate reward amounts for display based on new logic
  const getRewardAmount = (day: number): number => {
    // Day 1-3: 5 coins (days 1, 2, 3)
    if (day >= 1 && day <= 3) {
      return 5;
    }
    // Day 4-6: 10 coins (days 4, 5, 6)
    else if (day >= 4 && day <= 6) {
      return 10;
    }
    // Day 7 onwards: 15 coins
    else if (day >= 7) {
      return 15;
    }
    return 5; // Default
  };

  // Generate daily rewards array for 7 days
  const dailyRewards = Array.from({ length: 7 }, (_, index) => {
    const day = index + 1;
    const rewardAmount = getRewardAmount(day);
    const isCurrentDay = rewardData?.consecutiveDays === day - 1;
    const isClaimed = rewardData?.consecutiveDays
      ? rewardData.consecutiveDays >= day
      : false;
    const isPastDay = rewardData?.consecutiveDays
      ? rewardData.consecutiveDays > day - 1
      : false;

    return {
      day,
      coins: rewardAmount,
      claimed: isClaimed,
      isCurrentDay,
      isPastDay,
    };
  });

  useEffect(() => {
    if (isOpen) {
      fetchRewardStatus();
      setClaimResult(null);
    }
  }, [isOpen]);

  // Close popup when pressing Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when popup is open on mobile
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

  return (
    <div
      className='fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 transition-opacity duration-300'
      onClick={handleBackdropClick}
      aria-label='Close popup by clicking outside'
    >
      <div
        className='bg-prprimary rounded-2xl p-6 max-w-2xl w-full relative shadow-2xl transform transition-all duration-300 scale-100 max-h-[90vh] overflow-y-auto'
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside popup
      >
        {/* Enhanced Close Button */}
        <Button
          size='icon'
          onClick={onClose}
          className='absolute top-3 right-3 text-white hover:bg-white/20 active:bg-white/30 w-8 h-8 lg:w-10 lg:h-10 rounded-lg border border-white/20 hover:border-white/40 transition-all duration-200 z-10 bg-transparent border-0 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-prprimary'
          aria-label='Close popup'
        >
          <X size={18} strokeWidth={2} className='lg:hidden' />
          <X size={20} strokeWidth={2} className='hidden lg:block' />
        </Button>

        {/* Header */}
        <div className='text-center mb-6'>
          <h2 className='text-white text-2xl font-bold mb-2'>Daily Reward</h2>
          <p className='text-white/70'>Login daily to collect your rewards!</p>

          {/* Current Status */}
          {rewardData && (
            <div className='mt-4 p-3 bg-prshade/30 rounded-lg'>
              <div className='flex items-center justify-center space-x-4 text-sm'>
                <div className='text-white'>
                  <span className='text-yellow-400 font-bold'>
                    {rewardData.totalCoins}
                  </span>{' '}
                  Total Coins
                </div>
                <div className='text-white'>
                  Day{' '}
                  <span className='text-purple-400 font-bold'>
                    {rewardData.consecutiveDays}
                  </span>
                </div>
                {rewardData.canCollect && (
                  <div className='text-green-400 font-bold flex items-center'>
                    Next: {rewardData.nextReward}{' '}
                    <Coins size={16} className='ml-1' />
                  </div>
                )}
                {!rewardData?.canCollect &&
                  (rewardData?.hoursRemaining ?? 0) > 0 && (
                    <div className='text-orange-400 font-bold flex items-center'>
                      <Clock size={14} className='mr-1' />
                      {rewardData?.hoursRemaining}h
                    </div>
                  )}
              </div>
            </div>
          )}
        </div>

        {/* Claim Result */}
        {claimResult && (
          <div
            className={`mb-6 p-4 rounded-lg text-center ${
              claimResult.success
                ? 'bg-green-500/20 border border-green-500/30'
                : 'bg-red-500/20 border border-red-500/30'
            }`}
          >
            <div
              className={`text-lg font-bold ${
                claimResult.success ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {claimResult.success ? '🎉 Reward Collected!' : '❌ Error'}
            </div>
            <div className='text-white/80 text-sm mt-1'>
              {claimResult.message}
            </div>
            {claimResult.success && (
              <div className='text-yellow-400 font-bold text-lg mt-2 flex items-center justify-center'>
                +{claimResult.coins} <Coins size={20} className='ml-1' />
              </div>
            )}
          </div>
        )}

        {/* Reward Grid */}
        <div className='grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2 lg:gap-3 mb-6'>
          {dailyRewards.map((reward) => (
            <div
              key={reward.day}
              className={`relative p-3 rounded-xl text-center transition-all duration-200 border-2 ${
                reward.isCurrentDay && rewardData?.canCollect
                  ? 'bg-prshade border-white animate-pulse'
                  : reward.claimed
                  ? 'bg-green-600/20 border-green-500'
                  : reward.isPastDay
                  ? 'bg-prshade/30 border-transparent'
                  : 'bg-prshade/50 border-transparent'
              }`}
            >
              {/* Day Label */}
              <div className='text-white font-semibold mb-1 text-xs lg:text-sm'>
                Day {reward.day}
              </div>

              {/* Coin Stack */}
              <div className='flex justify-center mb-1'>
                <div className='relative'>
                  <Coins size={24} className='text-white' />
                </div>
              </div>

              {/* Coin Amount */}
              <div className='text-white font-bold text-sm lg:text-base'>
                {reward.coins}
              </div>

              {/* Status */}
              {reward.claimed ? (
                <div className='text-green-400 text-xs font-medium'>
                  ✓ Claimed
                </div>
              ) : reward.isCurrentDay && rewardData?.canCollect ? (
                <div className='text-yellow-400 text-xs font-medium'>
                  Available
                </div>
              ) : (
                <div className='text-white/50 text-xs'>Locked</div>
              )}
            </div>
          ))}
        </div>

        {/* Claim Button */}
        <Button
          onClick={handleClaim}
          disabled={!rewardData?.canCollect || isLoading}
          className='w-full bg-gradient-to-r from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white font-semibold py-4 rounded-xl text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200'
        >
          {isLoading ? (
            <div className='flex items-center space-x-2'>
              <div className='w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin'></div>
              <span>Collecting...</span>
            </div>
          ) : (
            <>
              <Gift size={20} className='mr-2' />
              {rewardData?.canCollect
                ? 'Claim Daily Reward'
                : (rewardData?.hoursRemaining ?? 0) > 0
                ? `Wait ${rewardData?.hoursRemaining}h`
                : 'Already Collected'}
            </>
          )}
        </Button>

        {/* Progress Info */}
        <div className='text-center mt-4'>
          <p className='text-white/70 text-sm'>
            {rewardData?.canCollect
              ? 'Come back in 24 hours for your next reward!'
              : 'Come back tomorrow for more rewards!'}
          </p>
          {/* Close hint */}
          <p className='text-white/40 text-xs mt-2'>
            Press Escape or click outside to close
          </p>
        </div>
      </div>
    </div>
  );
};

export default DailyRewardPopup;
