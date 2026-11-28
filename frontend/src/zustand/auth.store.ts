import { create } from 'zustand';
import type { User } from '../modules/auth/auth.types';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isInitialized: boolean;

    setUser: (user: User) => void;
    setInitialized: (value: boolean) => void;
    clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: false,
    isInitialized: false,

    setUser: (user) => set({
        user, isAuthenticated: true, isInitialized: true
    }),
    setInitialized: (value) => set({
        isInitialized: value
    }),
    clearAuth: () => set({
        user: null,
        isAuthenticated: false,
        isInitialized: true
    })
}))