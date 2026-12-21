'use client';

import { useEffect } from 'react';
import { IconLoader2 } from '@tabler/icons-react';
import toast from 'react-hot-toast';

import PsychologistCard from '@/components/PsychologistCard/PsychologistCard';

import { usePsychologists } from '@/hooks/usePsychologists';
import { useToggleFavorite } from '@/hooks/useToggleFavorite';
import { useModalStore } from '@/stores/modalStore';

import { getApiErrorMessage } from '@/lib/api/errors';

import type { PsychologistFilters } from '@/types/filters';

import styles from './PsychologistsList.module.css';

interface PsychologistsListProps {
  filters: PsychologistFilters;
  onClearFilters: () => void;
}

export default function PsychologistsList({ filters, onClearFilters }: PsychologistsListProps) {
  const {
    data,
    error,
    isPending,
    isError,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = usePsychologists(filters);

  const { toggleFavorite, isPending: isUpdatingFavorites } = useToggleFavorite();

  const openBooking = useModalStore((state) => state.openBooking);

  const psychologists = data?.pages.flatMap((page) => page.items) ?? [];

  useEffect(() => {
    if (error) {
      toast.error(getApiErrorMessage(error, 'Unable to load specialists. Please try again.'), {
        id: 'psychologists-error',
      });
    }
  }, [error]);

  if (isPending) {
    return (
      <div className={styles.status} role="status">
        <IconLoader2 size={32} className={styles.spinner} aria-hidden="true" />

        <span>Loading specialists...</span>
      </div>
    );
  }

  if (isError && !psychologists.length) {
    return (
      <div className={styles.status}>
        <p>Unable to load specialists.</p>

        <button type="button" className={styles.button} onClick={() => void refetch()}>
          Try again
        </button>
      </div>
    );
  }

  if (!psychologists.length) {
    return (
      <div className={styles.status}>
        <h2>No specialists found</h2>

        <p>Try adjusting your filters to find the right specialist for you.</p>

        <button type="button" className={styles.button} onClick={onClearFilters}>
          Clear filters
        </button>
      </div>
    );
  }

  return (
    <section className={styles.section} aria-label="Psychologists list">
      <ul className={styles.list}>
        {psychologists.map((psychologist) => (
          <li key={psychologist._id} className={styles.item}>
            <PsychologistCard
              psychologist={psychologist}
              onToggleFavorite={isUpdatingFavorites ? undefined : toggleFavorite}
              onBookSession={openBooking}
            />
          </li>
        ))}
      </ul>

      {hasNextPage && (
        <div className={styles.pagination}>
          <button
            type="button"
            className={styles.loadMoreButton}
            disabled={isFetchingNextPage}
            aria-busy={isFetchingNextPage}
            onClick={() => void fetchNextPage()}
          >
            {isFetchingNextPage && (
              <IconLoader2 size={18} className={styles.spinner} aria-hidden="true" />
            )}
            Load more psychologists
          </button>
        </div>
      )}
    </section>
  );
}
