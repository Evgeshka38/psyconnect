'use client';

import { Formik, Form } from 'formik';
import { IconMail, IconLock, IconLoader2 } from '@tabler/icons-react';
import toast from 'react-hot-toast';

import FormField from '@/components/FormField/FormField';

import { useModalStore } from '@/stores/modalStore';
import { useAuthStore } from '@/stores/authStore';

import { loginSchema } from '@/lib/validation/auth';
import { loginUser } from '@/lib/api/auth';
import { getApiErrorMessage, getApiErrorStatus } from '@/lib/api/errors';

import type { LoginCredentials } from '@/types/auth';

import sharedStyles from '@/styles/auth-form.module.css';
import styles from './LoginForm.module.css';

const initialValues: LoginCredentials = {
  email: '',
  password: '',
};

export default function LoginForm() {
  const openModal = useModalStore((state) => state.openModal);
  const closeModal = useModalStore((state) => state.closeModal);
  const setUser = useAuthStore((state) => state.setUser);

  const handleSubmit = async (values: LoginCredentials): Promise<void> => {
    try {
      const { user } = await loginUser({
        email: values.email.trim(),
        password: values.password,
      });

      setUser(user);
      closeModal();
    } catch (error) {
      if (getApiErrorStatus(error) === 401) {
        toast.error('Invalid email or password.');

        return;
      }

      toast.error(getApiErrorMessage(error, 'Login failed. Please try again.'));
    }
  };

  return (
    <div className={styles.login}>
      <p className={sharedStyles.description}>Log in to access your favorites and bookings.</p>

      <Formik initialValues={initialValues} validationSchema={loginSchema} onSubmit={handleSubmit}>
        {({ isSubmitting }) => (
          <Form className={sharedStyles.form} noValidate>
            <div className={sharedStyles.fields}>
              <FormField
                name="email"
                label="Email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                icon={<IconMail size={18} />}
                disabled={isSubmitting}
              />

              <FormField
                name="password"
                label="Password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                icon={<IconLock size={18} />}
                disabled={isSubmitting}
              />
            </div>

            <button type="submit" className={sharedStyles.submitButton} disabled={isSubmitting}>
              {isSubmitting && (
                <IconLoader2 size={18} className={sharedStyles.spinner} aria-hidden="true" />
              )}
              Log In
            </button>
          </Form>
        )}
      </Formik>

      <div className={sharedStyles.footer}>
        <span>Don&apos;t have an account?</span>

        <button
          type="button"
          className={sharedStyles.switchButton}
          onClick={() => openModal('register')}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
