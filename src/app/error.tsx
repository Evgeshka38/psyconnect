'use client';

import Link from 'next/link';

import { IconAlertCircle, IconRefresh, IconArrowLeft } from '@tabler/icons-react';

import Container from '@/components/Container/Container';

import styles from './error.module.css';

interface ErrorPageProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <section className={styles.page}>
      <Container>
        <div className={styles.content}>
          <div className={styles.iconWrapper}>
            <IconAlertCircle size={48} stroke={1.5} aria-hidden="true" />
          </div>

          <h1 className={styles.title}>Something went wrong</h1>

          <p className={styles.description}>
            We encountered an unexpected error. Please try again or return to the home page.
          </p>

          <div className={styles.actions}>
            <Link href="/" className={styles.homeButton}>
              <IconArrowLeft size={18} stroke={1.5} aria-hidden="true" />
              Back to Home
            </Link>

            <button type="button" className={styles.retryButton} onClick={reset}>
              <IconRefresh size={18} stroke={1.5} aria-hidden="true" />
              Try again
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
