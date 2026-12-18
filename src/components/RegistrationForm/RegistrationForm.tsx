'use client';

import { Formik, Form } from 'formik';
import { IconUser, IconMail, IconLock, IconLoader2 } from '@tabler/icons-react';
import toast from 'react-hot-toast';

import FormField from '@/components/FormField/FormField';

import { useModalStore } from '@/stores/modalStore';
import { useAuthStore } from '@/stores/authStore';

import { registrationSchema } from '@/lib/validation/auth';
import { registerUser } from '@/lib/api/auth';
import { getApiErrorMessage, getApiErrorStatus } from '@/lib/api/errors';

import type { RegisterCredentials } from '@/types/auth';

import sharedStyles from '@/styles/auth-form.module.css';
import styles from './RegistrationForm.module.css';

const initialValues: RegisterCredentials = {
  name: '',
  email: '',
  password: '',
};

export default function RegistrationForm() {
  const openModal = useModalStore((state) => state.openModal);
  const closeModal = useModalStore((state) => state.closeModal);
  const setUser = useAuthStore((state) => state.setUser);

  const handleSubmit = async (values: RegisterCredentials): Promise<void> => {
    try {
      const { user } = await registerUser({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
      });

      setUser(user);
      closeModal();
    } catch (error) {
      if (getApiErrorStatus(error) === 409) {
        toast.error('An account with this email already exists.');

        return;
      }

      toast.error(getApiErrorMessage(error, 'Registration failed. Please try again.'));
    }
  };

  return (
    <div className={styles.registration}>
      <p className={sharedStyles.description}>
        Join PsyConnect to save your favorite specialists and book sessions.
      </p>

      <Formik
        initialValues={initialValues}
        validationSchema={registrationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className={sharedStyles.form} noValidate>
            <div className={sharedStyles.fields}>
              <FormField
                name="name"
                label="Name"
                placeholder="Enter your name"
                autoComplete="name"
                icon={<IconUser size={18} />}
                disabled={isSubmitting}
              />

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
                placeholder="Create a password"
                autoComplete="new-password"
                icon={<IconLock size={18} />}
                disabled={isSubmitting}
              />
            </div>

            <button type="submit" className={sharedStyles.submitButton} disabled={isSubmitting}>
              {isSubmitting && (
                <IconLoader2 size={18} className={sharedStyles.spinner} aria-hidden="true" />
              )}
              Sign Up
            </button>
          </Form>
        )}
      </Formik>

      <div className={sharedStyles.footer}>
        <span>Already have an account?</span>

        <button
          type="button"
          className={sharedStyles.switchButton}
          onClick={() => openModal('login')}
        >
          Log In
        </button>
      </div>
    </div>
  );
}
