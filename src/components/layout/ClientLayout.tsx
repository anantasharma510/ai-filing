'use client';

import { useState } from 'react';
import Navbar from '@/components/global/Navbar';
import Sidebar from '@/components/global/Sidebar';
import DailyRewardPopup from '@/components/global/DailyRewardPopup';
import { Toaster } from '@/components/ui/sonner';

interface ClientLayoutProps {
  children: React.ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [showDailyReward, setShowDailyReward] = useState(false);

  const handleMobileMenuToggle = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  const handleMobileMenuClose = () => {
    setIsMobileSidebarOpen(false);
  };

  const handleDailyRewardClick = () => {
    setShowDailyReward(true);
  };

  const handleDailyRewardClose = () => {
    setShowDailyReward(false);
  };

  const handleDailyRewardClaim = () => {
    console.log('Daily reward claimed!');
    setShowDailyReward(false);
  };

  return (
    <div className='flex flex-col min-h-screen'>
      <Navbar
        onMobileMenuToggle={handleMobileMenuToggle}
        onDailyRewardClick={handleDailyRewardClick}
      />
      <div className='flex flex-1 overflow-hidden'>
        {/* Main content area - Always has left margin on desktop for sidebar */}
        <main className='flex-1 overflow-auto lg:ml-64 transition-all duration-300'>
          {children}
        </main>
      </div>

      <Sidebar
        isMobileOpen={isMobileSidebarOpen}
        onMobileClose={handleMobileMenuClose}
      />

      <DailyRewardPopup
        isOpen={showDailyReward}
        onClose={handleDailyRewardClose}
        onClaim={handleDailyRewardClaim}
      />

      <Toaster />
    </div>
  );
}
