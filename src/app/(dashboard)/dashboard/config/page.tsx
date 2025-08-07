'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';
import {
  Save,
  DollarSign,
  Coins,
  Users,
  MessageCircle,
  Gift,
} from 'lucide-react';

interface ConfigSettings {
  // Subscription pricing
  monthlyPrice: number;
  yearlyPrice: number;

  // Coin rewards for subscriptions
  monthlyCoins: number;
  yearlyCoins: number;

  // Character creation costs
  realisticCharacterCost: number;
  animeCharacterCost: number;

  // Chat costs
  unlockSingleChatImageCost: number;
  perChatCost: number;

  // Daily reward settings
  dailyRewardDay1To3: number;
  dailyRewardDay4To6: number;
  dailyRewardDay7Plus: number;
}

export default function ConfigSettingsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [config, setConfig] = useState<ConfigSettings>({
    monthlyPrice: 9.99,
    yearlyPrice: 99.99,
    monthlyCoins: 1000,
    yearlyCoins: 12000,
    realisticCharacterCost: 100,
    animeCharacterCost: 150,
    unlockSingleChatImageCost: 50,
    perChatCost: 10,
    dailyRewardDay1To3: 5,
    dailyRewardDay4To6: 10,
    dailyRewardDay7Plus: 15,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (status === 'loading') return;

    if (!session) {
      router.push('/auth/login');
      return;
    }

    // Check if user is admin
    if ((session.user as { role?: string })?.role !== 'admin') {
      router.push('/');
      return;
    }

    fetchConfig();
  }, [session, status, router]);

  const fetchConfig = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/config-settings');

      if (response.ok) {
        const data = await response.json();

        if (data.success && data.config) {
          // Ensure all fields have defined values to prevent controlled/uncontrolled input issues
          const safeConfig = {
            ...data.config,
            dailyRewardDay1To3: data.config.dailyRewardDay1To3 ?? 5,
            dailyRewardDay4To6: data.config.dailyRewardDay4To6 ?? 10,
            dailyRewardDay7Plus: data.config.dailyRewardDay7Plus ?? 15,
          };
          setConfig(safeConfig);
        } else {
          toast.error('Invalid response from server');
        }
      } else {
        const errorData = await response.json();
        console.error('API error:', errorData);
        toast.error('Failed to load config settings');
      }
    } catch (error) {
      console.error('Error fetching config:', error);
      toast.error('Error loading config settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      console.log('Saving config:', config);
      console.log('Daily reward values being saved:', {
        dailyRewardDay1To3: config.dailyRewardDay1To3,
        dailyRewardDay4To6: config.dailyRewardDay4To6,
        dailyRewardDay7Plus: config.dailyRewardDay7Plus,
      });

      const response = await fetch('/api/admin/config-settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(config),
      });

      const responseData = await response.json();
      console.log('Save response status:', response.status);
      console.log('Save response data:', responseData);

      if (response.ok) {
        toast.success('Config settings updated successfully!');
        // Refresh the config to ensure we have the latest data
        await fetchConfig();
      } else {
        console.error('Save error response:', responseData);
        toast.error(responseData.message || 'Failed to update config settings');
      }
    } catch (error) {
      console.error('Error saving config:', error);
      toast.error('Error saving config settings');
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (field: keyof ConfigSettings, value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue >= 0) {
      setConfig((prev) => ({
        ...prev,
        [field]: numValue,
      }));
    } else if (value === '') {
      // Handle empty string by setting to 0
      setConfig((prev) => ({
        ...prev,
        [field]: 0,
      }));
    }
  };

  const initializeDailyRewardSettings = async () => {
    try {
      const response = await fetch('/api/admin/init-daily-reward-settings', {
        method: 'POST',
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Initialization result:', result);
        toast.success('Daily reward settings initialized!');
        // Refresh the config
        await fetchConfig();
      } else {
        const error = await response.json();
        toast.error(
          error.message || 'Failed to initialize daily reward settings'
        );
      }
    } catch (error) {
      console.error('Error initializing daily reward settings:', error);
      toast.error('Error initializing daily reward settings');
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className='min-h-screen bg-prprimary flex items-center justify-center'>
        <div className='text-center'>
          <div className='w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4'></div>
          <p className='text-white'>Loading config settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-prprimary p-6'>
      <div className='max-w-6xl mx-auto'>
        {/* Header */}
        <div className='mb-8'>
          <div className='flex justify-between items-start'>
            <div>
              <h1 className='text-3xl font-bold text-white mb-2'>
                Config Settings
              </h1>
              <p className='text-gray-300'>
                Manage pricing, costs, and system configuration
              </p>
            </div>
            <div className='flex gap-2'>
              <Button
                onClick={initializeDailyRewardSettings}
                className='bg-orange-600 hover:bg-orange-700 text-white'
              >
                Initialize Daily Rewards
              </Button>
              <Button
                onClick={() => router.push('/dashboard')}
                className='bg-gray-600 hover:bg-gray-700 text-white'
              >
                ← Back to Dashboard
              </Button>
            </div>
          </div>
        </div>

        {/* Config Sections */}
        <div className='space-y-6'>
          {/* Subscription Pricing */}
          <Card className='bg-[#0f082b] bg-opacity-90 backdrop-blur-sm border-gray-800'>
            <div className='p-6'>
              <div className='flex items-center mb-4'>
                <DollarSign className='w-6 h-6 text-green-400 mr-3' />
                <h2 className='text-xl font-semibold text-white'>
                  Subscription Pricing
                </h2>
              </div>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Monthly Price ($)
                  </label>
                  <Input
                    type='number'
                    step='0.01'
                    min='0'
                    value={config.monthlyPrice}
                    onChange={(e) =>
                      handleInputChange('monthlyPrice', e.target.value)
                    }
                    className='bg-[#312a52] bg-opacity-50 border-gray-600 text-white'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Yearly Price ($)
                  </label>
                  <Input
                    type='number'
                    step='0.01'
                    min='0'
                    value={config.yearlyPrice}
                    onChange={(e) =>
                      handleInputChange('yearlyPrice', e.target.value)
                    }
                    className='bg-[#312a52] bg-opacity-50 border-gray-600 text-white'
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Coin Rewards */}
          <Card className='bg-[#0f082b] bg-opacity-90 backdrop-blur-sm border-gray-800'>
            <div className='p-6'>
              <div className='flex items-center mb-4'>
                <Coins className='w-6 h-6 text-yellow-400 mr-3' />
                <h2 className='text-xl font-semibold text-white'>
                  Coin Rewards
                </h2>
              </div>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Monthly Subscription Coins
                  </label>
                  <Input
                    type='number'
                    min='0'
                    value={config.monthlyCoins}
                    onChange={(e) =>
                      handleInputChange('monthlyCoins', e.target.value)
                    }
                    className='bg-[#312a52] bg-opacity-50 border-gray-600 text-white'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Yearly Subscription Coins
                  </label>
                  <Input
                    type='number'
                    min='0'
                    value={config.yearlyCoins}
                    onChange={(e) =>
                      handleInputChange('yearlyCoins', e.target.value)
                    }
                    className='bg-[#312a52] bg-opacity-50 border-gray-600 text-white'
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Daily Reward Settings */}
          <Card className='bg-[#0f082b] bg-opacity-90 backdrop-blur-sm border-gray-800'>
            <div className='p-6'>
              <div className='flex items-center mb-4'>
                <Gift className='w-6 h-6 text-orange-400 mr-3' />
                <h2 className='text-xl font-semibold text-white'>
                  Daily Reward Settings
                </h2>
              </div>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Day 1-3 Coins
                  </label>
                  <Input
                    type='number'
                    min='0'
                    value={config.dailyRewardDay1To3 ?? 5}
                    onChange={(e) =>
                      handleInputChange('dailyRewardDay1To3', e.target.value)
                    }
                    className='bg-[#312a52] bg-opacity-50 border-gray-600 text-white'
                  />
                  <p className='text-xs text-gray-400 mt-1'>
                    Coins for first 3 consecutive days
                  </p>
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Day 4-6 Coins
                  </label>
                  <Input
                    type='number'
                    min='0'
                    value={config.dailyRewardDay4To6 ?? 10}
                    onChange={(e) =>
                      handleInputChange('dailyRewardDay4To6', e.target.value)
                    }
                    className='bg-[#312a52] bg-opacity-50 border-gray-600 text-white'
                  />
                  <p className='text-xs text-gray-400 mt-1'>
                    Coins for days 4-6 consecutive
                  </p>
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Day 7+ Coins
                  </label>
                  <Input
                    type='number'
                    min='0'
                    value={config.dailyRewardDay7Plus ?? 15}
                    onChange={(e) =>
                      handleInputChange('dailyRewardDay7Plus', e.target.value)
                    }
                    className='bg-[#312a52] bg-opacity-50 border-gray-600 text-white'
                  />
                  <p className='text-xs text-gray-400 mt-1'>
                    Coins for day 7 and beyond
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Character Creation Costs */}
          <Card className='bg-[#0f082b] bg-opacity-90 backdrop-blur-sm border-gray-800'>
            <div className='p-6'>
              <div className='flex items-center mb-4'>
                <Users className='w-6 h-6 text-purple-400 mr-3' />
                <h2 className='text-xl font-semibold text-white'>
                  Character Creation Costs
                </h2>
              </div>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Realistic Character Cost (coins)
                  </label>
                  <Input
                    type='number'
                    min='0'
                    value={config.realisticCharacterCost}
                    onChange={(e) =>
                      handleInputChange(
                        'realisticCharacterCost',
                        e.target.value
                      )
                    }
                    className='bg-[#312a52] bg-opacity-50 border-gray-600 text-white'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Anime Character Cost (coins)
                  </label>
                  <Input
                    type='number'
                    min='0'
                    value={config.animeCharacterCost}
                    onChange={(e) =>
                      handleInputChange('animeCharacterCost', e.target.value)
                    }
                    className='bg-[#312a52] bg-opacity-50 border-gray-600 text-white'
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Chat Costs */}
          <Card className='bg-[#0f082b] bg-opacity-90 backdrop-blur-sm border-gray-800'>
            <div className='p-6'>
              <div className='flex items-center mb-4'>
                <MessageCircle className='w-6 h-6 text-blue-400 mr-3' />
                <h2 className='text-xl font-semibold text-white'>Chat Costs</h2>
              </div>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Unlock Single Chat Image (coins)
                  </label>
                  <Input
                    type='number'
                    min='0'
                    value={config.unlockSingleChatImageCost}
                    onChange={(e) =>
                      handleInputChange(
                        'unlockSingleChatImageCost',
                        e.target.value
                      )
                    }
                    className='bg-[#312a52] bg-opacity-50 border-gray-600 text-white'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-300 mb-2'>
                    Per Chat Cost (coins)
                  </label>
                  <Input
                    type='number'
                    min='0'
                    value={config.perChatCost}
                    onChange={(e) =>
                      handleInputChange('perChatCost', e.target.value)
                    }
                    className='bg-[#312a52] bg-opacity-50 border-gray-600 text-white'
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Save Button */}
        <div className='mt-8 flex justify-center'>
          <Button
            onClick={handleSave}
            disabled={saving}
            className='bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 text-lg'
          >
            {saving ? (
              <>
                <div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2'></div>
                Saving...
              </>
            ) : (
              <>
                <Save className='w-5 h-5 mr-2' />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
