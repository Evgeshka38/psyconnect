'use client';

import { useEffect, type ReactNode } from 'react';
import toast from 'react-hot-toast';

import { checkSession, getCurrentUser } from '@/lib/api/auth';

import { getApiErrorMessage, getApiErrorStatus } from '@/lib/api/errors';

import { useAuthStore } from '@/stores/authStore';
import { useFavoritesStore } from '@/stores/favoritesStore';

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const setUser = useAuthStore((state) => state.setUser);

  const clearAuth = useAuthStore((state) => state.clearAuth);

  const setInitializing = useAuthStore((state) => state.setInitializing);

  const setFavorites = useFavoritesStore((state) => state.setFavorites);

  const clearFavorites = useFavoritesStore((state) => state.clearFavorites);

  useEffect(() => {
    const controller = new AbortController();

    const initializeAuth = async () => {
      setInitializing(true);

      try {
        const session = await checkSession(controller.signal);

        if (controller.signal.aborted) {
          return;
        }

        if (!session.isSessionActive) {
          clearFavorites();
          clearAuth();
          return;
        }

        const { favorites, ...user } = await getCurrentUser(controller.signal);

        if (controller.signal.aborted) {
          return;
        }

        setFavorites(favorites.map((psychologist) => psychologist._id));

        setUser(user);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        clearFavorites();
        clearAuth();

        if (getApiErrorStatus(error) !== 401) {
          toast.error(getApiErrorMessage(error, 'Unable to restore your session.'));
        }
      } finally {
        if (!controller.signal.aborted) {
          setInitializing(false);
        }
      }
    };

    void initializeAuth();

    return () => {
      controller.abort();
    };
  }, [setUser, clearAuth, setInitializing, setFavorites, clearFavorites]);

  return <>{children}</>;
}
