import { createContext, useState, useContext, type ReactNode } from 'react';
import { type AuthUser, type UserRole } from '../types';

interface AuthContextType {
  user: AuthUser | null;
  loginAs: (role: UserRole, details?: Partial<AuthUser>) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);

  const loginAs = (role: UserRole, details?: Partial<AuthUser>) => {
    if (role === 'guest') {
      setUser({ fullName: 'Guest_User', role: 'guest' });
    } else {
      setUser({
        documentId: details?.documentId || '',
        firstName: details?.firstName || '',
        lastName: details?.lastName || '',
        fullName: details?.fullName || 'Usuario Registrado',
        role
      });
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loginAs, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
};