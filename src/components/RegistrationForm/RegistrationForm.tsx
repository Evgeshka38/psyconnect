'use client';

import { Formik, Form } from 'formik';
import { IconUser, IconMail, IconLock, IconLoader2 } from '@tabler/icons-react';

import FormField from '@/components/FormField/FormField';
import { useModalStore } from '@/stores/modalStore';
import { registrationSchema } from '@/lib/validation/auth';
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

  return (
    <div className={styles.registration}>
      <p className={sharedStyles.description}>
        Join PsyConnect to save your favorite specialists and book sessions.
      </p>

      <Formik
        initialValues={initialValues}
        validationSchema={registrationSchema}
        onSubmit={(_values, { setSubmitting }) => {
          setSubmitting(false);
        }}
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
