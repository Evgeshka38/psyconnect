import { create } from 'zustand';
import type { User } from '@/types/auth';

interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  isInitializing: boolean;

  setUser: (user: User) => void;
  setInitializing: (value: boolean) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoggedIn: false,
  isInitializing: true,

  setUser: (user) =>
    set({
      user,
      isLoggedIn: true,
      isInitializing: false,
    }),

  setInitializing: (value) =>
    set({
      isInitializing: value,
    }),

  clearAuth: () =>
    set({
      user: null,
      isLoggedIn: false,
      isInitializing: false,
    }),
}));
