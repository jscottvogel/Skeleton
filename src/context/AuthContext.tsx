import React, { createContext, useContext, useState, useEffect } from 'react';
import { signOut as amplifySignOut } from 'aws-amplify/auth';
import { isMockMode } from '../config/amplify';

export type UserRole = 'admin' | 'consumer';

export interface User {
  username: string;
  role: UserRole;
  email: string;
  tenantId: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (role: UserRole) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const stored = localStorage.getItem('mock_user');
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (role: UserRole) => {
    if (isMockMode) {
      const mockUser: User = {
        username: role === 'admin' ? 'admin_user' : 'consumer_user',
        role: role,
        email: `${role}@example.com`,
        tenantId: role === 'admin' ? 'tenant_admin_XYZ' : 'tenant_consumer_ABC'
      };
      setUser(mockUser);
      localStorage.setItem('mock_user', JSON.stringify(mockUser));
      return;
    }
    // Real Amplify SignIn would go here
  };

  const signOut = async () => {
    if (isMockMode) {
      setUser(null);
      localStorage.removeItem('mock_user');
      return;
    }
    await amplifySignOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
