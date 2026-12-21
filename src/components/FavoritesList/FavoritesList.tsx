'use client';

import { useEffect } from 'react';
import { IconLoader2 } from '@tabler/icons-react';
import toast from 'react-hot-toast';

import PsychologistCard from '@/components/PsychologistCard/PsychologistCard';
import EmptyStateFavorites from '@/components/EmptyStateFavorites/EmptyStateFavorites';

import { useFavorites } from '@/hooks/useFavorites';
import { useToggleFavorite } from '@/hooks/useToggleFavorite';

import { getApiErrorMessage, getApiErrorStatus } from '@/lib/api/errors';

import { useAuthStore } from '@/stores/authStore';
import { useFavoritesStore } from '@/stores/favoritesStore';
import { useModalStore } from '@/stores/modalStore';

import styles from './FavoritesList.module.css';

export default function FavoritesList() {
  const { data: favorites = [], error, isPending, isError, refetch } = useFavorites();

  const { toggleFavorite, isPending: isUpdatingFavorites } = useToggleFavorite();

  const clearAuth = useAuthStore((state) => state.clearAuth);

  const clearFavorites = useFavoritesStore((state) => state.clearFavorites);

  const openBooking = useModalStore((state) => state.openBooking);

  useEffect(() => {
    if (!error) {
      return;
    }

    if (getApiErrorStatus(error) === 401) {
      clearFavorites();
      clearAuth();

      return;
    }

    toast.error(getApiErrorMessage(error, 'Unable to load favorites. Please try again.'), {
      id: 'favorites-error',
    });
  }, [error, clearAuth, clearFavorites]);

  if (isPending) {
    return (
      <div className={styles.status} role="status">
        <IconLoader2 size={32} className={styles.spinner} aria-hidden="true" />

        <span>Loading favorites...</span>
      </div>
    );
  }

  if (isError && !favorites.length) {
    return (
      <div className={styles.status}>
        <p>Unable to load favorites.</p>

        <button type="button" className={styles.button} onClick={() => void refetch()}>
          Try again
        </button>
      </div>
    );
  }

  if (!favorites.length) {
    return <EmptyStateFavorites />;
  }

  return (
    <section className={styles.section} aria-label="Favorite psychologists">
      <ul className={styles.list}>
        {favorites.map((psychologist) => (
          <li key={psychologist._id} className={styles.item}>
            <PsychologistCard
              psychologist={psychologist}
              onToggleFavorite={isUpdatingFavorites ? undefined : toggleFavorite}
              onBookSession={openBooking}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
