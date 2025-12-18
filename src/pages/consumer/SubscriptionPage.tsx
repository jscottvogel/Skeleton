import PricingSection from '../../components/subscription/PricingSection';

export default function SubscriptionPage() {
    return (
        <div className="space-y-6">
            <div className='flex items-center justify-between'>
                <h1 className="text-3xl font-bold text-slate-900">Subscription Management</h1>
            </div>

            <PricingSection />
        </div>
    );
}
