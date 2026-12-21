'use client';

import { useEffect } from 'react';
import { IconLoader2 } from '@tabler/icons-react';
import toast from 'react-hot-toast';

import PsychologistCard from '@/components/PsychologistCard/PsychologistCard';
import SkeletonCard from '@/components/SkeletonCard/SkeletonCard';
import EmptyState from '@/components/EmptyState/EmptyState';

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
      <section className={styles.section} aria-label="Loading specialists" aria-busy="true">
        <ul className={styles.list}>
          {Array.from({ length: 4 }, (_, index) => (
            <li key={`skeleton-${index}`} className={styles.item} aria-hidden="true">
              <SkeletonCard />
            </li>
          ))}
        </ul>
      </section>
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
    return <EmptyState onClearFilters={onClearFilters} />;
  }

  return (
    <section
      className={styles.section}
      aria-label="Psychologists list"
      aria-busy={isFetchingNextPage}
    >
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

        {isFetchingNextPage &&
          Array.from({ length: 4 }, (_, index) => (
            <li key={`next-skeleton-${index}`} className={styles.item} aria-hidden="true">
              <SkeletonCard />
            </li>
          ))}
      </ul>

      <div className={styles.pagination}>
        {hasNextPage ? (
          <button
            type="button"
            className={styles.loadMoreButton}
            disabled={isFetchingNextPage}
            aria-busy={isFetchingNextPage}
            aria-label={
              isFetchingNextPage ? 'Loading more psychologists' : 'Load more psychologists'
            }
            onClick={() => void fetchNextPage()}
          >
            {isFetchingNextPage ? (
              <IconLoader2 size={20} className={styles.spinner} aria-hidden="true" />
            ) : (
              'Load more psychologists'
            )}
          </button>
        ) : !isError ? (
          <p className={styles.endMessage} role="status">
            You&apos;ve seen all specialists.
          </p>
        ) : (
          <button type="button" className={styles.button} onClick={() => void refetch()}>
            Try again
          </button>
        )}
      </div>
    </section>
  );
}
