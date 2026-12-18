'use client';

import ModalOverlay from '@/components/ModalOverlay/ModalOverlay';
import { useModalStore } from '@/stores/modalStore';

export default function ModalManager() {
  const activeModal = useModalStore((state) => state.activeModal);
  const closeModal = useModalStore((state) => state.closeModal);

  if (!activeModal) {
    return null;
  }

  if (activeModal === 'register') {
    return (
      <ModalOverlay title="Create an Account" onClose={closeModal}>
        <p>Join PsyConnect to save your favorite specialists and book sessions.</p>
      </ModalOverlay>
    );
  }

  return (
    <ModalOverlay title="Welcome Back" onClose={closeModal}>
      <p>Log in to access your favorites and bookings.</p>
    </ModalOverlay>
  );
}
