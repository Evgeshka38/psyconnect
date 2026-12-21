'use client';

import { IconLock, IconX } from '@tabler/icons-react';

import { useModalStore } from '@/stores/modalStore';

import styles from './ToastNotification.module.css';

interface ToastNotificationProps {
  onClose: () => void;
}

export default function ToastNotification({ onClose }: ToastNotificationProps) {
  const openModal = useModalStore((state) => state.openModal);

  const handleLogin = () => {
    onClose();
    openModal('login');
  };

  return (
    <div className={styles.toast} role="status">
      <div className={styles.icon}>
        <IconLock size={24} stroke={1.5} aria-hidden="true" />
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>Sign in required</h3>

        <p className={styles.description}>
          Please log in or create an account to save specialists to your favorites.
        </p>

        <button type="button" className={styles.loginButton} onClick={handleLogin}>
          Log In
        </button>
      </div>

      <button
        type="button"
        className={styles.closeButton}
        onClick={onClose}
        aria-label="Close notification"
      >
        <IconX size={18} stroke={1.5} aria-hidden="true" />
      </button>
    </div>
  );
}
