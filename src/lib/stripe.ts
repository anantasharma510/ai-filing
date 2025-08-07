// Stripe configuration
// To use this, install Stripe: npm install stripe

// import Stripe from 'stripe';

// export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
//   apiVersion: '2024-12-18.acacia',
// });

// Mock Stripe for development
export const stripe = {
  paymentIntents: {
    create: async (params: {
      amount: number;
      currency: string;
      automatic_payment_methods?: { enabled: boolean };
    }) => {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 100));

      return {
        id: 'pi_mock_' + Date.now(),
        client_secret:
          'pi_mock_secret_' + Math.random().toString(36).substr(2, 9),
        amount: params.amount,
        currency: params.currency,
        status: 'requires_payment_method',
        created: Date.now(),
      };
    },
  },
  paymentMethods: {
    create: async (params: { type: string; card: { token: string } }) => {
      await new Promise((resolve) => setTimeout(resolve, 100));

      return {
        id: 'pm_mock_' + Date.now(),
        type: 'card',
        card: {
          brand: 'visa',
          last4: '4242',
          exp_month: 12,
          exp_year: 2025,
        },
      };
    },
  },
};
