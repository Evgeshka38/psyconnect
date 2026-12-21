import Link from 'next/link';
import { IconHeart } from '@tabler/icons-react';

import styles from './EmptyStateFavorites.module.css';

export default function EmptyStateFavorites() {
  return (
    <section className={styles.emptyState} aria-label="Empty favorites">
      <div className={styles.iconWrapper}>
        <IconHeart size={32} stroke={1.5} aria-hidden="true" />
      </div>

      <h2 className={styles.title}>You haven&apos;t saved any specialists yet.</h2>

      <p className={styles.description}>
        Browse our catalog and tap the heart icon to add specialists to your favorites.
      </p>

      <Link href="/psychologists" className={styles.button}>
        Browse Psychologists
      </Link>
    </section>
  );
}
