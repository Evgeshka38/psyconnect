'use client';

import { IconSearchOff } from '@tabler/icons-react';

import styles from './EmptyState.module.css';

interface EmptyStateProps {
  onClearFilters: () => void;
}

export default function EmptyState({ onClearFilters }: EmptyStateProps) {
  return (
    <section className={styles.emptyState} aria-label="No specialists found">
      <div className={styles.iconWrapper}>
        <IconSearchOff size={32} stroke={1.5} aria-hidden="true" />
      </div>

      <h2 className={styles.title}>No specialists found</h2>

      <p className={styles.description}>
        Try adjusting your filters to find the right specialist for you.
      </p>

      <button type="button" className={styles.button} onClick={onClearFilters}>
        Clear filters
      </button>
    </section>
  );
}
