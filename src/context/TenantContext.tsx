import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export interface Tenant {
    id: string;
    name: string;
    plan: string;
}

interface TenantContextType {
    tenant: Tenant | null;
    loading: boolean;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export const TenantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user } = useAuth();
    const [tenant, setTenant] = useState<Tenant | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user?.tenantId) {
            loadTenant(user.tenantId);
        } else {
            setTenant(null);
        }
    }, [user]);

    const loadTenant = async (tenantId: string) => {
        setLoading(true);
        try {
            // Mock fetching tenant details
            // In real app: await fetch(\`/api/tenants/\${tenantId}\`)
            const mockTenant: Tenant = {
                id: tenantId,
                name: tenantId.includes('admin') ? 'Admin Org' : 'Consumer Corp',
                plan: 'Basic'
            };
            setTenant(mockTenant);
        } catch (error) {
            console.error('Failed to load tenant', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <TenantContext.Provider value={{ tenant, loading }}>
            {children}
        </TenantContext.Provider>
    );
};

export const useTenant = () => {
    const context = useContext(TenantContext);
    if (context === undefined) {
        throw new Error('useTenant must be used within a TenantProvider');
    }
    return context;
};
