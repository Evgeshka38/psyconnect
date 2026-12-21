'use client';

import { useEffect, type ReactNode } from 'react';

import { useFavorites } from '@/hooks/useFavorites';
import { useAuthStore } from '@/stores/authStore';
import { useFavoritesStore } from '@/stores/favoritesStore';

interface FavoritesProviderProps {
  children: ReactNode;
}

export default function FavoritesProvider({ children }: FavoritesProviderProps) {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  const isInitializing = useAuthStore((state) => state.isInitializing);

  const setFavorites = useFavoritesStore((state) => state.setFavorites);

  const clearFavorites = useFavoritesStore((state) => state.clearFavorites);

  const { data } = useFavorites();

  useEffect(() => {
    if (isInitializing) {
      return;
    }

    if (!isLoggedIn) {
      clearFavorites();
      return;
    }

    if (data) {
      setFavorites(data.map((psychologist) => psychologist._id));
    }
  }, [data, isLoggedIn, isInitializing, setFavorites, clearFavorites]);

  return <>{children}</>;
}
