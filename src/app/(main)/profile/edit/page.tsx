'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save, User, Calendar, Heart, Sparkles } from 'lucide-react';

interface UserData {
  name: string;
  birthday: string;
  gender: 'male' | 'female' | 'nonbinary';
  interestedIn: 'male' | 'female' | 'both';
  preferredCharacterType: 'realistic' | 'fantasy';
}

const ProfileEdit = () => {
  const { data: session, update: updateSession } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [formData, setFormData] = useState<UserData>({
    name: '',
    birthday: '',
    gender: 'male',
    interestedIn: 'both',
    preferredCharacterType: 'realistic',
  });

  // Fetch user data on component mount
  useEffect(() => {
    const fetchUserData = async () => {
      if (!session?.user?.email) return;

      try {
        const response = await fetch('/api/auth/me');
        if (response.ok) {
          const userData = await response.json();

          // Format birthday for date input (YYYY-MM-DD)
          const birthday = userData.birthday
            ? new Date(userData.birthday).toISOString().split('T')[0]
            : '';

          setFormData({
            name: userData.name || '',
            birthday: birthday,
            gender: userData.gender || 'male',
            interestedIn: userData.interestedIn || 'both',
            preferredCharacterType:
              userData.preferredCharacterType || 'realistic',
          });
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setIsFetching(false);
      }
    };

    fetchUserData();
  }, [session]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/profile/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const result = await response.json();
      console.log('Profile updated successfully:', result);

      // Update the session with the updated user data
      try {
        console.log('Updating session with:', result.user);
        // Trigger a session update to refresh all user data
        await updateSession();
        console.log('Session updated successfully');
      } catch (sessionError) {
        console.error('Error updating session:', sessionError);
        // Continue even if session update fails
      }

      // Show success message and redirect
      // You can replace this with a proper toast notification
      alert('Profile updated successfully! Your changes are now live.');
      router.push('/profile');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading state while fetching data
  if (isFetching) {
    return (
      <div className='min-h-screen bg-prprimary flex items-center justify-center'>
        <div className='text-center'>
          <div className='w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4'></div>
          <p className='text-white'>Loading profile data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-prprimary p-4 lg:p-6'>
      <div className='max-w-2xl mx-auto space-y-6 lg:space-y-8'>
        {/* Header */}
        <div className='flex items-center space-x-4'>
          <Link href='/profile'>
            <Button
              size='icon'
              className='text-white hover:bg-white/20 w-10 h-10 rounded-lg border border-white/20 hover:border-white/40 transition-all duration-200 bg-transparent border-0 focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-prprimary'
            >
              <ArrowLeft size={20} />
            </Button>
          </Link>
          <div>
            <h1 className='text-white text-2xl lg:text-3xl font-bold'>
              Edit Profile
            </h1>
            <p className='text-white/60 text-sm lg:text-base'>
              Update your personal information
            </p>
          </div>
        </div>

        {/* Profile Form */}
        <div className='bg-prshade/30 border border-prshade/50 rounded-2xl p-6 lg:p-8'>
          <form onSubmit={handleSubmit} className='space-y-8'>
            {/* Form Fields */}
            <div className='space-y-8'>
              {/* Name */}
              <div className='space-y-3'>
                <label className='text-white text-sm font-medium flex items-center space-x-2'>
                  <User size={16} />
                  <span>Full Name</span>
                </label>
                <Input
                  type='text'
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className='bg-prshade/50 border-prshade text-white placeholder:text-white/50 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary h-12'
                  placeholder='Enter your full name'
                  required
                />
              </div>

              {/* Birthday */}
              <div className='space-y-3'>
                <label className='text-white text-sm font-medium flex items-center space-x-2'>
                  <Calendar size={16} />
                  <span>Birthday</span>
                </label>
                <Input
                  type='date'
                  value={formData.birthday}
                  onChange={(e) =>
                    handleInputChange('birthday', e.target.value)
                  }
                  className='bg-prshade/50 border-prshade text-white placeholder:text-white/50 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary h-12'
                  required
                />
              </div>

              {/* Gender */}
              <div className='space-y-3'>
                <label className='text-white text-sm font-medium flex items-center space-x-2'>
                  <User size={16} />
                  <span>How do you identify?</span>
                </label>
                <div className='grid grid-cols-3 gap-3'>
                  <Button
                    type='button'
                    onClick={() => handleInputChange('gender', 'male')}
                    className={`${
                      formData.gender === 'male'
                        ? 'bg-purple-600 text-white'
                        : 'bg-prshade/50 text-white/70 hover:bg-prshade/40'
                    } border border-prshade focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary h-12`}
                  >
                    Male
                  </Button>
                  <Button
                    type='button'
                    onClick={() => handleInputChange('gender', 'female')}
                    className={`${
                      formData.gender === 'female'
                        ? 'bg-purple-600 text-white'
                        : 'bg-prshade/50 text-white/70 hover:bg-prshade/40'
                    } border border-prshade focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary h-12`}
                  >
                    Female
                  </Button>
                  <Button
                    type='button'
                    onClick={() => handleInputChange('gender', 'nonbinary')}
                    className={`${
                      formData.gender === 'nonbinary'
                        ? 'bg-purple-600 text-white'
                        : 'bg-prshade/50 text-white/70 hover:bg-prshade/40'
                    } border border-prshade focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary h-12`}
                  >
                    Non-binary
                  </Button>
                </div>
              </div>

              {/* Interested In */}
              <div className='space-y-3'>
                <label className='text-white text-sm font-medium flex items-center space-x-2'>
                  <Heart size={16} />
                  <span>Which gender are you into?</span>
                </label>
                <div className='grid grid-cols-3 gap-3'>
                  <Button
                    type='button'
                    onClick={() => handleInputChange('interestedIn', 'male')}
                    className={`${
                      formData.interestedIn === 'male'
                        ? 'bg-purple-600 text-white'
                        : 'bg-prshade/50 text-white/70 hover:bg-prshade/40'
                    } border border-prshade focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary h-12`}
                  >
                    Male
                  </Button>
                  <Button
                    type='button'
                    onClick={() => handleInputChange('interestedIn', 'female')}
                    className={`${
                      formData.interestedIn === 'female'
                        ? 'bg-purple-600 text-white'
                        : 'bg-prshade/50 text-white/70 hover:bg-prshade/40'
                    } border border-prshade focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary h-12`}
                  >
                    Female
                  </Button>
                  <Button
                    type='button'
                    onClick={() => handleInputChange('interestedIn', 'both')}
                    className={`${
                      formData.interestedIn === 'both'
                        ? 'bg-purple-600 text-white'
                        : 'bg-prshade/50 text-white/70 hover:bg-prshade/40'
                    } border border-prshade focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary h-12`}
                  >
                    Both
                  </Button>
                </div>
              </div>

              {/* Preferred Character Type */}
              <div className='space-y-3'>
                <label className='text-white text-sm font-medium flex items-center space-x-2'>
                  <Sparkles size={16} />
                  <span>Preferred Character Type</span>
                </label>
                <div className='grid grid-cols-2 gap-3'>
                  <Button
                    type='button'
                    onClick={() =>
                      handleInputChange('preferredCharacterType', 'realistic')
                    }
                    className={`${
                      formData.preferredCharacterType === 'realistic'
                        ? 'bg-purple-600 text-white'
                        : 'bg-prshade/50 text-white/70 hover:bg-prshade/40'
                    } border border-prshade focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary h-12`}
                  >
                    Realistic
                  </Button>
                  <Button
                    type='button'
                    onClick={() =>
                      handleInputChange('preferredCharacterType', 'fantasy')
                    }
                    className={`${
                      formData.preferredCharacterType === 'fantasy'
                        ? 'bg-purple-600 text-white'
                        : 'bg-prshade/50 text-white/70 hover:bg-prshade/40'
                    } border border-prshade focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary h-12`}
                  >
                    Fantasy
                  </Button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className='flex space-x-4 pt-6'>
              <Link href='/profile' className='flex-1'>
                <Button
                  type='button'
                  variant='outline'
                  className='w-full border-prshade text-white hover:bg-prshade/20 bg-transparent focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary h-12'
                >
                  Cancel
                </Button>
              </Link>
              <Button
                type='submit'
                disabled={isLoading}
                className='flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 focus:ring-2 focus:ring-purple-400/50 focus:ring-offset-2 focus:ring-offset-prprimary h-12'
              >
                {isLoading ? (
                  <div className='flex items-center space-x-2'>
                    <div className='w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin'></div>
                    <span>Saving...</span>
                  </div>
                ) : (
                  <div className='flex items-center space-x-2'>
                    <Save size={16} />
                    <span>Done</span>
                  </div>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileEdit;
