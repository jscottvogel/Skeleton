import { BarChart3, Users, Settings } from 'lucide-react';

export default function AdminDashboard() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                    Export Report
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium text-slate-500">Total Revenue</h3>
                        <BarChart3 className="w-5 h-5 text-green-500" />
                    </div>
                    <p className="text-3xl font-bold text-slate-900">$12,450</p>
                    <span className="text-xs text-green-600 font-medium">+12% from last month</span>
                </div>

                <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium text-slate-500">Active Users</h3>
                        <Users className="w-5 h-5 text-blue-500" />
                    </div>
                    <p className="text-3xl font-bold text-slate-900">1,240</p>
                    <span className="text-xs text-blue-600 font-medium">+5 new today</span>
                </div>

                <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-medium text-slate-500">System Status</h3>
                        <Settings className="w-5 h-5 text-slate-400" />
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-green-500"></span>
                        <span className="font-medium text-slate-700">Operational</span>
                    </div>
                </div>
            </div>

            {/* TODO: Add User Management Table Here */}
        </div>
    );
}
