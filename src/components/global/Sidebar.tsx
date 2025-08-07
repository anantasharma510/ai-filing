'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import PremiumPopup from '@/components/global/PremiumPopup';
import { useSession, signOut } from 'next-auth/react';
import {
  usePersistentState,
  useOneTimePopup,
} from '@/hooks/usePersistentState';
import {
  Home,
  UserPlus,
  Users,
  Video,
  MessageCircle,
  User,
  MessageSquare,
  X,
  Star,
} from 'lucide-react';

interface SidebarProps {
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

const Sidebar = ({ isMobileOpen = false, onMobileClose }: SidebarProps) => {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [premiumPopupClosed, setPremiumPopupClosed] = useOneTimePopup(
    'premium-popup-closed',
    false
  );
  const { data: session } = useSession();

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/auth/login' });
  };

  const navigationLinks = [
    { href: '/', icon: Home, label: 'Home' },
    { href: '/create-creator', icon: UserPlus, label: 'Create Creator' },
    { href: '/roleplay', icon: Users, label: 'Roleplay' },
    { href: '/live-show', icon: Video, label: 'Live Show' },
    { href: '/chat', icon: MessageCircle, label: 'Chat' },
    { href: '/profile', icon: User, label: 'Profile' },
  ];

  const handleLinkClick = () => {
    // Close mobile sidebar when a link is clicked
    if (onMobileClose) {
      onMobileClose();
    }
  };

  const handleBecomePro = () => {
    setPremiumPopupClosed(false);
    // Close mobile sidebar when opening premium popup
    if (onMobileClose) {
      onMobileClose();
    }
  };

  const handlePremiumContinue = (plan: 'yearly' | 'weekly') => {
    console.log('Selected plan:', plan);
    // TODO: Implement actual premium upgrade logic
    setPremiumPopupClosed(true);
  };

  const handlePremiumClose = () => {
    setPremiumPopupClosed(true);
  };

  // Handle touch gestures for swipe-to-close
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50; // Minimum swipe distance

    if (isLeftSwipe && onMobileClose) {
      onMobileClose();
    }
  };

  // Close sidebar when pressing Escape key (mobile only)
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileOpen && onMobileClose) {
        onMobileClose();
      }
    };

    if (isMobileOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when sidebar is open on mobile
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isMobileOpen, onMobileClose]);

  return (
    <>
      {/* Mobile Overlay - Enhanced */}
      {isMobileOpen && (
        <div
          className='fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300'
          onClick={onMobileClose}
          aria-label='Close navigation menu'
        />
      )}

      {/* Sidebar - Always visible on desktop, toggle on mobile */}
      <div
        ref={sidebarRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`bg-prprimary border-r border-prshade/20 transition-all duration-300 flex flex-col fixed left-0 top-0 z-50 w-64 overflow-y-auto
          ${isMobileOpen ? 'h-screen' : 'h-screen lg:h-screen'}
          ${
            isMobileOpen
              ? 'translate-x-0'
              : '-translate-x-full lg:translate-x-0'
          }
          ${isMobileOpen ? 'shadow-2xl lg:shadow-none' : ''}
        `}
      >
        {/* Mobile Header - Only visible on mobile */}
        <div className='flex justify-between items-center p-4 lg:hidden border-b border-prshade/20 flex-shrink-0'>
          <div className='flex items-center space-x-2'>
            <div className='w-8 h-8 bg-prshade rounded-lg flex items-center justify-center'>
              <span className='text-white font-bold text-lg'>F</span>
            </div>
            <span className='text-white font-semibold text-xl'>Fling</span>
          </div>
          <div className='flex items-center space-x-2'>
            {/* Swipe hint */}
            <div className='text-white/40 text-xs hidden sm:block'>
              Swipe left to close
            </div>
            <Button
              size='icon'
              onClick={onMobileClose}
              className='text-white hover:bg-white/20 active:bg-white/30 w-10 h-10 rounded-lg border border-white/20 hover:border-white/40 transition-all duration-200 bg-transparent border-0 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-prprimary'
              aria-label='Close navigation menu'
            >
              <X size={20} strokeWidth={2} />
            </Button>
          </div>
        </div>

        {/* Desktop Header - Logo only, no toggle button */}
        <div className='hidden lg:flex items-center justify-center p-6 border-b border-prshade/20 flex-shrink-0'>
          <div className='flex items-center space-x-3'>
            <div className='w-10 h-10 bg-prshade rounded-lg flex items-center justify-center'>
              <span className='text-white font-bold text-xl'>F</span>
            </div>
            <span className='text-white font-semibold text-2xl'>Fling</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className='flex-1 px-4 space-y-2 mt-4 lg:mt-6 min-h-0 overflow-y-auto'>
          {navigationLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className='flex items-center space-x-3 px-3 py-3 rounded-lg text-white/80 hover:text-white hover:bg-prshade/20 active:bg-prshade/30 transition-all duration-200 group'
              >
                <Icon size={20} className='shrink-0' />
                <span className='font-medium'>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Buttons */}
        <div className='p-4 space-y-3 flex-shrink-0 mt-auto'>
          {/* Join Discord Button */}
          <Button
            variant='outline'
            className='w-full border-prshade hover:bg-prshade hover:text-white transition-all duration-200 px-4'
          >
            <MessageSquare size={20} className='shrink-0' />
            <span className='ml-2'>Join Discord</span>
          </Button>

          {/* Become Pro Button */}
          <Button
            onClick={handleBecomePro}
            variant='gradient'
            className='w-full font-medium transition-all duration-200 px-4'
          >
            <span className='text-lg font-bold'>
              <Star />
            </span>
            <span className='ml-2'>Become Pro</span>
          </Button>

          {/* Logout Button */}
          <Button
            variant='outline'
            onClick={handleLogout}
            className='w-full border-red-500/30 hover:bg-red-500/20 hover:text-red-400 transition-all duration-200 px-4 text-red-400'
          >
            <span className='ml-2'>Logout</span>
          </Button>
        </div>
      </div>

      {/* Premium Popup */}
      <PremiumPopup
        isOpen={!premiumPopupClosed}
        onClose={handlePremiumClose}
        onContinue={handlePremiumContinue}
      />
    </>
  );
};

export default Sidebar;
