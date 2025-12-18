export const stripeConfig = {
    publishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_mock_key',
    mode: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ? 'live' : 'mock',
    prices: {
        basic: {
            id: import.meta.env.VITE_STRIPE_PRICE_BASIC || 'price_mock_basic',
            amount: 100, // $1.00
            name: 'Basic Plan',
            currency: 'usd'
        }
    }
};
