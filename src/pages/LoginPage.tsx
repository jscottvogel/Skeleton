import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, User } from 'lucide-react';

export default function LoginPage() {
    const { user, signIn } = useAuth();
    const navigate = useNavigate();
    // const location = useLocation();
    // const from = location.state?.from?.pathname || '/'; // Unused for now, maybe used later for redirect back

    useEffect(() => {
        if (user) {
            if (user.role === 'admin') navigate('/admin');
            else navigate('/dashboard');
        }
    }, [user, navigate]);

    const handleLogin = async (role: 'admin' | 'consumer') => {
        await signIn(role);
        // Navigation handled by effect
    };

    return (
        <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-xl shadow-lg border border-slate-100">
            <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Welcome Back</h1>

            <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <h3 className="font-semibold text-blue-900 mb-2">Mock Login Mode</h3>
                    <p className="text-sm text-blue-800 mb-4">Select a role to simulate authentication.</p>

                    <div className="grid grid-cols-1 gap-3">
                        <button
                            onClick={() => handleLogin('admin')}
                            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-all shadow-md hover:shadow-lg active:scale-95"
                        >
                            <Shield className="w-5 h-5" />
                            Sign in as Administrator
                        </button>

                        <button
                            onClick={() => handleLogin('consumer')}
                            className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-white border-2 border-slate-200 hover:border-slate-300 text-slate-700 rounded-lg font-medium transition-all hover:bg-slate-50 active:scale-95"
                        >
                            <User className="w-5 h-5" />
                            Sign in as Consumer
                        </button>
                    </div>
                </div>

                <div className="text-center text-xs text-slate-400 mt-4">
                    Powered by AWS Amplify (Mocked)
                </div>
            </div>
        </div>
    );
}
