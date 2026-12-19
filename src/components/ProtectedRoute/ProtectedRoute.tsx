'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';

import { useAuthStore } from '@/stores/authStore';
import { useModalStore } from '@/stores/modalStore';

import styles from './ProtectedRoute.module.css';

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();

  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const isInitializing = useAuthStore((state) => state.isInitializing);

  const openModal = useModalStore((state) => state.openModal);

  useEffect(() => {
    if (!isInitializing && !isLoggedIn) {
      router.replace('/');
      openModal('login');
    }
  }, [isInitializing, isLoggedIn, router, openModal]);

  if (isInitializing) {
    return (
      <div className={styles.loading} role="status" aria-label="Checking authentication">
        <span className={styles.spinner} aria-hidden="true" />
      </div>
    );
  }

  if (!isLoggedIn) {
    return null;
  }

  return <>{children}</>;
}
