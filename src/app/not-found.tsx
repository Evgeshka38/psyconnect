import Link from 'next/link';
import { IconArrowLeft } from '@tabler/icons-react';

import Container from '@/components/Container/Container';

import styles from './not-found.module.css';

export default function NotFoundPage() {
  return (
    <section className={styles.page}>
      <Container>
        <div className={styles.content}>
          <span className={styles.code} aria-hidden="true">
            404
          </span>

          <h1 className={styles.title}>Page not found</h1>

          <p className={styles.description}>
            Sorry, the page you are looking for does not exist or has been moved.
          </p>

          <Link href="/" className={styles.button}>
            <IconArrowLeft size={18} stroke={1.5} aria-hidden="true" />
            Back to Home
          </Link>
        </div>
      </Container>
    </section>
  );
}
