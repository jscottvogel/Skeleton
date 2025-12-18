import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Amplify } from 'aws-amplify';
import { amplifyConfig } from './config/amplify';
import { AuthProvider } from './context/AuthContext';

import { TenantProvider } from './context/TenantContext'; // Import TenantProvider
import AppLayout from './components/layout/AppLayout';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/Dashboard';
import ConsumerDashboard from './pages/consumer/Dashboard';
import SubscriptionPage from './pages/consumer/SubscriptionPage';
import RequireAuth from './components/auth/RequireAuth';
import RoleGuard from './components/auth/RoleGuard';

// Configure Amplify
Amplify.configure(amplifyConfig);

// Placeholders
const LandingPage = () => <div className="p-10 text-center"><h1 className="text-4xl font-bold mb-4">Welcome to SaaS Skeleton</h1><p className="mb-4 text-slate-600">A configurable platform.</p><a href="/login" className="text-blue-600 hover:underline">Go to Login</a></div>;

function App() {
  return (
    <AuthProvider>
      <TenantProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />

              {/* Protected Routes */}
              <Route element={<RequireAuth />}>
                <Route path="/admin" element={
                  <RoleGuard allowedRole="admin">
                    <AdminDashboard />
                  </RoleGuard>
                } />
                <Route path="/dashboard" element={
                  <RoleGuard allowedRole="consumer">
                    <ConsumerDashboard />
                  </RoleGuard>
                } />
                <Route path="/subscription" element={
                  <RoleGuard allowedRole="consumer">
                    <SubscriptionPage />
                  </RoleGuard>
                } />
                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </TenantProvider>
    </AuthProvider>
  );
}

export default App;
