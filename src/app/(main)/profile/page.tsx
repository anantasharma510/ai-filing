'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import PremiumPopup from '@/components/global/PremiumPopup';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface UserData {
  _id: string;
  name: string;
  email: string;
  role: string;
  coins: number;
  isVerified: boolean;
  plan: {
    type: 'free' | 'monthly' | 'yearly';
    startDate?: string;
    endDate?: string;
    isActive: boolean;
  };
  isBlocked: boolean;
  gender: 'male' | 'female' | 'nonbinary';
  interestedIn: 'male' | 'female' | 'both';
  birthday: string;
  preferredCharacterType: 'fantasy' | 'realistic';
  profilePicture: string;
  createdAt: string;
  lastLogin?: string;
}

const Profile = () => {
  const { data: session } = useSession();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteChatsDialog, setShowDeleteChatsDialog] = useState(false);
  const [showDeleteAccountDialog, setShowDeleteAccountDialog] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [showPremiumPopup, setShowPremiumPopup] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  const [deletingChats, setDeletingChats] = useState(false);

  // Fetch user data from API
  const fetchUserData = async () => {
    if (!session?.user?.email) return;

    try {
      setLoading(true);
      const response = await fetch('/api/auth/me');
      if (response.ok) {
        const data = await response.json();

        // The API now returns the user data nested in a 'user' property
        setUserData(data.user);
      } else {
        console.error('Failed to fetch user data');
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [session?.user?.email]);

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/auth/login' });
  };

  const handleDeleteAccount = () => {
    setShowDeleteAccountDialog(true);
  };

  const handleDeleteAllChats = () => {
    setShowDeleteChatsDialog(true);
  };

  const handleLogoutClick = () => {
    setShowLogoutDialog(true);
  };

  const handlePremiumUpgrade = () => {
    setShowPremiumPopup(true);
  };

  const handlePremiumContinue = (plan: 'yearly' | 'weekly') => {
    console.log('Selected plan:', plan);
    // TODO: Implement actual premium upgrade logic
    setShowPremiumPopup(false);
  };

  const confirmDeleteAccount = () => {
    // TODO: Implement actual account deletion
    console.log('Account deleted');
    setShowDeleteAccountDialog(false);
    // Redirect to login after deletion
    signOut({ callbackUrl: '/auth/login' });
  };

  const confirmDeleteAllChats = async () => {
    try {
      setDeletingChats(true);
      const response = await fetch('/api/chat/delete-all', {
        method: 'DELETE',
      });

      if (response.ok) {
        const data = await response.json();
        toast.success(data.message || 'All chats deleted successfully');
        setShowDeleteChatsDialog(false);
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || 'Failed to delete chats');
      }
    } catch (error) {
      console.error('Error deleting all chats:', error);
      toast.error('Failed to delete chats');
    } finally {
      setDeletingChats(false);
    }
  };

  const confirmLogout = () => {
    setShowLogoutDialog(false);
    handleLogout();
  };

  return (
    <div className='min-h-screen py-20 bg-prprimary '>
      <div className='max-w-md mx-auto space-y-6 lg:space-y-8'>
        {/* Profile Header */}
        <div className='text-center space-y-4 lg:space-y-6'>
          <div className='w-24 h-24 lg:w-28 lg:h-28 rounded-full mx-auto overflow-hidden border-4 border-purple-400/30 shadow-lg relative'>
            {userData?.profilePicture || session?.user?.image ? (
              <>
                {imageLoading && (
                  <div className='absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center'>
                    <span className='text-white font-bold text-3xl lg:text-4xl'>
                      {(userData?.name || session?.user?.name)?.charAt(0) ||
                        'U'}
                    </span>
                  </div>
                )}
                <Image
                  src={userData?.profilePicture || session?.user?.image || ''}
                  alt={`${
                    userData?.name || session?.user?.name || 'User'
                  }'s profile picture`}
                  fill
                  className='object-cover'
                  onLoad={() => setImageLoading(false)}
                  onError={() => setImageLoading(false)}
                  sizes='(max-width: 1024px) 112px, 128px'
                />
              </>
            ) : (
              <div className='w-full h-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center'>
                <span className='text-white font-bold text-3xl lg:text-4xl'>
                  {(userData?.name || session?.user?.name)?.charAt(0) || 'U'}
                </span>
              </div>
            )}
          </div>
          <h1 className='text-white text-2xl lg:text-3xl font-semibold'>
            {userData?.name || session?.user?.name || 'User'}
          </h1>

          {/* Plan Display */}
          {loading ? (
            <div className='flex items-center justify-center'>
              <div className='w-4 h-4 border-2 border-purple-400 border-t-transparent rounded-full animate-spin'></div>
              <span className='ml-2 text-white/60 text-sm'>
                Loading plan...
              </span>
            </div>
          ) : (
            <div className='flex items-center justify-center space-x-2'>
              <span
                className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                  userData?.plan?.type === 'free'
                    ? 'bg-gray-100 text-gray-800'
                    : userData?.plan?.type === 'monthly'
                    ? 'bg-purple-100 text-purple-800'
                    : 'bg-blue-100 text-blue-800'
                }`}
              >
                {userData?.plan?.type === 'free'
                  ? 'Free Plan'
                  : userData?.plan?.type === 'monthly'
                  ? 'Monthly Plan'
                  : 'Yearly Plan'}
              </span>
              {userData?.plan?.type !== 'free' && userData?.plan?.endDate && (
                <span className='text-white/60 text-sm'>
                  Expires:{' '}
                  {new Date(userData.plan.endDate).toLocaleDateString()}
                </span>
              )}
              <button
                onClick={fetchUserData}
                className='ml-2 p-1 text-purple-400 hover:text-purple-300 transition-colors'
                title='Refresh data'
              >
                <svg
                  className='w-4 h-4'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
                  />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Menu Options */}
        <div className='space-y-3 lg:space-y-4'>
          {/* Premium Upgrade */}
          <Button
            onClick={handlePremiumUpgrade}
            className='w-full bg-gradient-to-r from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white font-semibold py-4 lg:py-6 text-base lg:text-lg '
          >
            Upgrade to Premium
          </Button>

          {/* General Settings */}
          <div className='space-y-2 lg:space-y-4'>
            <Link href='/profile/edit'>
              <Button className='w-full rounded-none bg-prshade hover:bg-prshade/80 text-white font-medium py-4 lg:py-6  text-sm lg:text-base  justify-start border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'>
                Edit Personal Details
              </Button>
            </Link>
            <Link href='/profile/chat-language'>
              <Button className='w-full rounded-none bg-prshade hover:bg-prshade/80 text-white font-medium py-4 lg:py-6  text-sm lg:text-base  justify-start border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'>
                Chat Language
              </Button>
            </Link>
            <Link href='/profile/app-language'>
              <Button className='w-full rounded-none bg-prshade hover:bg-prshade/80 text-white font-medium py-4 lg:py-6  text-sm lg:text-base  justify-start border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'>
                App Language
              </Button>
            </Link>
          </div>

          {/* Support & Legal */}
          <div className='space-y-2 lg:space-y-3'>
            <Link href='/profile/feedback'>
              <Button className='w-full rounded-none bg-prshade hover:bg-prshade/80 text-white font-medium py-4 lg:py-6  text-sm lg:text-base  justify-start border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'>
                Send Feedback
              </Button>
            </Link>
            <Link href='/profile/contact'>
              <Button className='w-full rounded-none bg-prshade hover:bg-prshade/80 text-white font-medium py-4 lg:py-6  text-sm lg:text-base  justify-start border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'>
                Contact Us
              </Button>
            </Link>
            <Link href='/profile/privacy'>
              <Button className='w-full rounded-none bg-prshade hover:bg-prshade/80 text-white font-medium py-4 lg:py-6  text-sm lg:text-base  justify-start border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'>
                Privacy Policy
              </Button>
            </Link>
            <Link href='/profile/terms'>
              <Button className='w-full rounded-none bg-prshade hover:bg-prshade/80 text-white font-medium py-4 lg:py-6  text-sm lg:text-base  justify-start border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'>
                Terms of Use
              </Button>
            </Link>
          </div>

          {/* Account Actions */}
          <div className='space-y-2 lg:space-y-3'>
            <Button
              onClick={handleDeleteAllChats}
              className='w-full bg-prshade hover:bg-prshade/80 text-red-400 hover:text-red-300 font-medium py-4 lg:py-6  text-sm lg:text-base  justify-start border-0 focus:ring-2 focus:ring-red-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'
            >
              Delete All Chats
            </Button>
            <Button
              onClick={handleDeleteAccount}
              className='w-full bg-prshade hover:bg-prshade/80 text-red-400 hover:text-red-300 font-medium py-4 lg:py-6  text-sm lg:text-base  justify-start border-0 focus:ring-2 focus:ring-red-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'
            >
              Delete Account
            </Button>
            <Button
              onClick={handleLogoutClick}
              className='w-full bg-prshade hover:bg-prshade/80 text-red-400 hover:text-red-300 font-medium py-4 lg:py-6  text-sm lg:text-base  justify-start border-0 focus:ring-2 focus:ring-red-400/50 focus:ring-offset-2 focus:ring-offset-prprimary'
            >
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Premium Popup */}
      <PremiumPopup
        isOpen={showPremiumPopup}
        onClose={() => setShowPremiumPopup(false)}
        onContinue={handlePremiumContinue}
      />

      {/* Delete All Chats Dialog */}
      <AlertDialog
        open={showDeleteChatsDialog}
        onOpenChange={setShowDeleteChatsDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete all
              your chats.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => setShowDeleteChatsDialog(false)}
              disabled={deletingChats}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDeleteAllChats}
              disabled={deletingChats}
              className={deletingChats ? 'opacity-50 cursor-not-allowed' : ''}
            >
              {deletingChats ? (
                <>
                  <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2'></div>
                  Deleting...
                </>
              ) : (
                'Delete'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Account Dialog */}
      <AlertDialog
        open={showDeleteAccountDialog}
        onOpenChange={setShowDeleteAccountDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              account.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => setShowDeleteAccountDialog(false)}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={confirmDeleteAccount}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Logout Dialog */}
      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently log you out.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setShowLogoutDialog(false)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={confirmLogout}>
              Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Profile;
