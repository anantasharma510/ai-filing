'use client';
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSession } from 'next-auth/react';
import { Menu, Gift, Coins } from 'lucide-react';

interface NavbarProps {
  onMobileMenuToggle?: () => void;
  refreshCoins?: () => void;
  onDailyRewardClick?: () => void;
}

const Navbar = ({
  onMobileMenuToggle,
  refreshCoins,
  onDailyRewardClick,
}: NavbarProps) => {
  const { data: session } = useSession();
  const [coinCount, setCoinCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  console.log(session);

  const fetchUserCoins = async () => {
    if (!session?.user?.email) return;

    try {
      const response = await fetch('/api/auth/me');
      if (response.ok) {
        const data = await response.json();
        setCoinCount(data.user?.coins || 0);
      } else {
        console.error('Failed to fetch user coins');
      }
    } catch (error) {
      console.error('Error fetching user coins:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session?.user?.email) {
      fetchUserCoins();
    }
  }, [session?.user?.email]);

  return (
    <nav className='bg-prprimary border-b border-prshade/20 px-4 lg:px-6 py-3 lg:py-4 fixed w-full top-0 z-20 shadow-lg'>
      <div className='flex items-center justify-between mx-auto'>
        {/* Left side - Mobile menu + Logo */}
        <div className='flex items-center space-x-3'>
          {/* Mobile Menu Button */}
          <Button
            size='icon'
            onClick={onMobileMenuToggle}
            className='text-white hover:bg-white/20 active:bg-white/30 lg:hidden w-10 h-10 rounded-lg border border-white/20 hover:border-white/40 transition-all duration-200 bg-transparent border-0 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-prprimary'
            aria-label='Open navigation menu'
          >
            <Menu size={22} strokeWidth={2} />
          </Button>

          {/* Logo */}
          <div className='flex items-center space-x-2'>
            <div className='w-8 h-8 bg-prshade rounded-lg flex items-center justify-center'>
              <span className='text-white font-bold text-lg'>F</span>
            </div>
            <span className='text-white font-semibold text-xl'>Fling</span>
          </div>
        </div>

        {/* Right side - Coins only */}
        <div className='flex items-center space-x-2 lg:space-x-4'>
          {session?.user && (
            <div className='flex items-center space-x-2 lg:space-x-3'>
              {/* Daily Reward Button */}
              <Button
                size='icon'
                onClick={onDailyRewardClick}
                className='text-white hover:bg-white/20 active:bg-white/30 w-8 h-8 lg:w-10 lg:h-10 rounded-full border border-white/20 hover:border-white/40 transition-all duration-200 bg-transparent border-0 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-prprimary'
                aria-label='Check daily reward'
              >
                <Gift size={16} strokeWidth={2} className='lg:hidden' />
                <Gift size={18} strokeWidth={2} className='hidden lg:block' />
              </Button>

              {/* Coins Display */}
              <div className='flex items-center space-x-1 lg:space-x-2 bg-yellow-500/20 border border-yellow-500/30 rounded-full px-2 lg:px-4 py-1 lg:py-2'>
                <Coins size={16} className='text-yellow-400 lg:hidden' />
                <Coins size={18} className='text-yellow-400 hidden lg:block' />
                <span className='text-yellow-400 font-bold text-sm lg:text-lg'>
                  {loading ? '...' : coinCount}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
