'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconHeart, IconUser } from '@tabler/icons-react';

import Container from '@/components/Container/Container';
import Logo from '@/components/Logo/Logo';

import { useAuthStore } from '@/stores/authStore';
import { useModalStore } from '@/stores/modalStore';

import styles from './Header.module.css';

export default function Header() {
  const pathname = usePathname();

  const user = useAuthStore((state) => state.user);
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const openModal = useModalStore((state) => state.openModal);

  const getLinkClassName = (href: string) =>
    pathname === href ? `${styles.navLink} ${styles.active}` : styles.navLink;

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

            {isLoggedIn && (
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

        <div className={styles.auth}>
          {isLoggedIn ? (
            <>
              <div className={styles.user}>
                <IconUser size={20} aria-hidden="true" />
                <span>Welcome, {user?.name}</span>
              </div>

              <button type="button" className={styles.secondaryButton}>
                Log Out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => openModal('login')}
              >
                Log In
              </button>

              <button
                type="button"
                className={styles.primaryButton}
                onClick={() => openModal('register')}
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
