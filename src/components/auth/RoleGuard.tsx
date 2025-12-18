import { Navigate } from 'react-router-dom';
import type { UserRole } from '../../context/AuthContext';
import { useAuth } from '../../context/AuthContext';

interface RoleGuardProps {
    allowedRole: UserRole;
    children: React.ReactNode;
}

export default function RoleGuard({ allowedRole, children }: RoleGuardProps) {
    const { user } = useAuth();

    if (!user || user.role !== allowedRole) {
        // Redirect to their own dashboard if logged in but wrong role, or home
        return <Navigate to={user?.role === 'admin' ? '/admin' : '/dashboard'} replace />;
    }

    return <>{children}</>;
}
