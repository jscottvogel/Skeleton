import { Link } from 'react-router-dom';

export default function ConsumerDashboard() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-slate-900">My Dashboard</h1>

            <div className="p-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl text-white shadow-lg">
                <h2 className="text-2xl font-bold mb-2">Welcome to your workspace!</h2>
                <p className="opacity-90 max-w-xl">This is where you can manage your subscription and view your content.</p>
                <Link to="/subscription" className="inline-block mt-6 px-6 py-2 bg-white text-indigo-600 font-bold rounded-lg hover:bg-opacity-90 transition">
                    Manage Subscription
                </Link>
            </div>

            <div className="p-6 bg-white rounded-xl border border-slate-200 text-center py-20">
                <p className="text-slate-400">Content will appear here based on your subscription tier.</p>
            </div>
        </div>
    );
}
