'use client';

import React, { createContext, useState, useEffect, useContext } from 'react';
import { loadUser, login, register } from '@/lib/api';

interface User {
    id: string;
    name: string;
    email: string;
    cart: any[];
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    loginUser: (data: any) => Promise<void>;
    registerUser: (data: any) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            loadUser()
                .then(res => {
                    setUser(res.data);
                    setLoading(false);
                })
                .catch(() => {
                    localStorage.removeItem('token');
                    setLoading(false);
                });
        } else {
            setLoading(false);
        }
    }, []);

    const loginUser = async (data: any) => {
        const res = await login(data);
        localStorage.setItem('token', res.data.token);
        setUser(res.data.user);
    };

    const registerUser = async (data: any) => {
        const res = await register(data);
        localStorage.setItem('token', res.data.token);
        setUser(res.data.user);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, loginUser, registerUser, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
