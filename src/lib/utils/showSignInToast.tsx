'use client';

import toast from 'react-hot-toast';

import ToastNotification from '@/components/ToastNotification/ToastNotification';

const SIGN_IN_TOAST_ID = 'sign-in-required';

export function showSignInToast() {
  toast.custom(
    (notification) =>
      notification.visible ? (
        <ToastNotification onClose={() => toast.dismiss(notification.id)} />
      ) : null,
    {
      id: SIGN_IN_TOAST_ID,
      duration: 6000,
      position: 'bottom-right',
    },
  );
}
