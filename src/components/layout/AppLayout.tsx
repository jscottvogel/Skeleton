import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react';

export default function AppLayout() {
    const { user, signOut } = useAuth();

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center shadow-sm">
                <Link to="/" className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    SaaS Platform
                </Link>
                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                <UserIcon className="w-4 h-4" />
                                <span>{user.username} ({user.role})</span>
                            </div>
                            <button
                                onClick={() => signOut()}
                                className="text-slate-500 hover:text-red-600 transition-colors p-2 rounded-full hover:bg-slate-100"
                                title="Sign Out"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="text-sm font-medium text-blue-600 hover:text-blue-700">
                            Sign In
                        </Link>
                    )}
                </div>
            </header>
            <main className="flex-1 container mx-auto p-6">
                <Outlet />
            </main>
        </div>
    );
}
