'use client';

import { useQuery } from '@tanstack/react-query';

import { getFavorites } from '@/lib/api/favorites';
import { useAuthStore } from '@/stores/authStore';

export function useFavorites() {
  const user = useAuthStore((state) => state.user);

  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  const isInitializing = useAuthStore((state) => state.isInitializing);

  return useQuery({
    queryKey: ['favorites', user?.id],

    queryFn: ({ signal }) => getFavorites(signal),

    enabled: isLoggedIn && !isInitializing && Boolean(user?.id),

    staleTime: 0,
  });
}
