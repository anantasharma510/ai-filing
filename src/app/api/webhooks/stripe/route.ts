import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { headers } from 'next/headers';
import { connect } from '@/lib/mongodb';
import { getPricingSettings } from '@/lib/configSettings';
import User from '@/models/User';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-06-30.basil',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

if (!webhookSecret) {
  console.error('STRIPE_WEBHOOK_SECRET is not set');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headersList = await headers();
    const signature = headersList.get('stripe-signature');

    if (!signature) {
      console.error('No signature provided');
      return NextResponse.json(
        { error: 'No signature provided' },
        { status: 400 }
      );
    }

    if (!webhookSecret) {
      console.error('Webhook secret not configured');
      return NextResponse.json(
        { error: 'Webhook secret not configured' },
        { status: 500 }
      );
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    // Handle the event
    console.log('Webhook received event type:', event.type);

    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log('Processing payment success for:', paymentIntent.id);
        await handlePaymentSuccess(paymentIntent);
        break;

      case 'payment_intent.payment_failed':
        const failedPayment = event.data.object as Stripe.PaymentIntent;
        console.log('Payment failed:', failedPayment.id);
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}

async function handlePaymentSuccess(paymentIntent: Stripe.PaymentIntent) {
  try {
    console.log('Starting payment success handler for:', paymentIntent.id);
    await connect();

    // Get user ID from metadata
    const userId = paymentIntent.metadata?.userId;
    console.log('Payment intent metadata:', paymentIntent.metadata);
    console.log('User ID from metadata:', userId);

    if (!userId) {
      console.error(
        'No userId found in payment intent metadata:',
        paymentIntent.id
      );
      return;
    }

    // Get pricing settings from database
    const pricingSettings = await getPricingSettings();
    console.log('Pricing settings:', pricingSettings);

    // Determine coins based on amount (convert from cents to dollars)
    const amountInDollars = paymentIntent.amount / 100;
    console.log('Payment amount in dollars:', amountInDollars);
    let coinsToAdd = 0;

    if (amountInDollars === pricingSettings.monthlyPrice) {
      coinsToAdd = pricingSettings.monthlyCoins;
      console.log('Monthly payment detected, coins to add:', coinsToAdd);
    } else if (amountInDollars === pricingSettings.yearlyPrice) {
      coinsToAdd = pricingSettings.yearlyCoins;
      console.log('Yearly payment detected, coins to add:', coinsToAdd);
    } else {
      console.error('Invalid payment amount:', amountInDollars);
      console.log('Expected amounts:', {
        monthly: pricingSettings.monthlyPrice,
        yearly: pricingSettings.yearlyPrice,
      });
      return;
    }

    // Check if payment has already been processed
    const existingUser = await User.findById(userId);
    console.log('Found user:', existingUser ? 'Yes' : 'No');

    if (!existingUser) {
      console.error('User not found:', userId);
      return;
    }

    console.log('User current coins:', existingUser.coins);
    console.log('User processed payments:', existingUser.processedPayments);

    if (existingUser.processedPayments?.includes(paymentIntent.id)) {
      console.log(
        `Payment ${paymentIntent.id} already processed for user ${userId}`
      );
      return;
    }

    console.log('Updating user coins...');
    // Update user coins and mark payment as processed
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $inc: { coins: coinsToAdd },
        $push: { processedPayments: paymentIntent.id },
      },
      { new: true }
    );

    console.log('Updated user:', updatedUser);
    console.log(
      `Payment ${paymentIntent.id} processed successfully. Added ${coinsToAdd} coins to user ${userId}. Total coins: ${updatedUser?.coins}`
    );
  } catch (error) {
    console.error('Error handling payment success:', error);
  }
}
