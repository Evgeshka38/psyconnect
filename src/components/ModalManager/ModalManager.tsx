'use client';

import ModalOverlay from '@/components/ModalOverlay/ModalOverlay';
import RegistrationForm from '@/components/RegistrationForm/RegistrationForm';
import LoginForm from '@/components/LoginForm/LoginForm';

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
        <RegistrationForm />
      </ModalOverlay>
    );
  }

  if (activeModal === 'login') {
    return (
      <ModalOverlay title="Welcome Back" onClose={closeModal}>
        <LoginForm />
      </ModalOverlay>
    );
  }

  return null;
}
