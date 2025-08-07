'use client';

import CheckoutPage from '@/components/CheckoutPage';
import convertToSubcurrency from '@/lib/convertToSubcurrency';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';

if (process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY === undefined) {
  throw new Error('NEXT_PUBLIC_STRIPE_PUBLIC_KEY is not defined');
}
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

export default function Home() {
  const [pricingData, setPricingData] = useState<{
    monthlyPrice: number;
    yearlyPrice: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>(
    'monthly'
  );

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
      <main className='max-w-6xl mx-auto p-10 text-white text-center border m-10 rounded-md bg-gradient-to-tr from-blue-500 to-purple-500'>
        <div className='mb-10'>
          <h1 className='text-4xl font-extrabold mb-2'>Loading...</h1>
        </div>
      </main>
    );
  }

  if (!pricingData) {
    return (
      <main className='max-w-6xl mx-auto p-10 text-white text-center border m-10 rounded-md bg-gradient-to-tr from-blue-500 to-purple-500'>
        <div className='mb-10'>
          <h1 className='text-4xl font-extrabold mb-2'>
            Error loading pricing data
          </h1>
        </div>
      </main>
    );
  }

  const amount =
    selectedPlan === 'monthly'
      ? pricingData.monthlyPrice
      : pricingData.yearlyPrice;

  // For test payment, we'll use default coin values
  const coins = selectedPlan === 'monthly' ? 100 : 1200;

  return (
    <main className='max-w-6xl mx-auto p-10 text-white text-center border m-10 rounded-md bg-gradient-to-tr from-blue-500 to-purple-500'>
      <div className='mb-10'>
        <h1 className='text-4xl font-extrabold mb-2'>Sonny</h1>
        <h2 className='text-2xl mb-4'>
          has requested
          <span className='font-bold'> ${amount}</span>
        </h2>

        {/* Plan Selection */}
        <div className='flex justify-center gap-4 mb-6'>
          <button
            onClick={() => setSelectedPlan('monthly')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              selectedPlan === 'monthly'
                ? 'bg-white text-blue-600 shadow-lg'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            Monthly (${pricingData.monthlyPrice})
          </button>
          <button
            onClick={() => setSelectedPlan('yearly')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              selectedPlan === 'yearly'
                ? 'bg-white text-blue-600 shadow-lg'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            Yearly (${pricingData.yearlyPrice})
          </button>
        </div>
      </div>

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
    </main>
  );
}
