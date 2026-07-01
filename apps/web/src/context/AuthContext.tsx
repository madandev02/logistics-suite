import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import api from '../services/api';
import type { ApiResponse, AuthUser } from '../types';

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(() => window.localStorage.getItem('logistics-suite-token'));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadSession() {
      if (!token) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      try {
        const response = await api.get<ApiResponse<{ user: AuthUser }>>('/auth/me');
        setUser(response.data.data?.user ?? null);
      } catch {
        window.localStorage.removeItem('logistics-suite-token');
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }

    void loadSession();
  }, [token]);

  async function signIn(email: string, password: string) {
    const response = await api.post<ApiResponse<{ token: string; user: AuthUser }>>('/auth/login', { email, password });
    const authToken = response.data.data?.token;
    const authUser = response.data.data?.user;

    if (!authToken || !authUser) {
      throw new Error('Login failed');
    }

    window.localStorage.setItem('logistics-suite-token', authToken);
    setToken(authToken);
    setUser(authUser);
  }

  async function signOut() {
    try {
      await api.post('/auth/logout');
    } finally {
      window.localStorage.removeItem('logistics-suite-token');
      setToken(null);
      setUser(null);
    }
  }

  const value = useMemo(() => ({ user, token, isLoading, signIn, signOut }), [user, token, isLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) throw new Error('useAuth must be used inside AuthProvider');

  return context;
}