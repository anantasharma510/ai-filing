// /app/api/stripe/webhook/route.ts

import { NextRequest } from 'next/server';
import Stripe from 'stripe';
import { connect } from '@/lib/mongodb';
import User from '@/models/User';
import { getPricingSettings } from '@/lib/configSettings';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-06-30.basil',
});

async function addCoinsForPayment(amount: number, userId: string) {
  try {
    // Connect to MongoDB
    await connect();

    // Get pricing settings and convert to cents
    const pricingSettings = await getPricingSettings();
    const monthlyPriceInCents = Math.round(pricingSettings.monthlyPrice * 100);
    const yearlyPriceInCents = Math.round(pricingSettings.yearlyPrice * 100);

    console.log('Monthly price in cents:', monthlyPriceInCents);
    console.log('Yearly price in cents:', yearlyPriceInCents);
    console.log('Payment amount in cents:', amount);

    // Determine plan type and coin amount based on payment amount
    let planType: 'monthly' | 'yearly';
    let coinsToAdd: number;

    if (amount === monthlyPriceInCents) {
      planType = 'monthly';
      coinsToAdd = pricingSettings.monthlyCoins;
    } else if (amount === yearlyPriceInCents) {
      planType = 'yearly';
      coinsToAdd = pricingSettings.yearlyCoins;
    } else {
      console.error('Invalid payment amount:', amount);
      return { success: false, error: 'Invalid payment amount' };
    }

    // Find and update user
    const user = await User.findById(userId);
    if (!user) {
      console.error('User not found:', userId);
      return { success: false, error: 'User not found' };
    }

    // Calculate plan end date
    const now = new Date();
    const startDate = now;
    let endDate: Date;

    if (planType === 'monthly') {
      endDate = new Date(now);
      endDate.setMonth(endDate.getMonth() + 1);
    } else {
      endDate = new Date(now);
      endDate.setFullYear(endDate.getFullYear() + 1);
    }

    // Update user coins and plan
    user.coins += coinsToAdd;
    user.plan = {
      type: planType,
      startDate: startDate,
      endDate: endDate,
      isActive: true,
    };

    await user.save();

    console.log(
      `Updated user ${userId}: Added ${coinsToAdd} coins, Plan: ${planType}`
    );

    return {
      success: true,
      coinsAdded: coinsToAdd,
      planType: planType,
      totalCoins: user.coins,
    };
  } catch (error) {
    console.error('Error adding coins:', error);
    return { success: false, error: 'Database error' };
  }
}

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get('stripe-signature');

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature!,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
    console.log(event.type);
    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      console.log('Payment succeeded:', paymentIntent.amount);

      const userId = paymentIntent.metadata.userId;
      const amount = paymentIntent.amount; // Amount in cents

      if (!userId) {
        console.error('No userId found in payment metadata');
        return new Response('No userId found', { status: 400 });
      }

      console.log(`Payment successful for user ${userId}`);
      console.log(`Payment amount: ${amount} cents`);

      // Call the function to add coins
      const result = await addCoinsForPayment(amount, userId);
      if (result.success) {
        console.log('Payment processed successfully!');
        console.log(
          `Added ${result.coinsAdded} coins for ${result.planType} plan`
        );
      } else {
        console.error('Failed to process payment:', result.error);
      }
    }
  } catch (err) {
    console.error('Webhook Error:', err);
    return new Response(`Webhook Error: ${err}`, { status: 400 });
  }

  return new Response('Webhook received', { status: 200 });
}
