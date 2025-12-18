import { loadStripe } from '@stripe/stripe-js';
import { stripeConfig } from '../config/stripe';

// Initialize Stripe
export const stripePromise = stripeConfig.mode === 'live'
    ? loadStripe(stripeConfig.publishableKey)
    : Promise.resolve(null);

export const StripeService = {
    createCheckoutSession: async (priceId: string, tenantId: string) => {
        if (stripeConfig.mode === 'mock') {
            console.log(`Mock Checkout Session Created for tenant ${tenantId} with price:`, priceId);
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 800));
            return { url: '/success?session_id=mock_session_123' };
        }

        // Real implementation would call backend
        // const response = await fetch('/api/create-checkout-session', { body: JSON.stringify({ priceId, tenantId }) });
        // return await response.json();
        throw new Error('Backend not connected');
    },

    getSubscriptionStatus: async (tenantId: string) => {
        if (stripeConfig.mode === 'mock') {
            console.log(`Checking subscription for tenant: ${tenantId}`);
            return { status: 'active', plan: 'Basic Plan', renewalDate: '2025-01-01' };
        }
        return null;
    }
};
