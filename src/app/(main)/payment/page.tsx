'use client';

import CheckoutPage from '@/components/CheckoutPage';
import convertToSubcurrency from '@/lib/convertToSubcurrency';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Crown, Sparkles, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

if (process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY === undefined) {
  throw new Error('NEXT_PUBLIC_STRIPE_PUBLIC_KEY is not defined');
}
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

export default function PaymentPage() {
  const searchParams = useSearchParams();
  const [pricingData, setPricingData] = useState<{
    monthlyPrice: number;
    yearlyPrice: number;
    monthlyCoins: number;
    yearlyCoins: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>(
    'monthly'
  );

  // Get plan from URL parameter
  useEffect(() => {
    const planParam = searchParams.get('plan');
    if (planParam === 'yearly') {
      setSelectedPlan('yearly');
    } else if (planParam === 'monthly') {
      setSelectedPlan('monthly');
    }
  }, [searchParams]);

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

    fetchPricingData();
  }, []);

  if (loading) {
    return (
      <main className='min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900'>
        <div className='max-w-4xl mx-auto p-6'>
          <div className='text-center py-20'>
            <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4'></div>
            <h1 className='text-2xl font-bold text-white'>
              Loading payment options...
            </h1>
          </div>
        </div>
      </main>
    );
  }

  if (!pricingData) {
    return (
      <main className='min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900'>
        <div className='max-w-4xl mx-auto p-6'>
          <div className='text-center py-20'>
            <h1 className='text-2xl font-bold text-white mb-4'>
              Error loading pricing data
            </h1>
            <Link href='/' className='text-purple-300 hover:text-white'>
              Return to home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const amount =
    selectedPlan === 'monthly'
      ? pricingData.monthlyPrice
      : pricingData.yearlyPrice;

  const coins =
    selectedPlan === 'monthly'
      ? pricingData.monthlyCoins
      : pricingData.yearlyCoins;

  return (
    <main className='min-h-screen mt-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900'>
      <div className='max-w-4xl mx-auto p-6'>
        {/* Header */}
        <div className='text-center mb-8'>
          <Link
            href='/'
            className='inline-flex items-center text-purple-300 hover:text-white mb-4 transition-colors'
          >
            <ArrowLeft className='w-4 h-4 mr-2' />
            Back to Home
          </Link>

          <div className='flex justify-center mb-4'>
            <div className='bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full font-bold text-sm flex items-center space-x-2'>
              <Crown size={16} />
              <span>PREMIUM UPGRADE</span>
              <Sparkles size={16} />
            </div>
          </div>

          <h1 className='text-4xl font-bold text-white mb-2'>
            Complete Your Purchase
          </h1>
          <p className='text-purple-200 text-lg'>
            Unlock premium features and get {coins} coins
          </p>
        </div>

        {/* Plan Selection Cards */}
        <div className='grid md:grid-cols-2 gap-6 mb-8 max-w-2xl mx-auto'>
          {/* Monthly Plan */}
          <div
            className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
              selectedPlan === 'monthly'
                ? 'bg-gradient-to-br from-purple-600 to-purple-800 border-purple-400 shadow-xl scale-105'
                : 'bg-white/10 backdrop-blur-sm border-white/20 hover:border-purple-400/50 hover:scale-102'
            }`}
            onClick={() => setSelectedPlan('monthly')}
          >
            <div className='text-center'>
              <h3 className='text-xl font-bold text-white mb-2'>
                Monthly Plan
              </h3>
              <div className='text-3xl font-bold text-white mb-2'>
                ${pricingData.monthlyPrice}
                <span className='text-lg text-purple-200'>/month</span>
              </div>
              <div className='text-purple-200 mb-4'>
                {pricingData.monthlyCoins} coins included
              </div>
              <div className='bg-purple-500/20 rounded-lg p-2 text-sm text-purple-200'>
                Perfect for trying premium features
              </div>
            </div>
          </div>

          {/* Yearly Plan */}
          <div
            className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
              selectedPlan === 'yearly'
                ? 'bg-gradient-to-br from-purple-600 to-purple-800 border-purple-400 shadow-xl scale-105'
                : 'bg-white/10 backdrop-blur-sm border-white/20 hover:border-purple-400/50 hover:scale-102'
            }`}
            onClick={() => setSelectedPlan('yearly')}
          >
            <div className='text-center'>
              <div className='flex justify-center mb-2'>
                <span className='bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs px-3 py-1 rounded-full font-bold'>
                  BEST VALUE
                </span>
              </div>
              <h3 className='text-xl font-bold text-white mb-2'>Yearly Plan</h3>
              <div className='text-3xl font-bold text-white mb-2'>
                ${pricingData.yearlyPrice}
                <span className='text-lg text-purple-200'>/year</span>
              </div>
              <div className='text-purple-200 mb-4'>
                {pricingData.yearlyCoins} coins included
              </div>
              <div className='bg-purple-500/20 rounded-lg p-2 text-sm text-purple-200'>
                Save money with annual billing
              </div>
            </div>
          </div>
        </div>

        {/* Payment Summary */}
        <div className='bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 max-w-2xl mx-auto'>
          <h3 className='text-xl font-bold text-white mb-4 text-center'>
            Payment Summary
          </h3>
          <div className='space-y-3 text-white'>
            <div className='flex justify-between'>
              <span>Plan:</span>
              <span className='font-semibold'>
                {selectedPlan === 'monthly' ? 'Monthly' : 'Yearly'} Premium
              </span>
            </div>
            <div className='flex justify-between'>
              <span>Coins:</span>
              <span className='font-semibold'>{coins} coins</span>
            </div>
            <div className='flex justify-between'>
              <span>Total:</span>
              <span className='font-bold text-xl'>${amount}</span>
            </div>
          </div>
        </div>

        {/* Stripe Elements */}
        <div className='max-w-2xl mx-auto'>
          <Elements
            stripe={stripePromise}
            options={{
              mode: 'payment',
              amount: convertToSubcurrency(amount),
              currency: 'usd',
            }}
          >
            <CheckoutPage amount={amount} plan={selectedPlan} coins={coins} />
          </Elements>
        </div>

        {/* Footer */}
        <div className='text-center mt-8 text-purple-200 text-sm'>
          <p>Secure payment powered by Stripe</p>
          <p className='mt-2'>Cancel anytime • No commitment</p>
        </div>
      </div>
    </main>
  );
}
