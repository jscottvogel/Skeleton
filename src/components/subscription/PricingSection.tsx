import { useState } from 'react';
import { StripeService } from '../../services/StripeService';
import { stripeConfig } from '../../config/stripe';
import { Check, Loader2 } from 'lucide-react';

import { useTenant } from '../../context/TenantContext';

export default function PricingSection() {
    const [loading, setLoading] = useState(false);
    const { tenant } = useTenant();

    const handleSubscribe = async (priceId: string) => {
        if (!tenant) {
            alert('Internal Error: No tenant context');
            return;
        }

        setLoading(true);
        try {
            const { url } = await StripeService.createCheckoutSession(priceId, tenant.id);
            if (url) {
                if (stripeConfig.mode === 'mock') {
                    alert(`Mock Checkout: Redirecting to ${url}`);
                } else {
                    window.location.href = url;
                }
            }
        } catch (error) {
            console.error('Checkout error:', error);
            alert('Failed to start checkout');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="py-8">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-slate-900">Simple, Transparent Pricing</h2>
                <p className="text-slate-500 mt-2">Start with our $1 plan. No hidden fees.</p>
            </div>

            <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200 hover:border-indigo-500 transition-colors">
                <div className="p-8 bg-slate-50 border-b border-slate-100">
                    <h3 className="text-xl font-semibold text-slate-900">{stripeConfig.prices.basic.name}</h3>
                    <div className="mt-4 flex items-baseline text-slate-900">
                        <span className="text-5xl font-extrabold tracking-tight">$1</span>
                        <span className="ml-1 text-xl font-semibold text-slate-500">/mo</span>
                    </div>
                    <p className="mt-4 text-sm text-slate-500">
                        Perfect for getting started.
                    </p>
                </div>
                <div className="px-8 pt-6 pb-8">
                    <ul role="list" className="space-y-4 mb-8">
                        {['Access to dashboard', 'Basic reporting', 'Email support', 'Cancel anytime'].map((feature) => (
                            <li key={feature} className="flex items-start">
                                <div className="flex-shrink-0">
                                    <Check className="w-5 h-5 text-green-500" />
                                </div>
                                <p className="ml-3 text-sm text-slate-700">{feature}</p>
                            </li>
                        ))}
                    </ul>
                    <button
                        onClick={() => handleSubscribe(stripeConfig.prices.basic.id)}
                        disabled={loading}
                        className="w-full flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Subscribe Now'}
                    </button>

                    {stripeConfig.mode === 'mock' && (
                        <p className="text-xs text-center text-amber-600 mt-3 bg-amber-50 py-1 rounded">
                            Mock Mode: Payment will simulate successfully.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
