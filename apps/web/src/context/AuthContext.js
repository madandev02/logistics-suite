import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(() => window.localStorage.getItem('logistics-suite-token'));
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
        async function loadSession() {
            if (!token) {
                setUser(null);
                setIsLoading(false);
                return;
            }
            try {
                const response = await api.get('/auth/me');
                setUser(response.data.data?.user ?? null);
            }
            catch {
                window.localStorage.removeItem('logistics-suite-token');
                setToken(null);
                setUser(null);
            }
            finally {
                setIsLoading(false);
            }
        }
        void loadSession();
    }, [token]);
    async function signIn(email, password) {
        const response = await api.post('/auth/login', { email, password });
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
        }
        finally {
            window.localStorage.removeItem('logistics-suite-token');
            setToken(null);
            setUser(null);
        }
    }
    const value = useMemo(() => ({ user, token, isLoading, signIn, signOut }), [user, token, isLoading]);
    return _jsx(AuthContext.Provider, { value: value, children: children });
}
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context)
        throw new Error('useAuth must be used inside AuthProvider');
    return context;
}
