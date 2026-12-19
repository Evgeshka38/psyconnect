'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import { IconHeart, IconUser, IconLoader2 } from '@tabler/icons-react';

import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import Container from '@/components/Container/Container';
import Logo from '@/components/Logo/Logo';

import { useAuthStore } from '@/stores/authStore';
import { useModalStore } from '@/stores/modalStore';
import { useFavoritesStore } from '@/stores/favoritesStore';

import { logoutUser } from '@/lib/api/auth';

import { getApiErrorMessage, getApiErrorStatus } from '@/lib/api/errors';

import styles from './Header.module.css';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();

  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const user = useAuthStore((state) => state.user);

  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  const isInitializing = useAuthStore((state) => state.isInitializing);

  const clearAuth = useAuthStore((state) => state.clearAuth);

  const openModal = useModalStore((state) => state.openModal);

  const clearFavorites = useFavoritesStore((state) => state.clearFavorites);

  const getLinkClassName = (href: string) =>
    pathname === href ? `${styles.navLink} ${styles.active}` : styles.navLink;

  const handleLogout = async () => {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);

    try {
      await logoutUser();
    } catch (error) {
      if (getApiErrorStatus(error) !== 401) {
        toast.error(getApiErrorMessage(error, 'Logout failed. Please try again.'));

        setIsLoggingOut(false);
        return;
      }
    }

    clearAuth();
    clearFavorites();

    await queryClient.cancelQueries();

    queryClient.clear();

    router.replace('/');
    setIsLoggingOut(false);
  };

  return (
    <header className={styles.header}>
      <Container className={styles.container}>
        <Logo />

        <nav aria-label="Main navigation">
          <ul className={styles.navList}>
            <li>
              <Link
                href="/"
                className={getLinkClassName('/')}
                aria-current={pathname === '/' ? 'page' : undefined}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/psychologists"
                className={getLinkClassName('/psychologists')}
                aria-current={pathname === '/psychologists' ? 'page' : undefined}
              >
                Psychologists
              </Link>
            </li>

            {!isInitializing && isLoggedIn && (
              <li>
                <Link
                  href="/favorites"
                  className={getLinkClassName('/favorites')}
                  aria-current={pathname === '/favorites' ? 'page' : undefined}
                >
                  <IconHeart size={18} aria-hidden="true" />
                  Favorites
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div
          className={styles.auth}
          aria-busy={isInitializing}
          style={{
            visibility: isInitializing ? 'hidden' : 'visible',
          }}
        >
          {isLoggedIn ? (
            <>
              <div className={styles.user}>
                <IconUser size={20} aria-hidden="true" />

                <span>Welcome, {user?.name}</span>
              </div>

              <button
                type="button"
                className={styles.secondaryButton}
                onClick={handleLogout}
                disabled={isLoggingOut}
              >
                {isLoggingOut ? <IconLoader2 size={18} aria-hidden="true" /> : 'Log Out'}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => openModal('login')}
                disabled={isInitializing}
              >
                Log In
              </button>

              <button
                type="button"
                className={styles.primaryButton}
                onClick={() => openModal('register')}
                disabled={isInitializing}
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </Container>
    </header>
  );
}
