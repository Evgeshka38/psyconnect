'use client';

import { useMutation, useIsMutating, useQueryClient } from '@tanstack/react-query';

import toast from 'react-hot-toast';

import { addFavorite, removeFavorite } from '@/lib/api/favorites';

import { getApiErrorMessage, getApiErrorStatus } from '@/lib/api/errors';

import { useFavorites } from '@/hooks/useFavorites';

import { useAuthStore } from '@/stores/authStore';
import { useFavoritesStore } from '@/stores/favoritesStore';

import type { Psychologist } from '@/types/psychologist';

interface ToggleFavoriteVariables {
  psychologist: Psychologist;
  userId: string;
  isFavorite: boolean;
}

const mutationKey = ['toggle-favorite'];

export function useToggleFavorite() {
  const queryClient = useQueryClient();

  const user = useAuthStore((state) => state.user);
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const isInitializing = useAuthStore((state) => state.isInitializing);

  const setFavorites = useFavoritesStore((state) => state.setFavorites);

  const favoritesQuery = useFavorites();

  const activeMutations = useIsMutating({
    mutationKey,
  });

  const mutation = useMutation({
    mutationKey,

    mutationFn: ({ psychologist, isFavorite }: ToggleFavoriteVariables) =>
      isFavorite ? removeFavorite(psychologist._id) : addFavorite(psychologist._id),

    onMutate: async ({ userId }) => {
      await queryClient.cancelQueries({
        queryKey: ['favorites', userId],
      });
    },

    onSuccess: async (updatedIds, { psychologist, userId }) => {
      const currentAuth = useAuthStore.getState();

      if (!currentAuth.isLoggedIn || currentAuth.user?.id !== userId) {
        return;
      }

      setFavorites(updatedIds);

      queryClient.setQueryData<Psychologist[]>(['favorites', userId], (previous = []) => {
        const updated = previous.filter((item) => updatedIds.includes(item._id));

        if (
          updatedIds.includes(psychologist._id) &&
          !updated.some((item) => item._id === psychologist._id)
        ) {
          updated.push(psychologist);
        }

        return updated;
      });

      await queryClient.invalidateQueries({
        queryKey: ['favorites', userId],
      });
    },

    onError: (error, { userId }) => {
      if (useAuthStore.getState().user?.id !== userId) {
        return;
      }

      if (getApiErrorStatus(error) === 401) {
        useAuthStore.getState().clearAuth();
        useFavoritesStore.getState().clearFavorites();

        queryClient.removeQueries({
          queryKey: ['favorites', userId],
        });

        toast.error('Sign in required', {
          id: 'sign-in-required',
        });

        return;
      }

      toast.error(getApiErrorMessage(error, 'Unable to update favorites. Please try again.'));
    },
  });

  const toggleFavorite = (psychologist: Psychologist) => {
    if (isInitializing) {
      return;
    }

    if (!isLoggedIn || !user) {
      toast.error('Sign in required', {
        id: 'sign-in-required',
      });

      return;
    }

    if (queryClient.isMutating({ mutationKey }) > 0) {
      return;
    }

    const favorites = queryClient.getQueryData<Psychologist[]>(['favorites', user.id]);

    if (!favorites) {
      if (favoritesQuery.isError) {
        toast.error('Unable to load favorites.');
        void favoritesQuery.refetch();
      }

      return;
    }

    const isFavorite = favorites.some((item) => item._id === psychologist._id);

    mutation.mutate({
      psychologist,
      userId: user.id,
      isFavorite,
    });
  };

  return {
    toggleFavorite,
    isPending: activeMutations > 0,
  };
}
