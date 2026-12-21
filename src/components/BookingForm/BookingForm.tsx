'use client';

import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';

import {
  IconUser,
  IconMail,
  IconPhone,
  IconChevronDown,
  IconCircleCheck,
  IconLoader2,
} from '@tabler/icons-react';

import toast from 'react-hot-toast';

import FormField from '@/components/FormField/FormField';

import { useAuthStore } from '@/stores/authStore';
import { appointmentSchema } from '@/lib/validation/appointment';
import { createAppointment } from '@/lib/api/appointments';
import { getApiErrorMessage } from '@/lib/api/errors';

import type { BookingFormValues } from '@/types/appointment';
import type { PsychologistPreview } from '@/types/psychologist';

import styles from './BookingForm.module.css';

interface BookingFormProps {
  psychologist: PsychologistPreview;
  onClose: () => void;
}

const timeSlots = Array.from({ length: 19 }, (_, index) => {
  const minutes = 9 * 60 + index * 30;

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  const value = `${String(hours).padStart(2, '0')}:${String(remainingMinutes).padStart(2, '0')}`;

  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;

  const label = `${String(displayHours).padStart(2, '0')}:${String(remainingMinutes).padStart(
    2,
    '0',
  )} ${period}`;

  return { value, label };
});

function getTodayDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export default function BookingForm({ psychologist, onClose }: BookingFormProps) {
  const user = useAuthStore((state) => state.user);

  const [isSuccess, setIsSuccess] = useState(false);

  const initialValues: BookingFormValues = {
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
    date: '',
    time: '',
  };

  if (isSuccess) {
    return (
      <div className={styles.success} role="status">
        <div className={styles.successIcon}>
          <IconCircleCheck size={56} stroke={1.5} />
        </div>

        <h3 className={styles.successTitle}>Your session has been booked!</h3>

        <p className={styles.successDescription}>
          We&apos;ll send a confirmation to your email. {psychologist.name} will contact you
          shortly.
        </p>

        <button type="button" className={styles.confirmButton} onClick={onClose}>
          Close
        </button>
      </div>
    );
  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={appointmentSchema}
      onSubmit={async (values, { setFieldError }) => {
        const appointmentDate = new Date(`${values.date}T${values.time}:00`);

        if (Number.isNaN(appointmentDate.getTime()) || appointmentDate <= new Date()) {
          setFieldError('date', 'Please select a future date and time');

          return;
        }

        try {
          await createAppointment({
            name: values.name.trim(),
            email: values.email.trim(),
            phone: values.phone.trim(),
            date: appointmentDate.toISOString(),
            psychologistId: psychologist._id,
          });

          setIsSuccess(true);
        } catch (error) {
          toast.error(getApiErrorMessage(error, 'Unable to book a session. Please try again.'));
        }
      }}
    >
      {({ isSubmitting, errors, touched }) => (
        <Form className={styles.form} noValidate>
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
            name="phone"
            label="Phone number"
            type="tel"
            placeholder="Enter your phone number"
            autoComplete="tel"
            icon={<IconPhone size={18} />}
            disabled={isSubmitting}
          />

          <div className={styles.dateTimeRow}>
            <div className={styles.field}>
              <label htmlFor="booking-date" className={styles.label}>
                Date
              </label>

              <Field
                id="booking-date"
                name="date"
                type="date"
                min={getTodayDate()}
                disabled={isSubmitting}
                aria-invalid={Boolean(touched.date && errors.date)}
                className={`${styles.input} ${
                  touched.date && errors.date ? styles.inputError : ''
                }`}
              />

              <ErrorMessage name="date" component="p" className={styles.errorMessage} />
            </div>

            <div className={styles.field}>
              <label htmlFor="booking-time" className={styles.label}>
                Time
              </label>

              <div className={styles.selectWrapper}>
                <Field
                  as="select"
                  id="booking-time"
                  name="time"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(touched.time && errors.time)}
                  className={`${styles.input} ${styles.select} ${
                    touched.time && errors.time ? styles.inputError : ''
                  }`}
                >
                  <option value="" disabled>
                    Select time
                  </option>

                  {timeSlots.map(({ value, label }) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </Field>

                <IconChevronDown size={16} className={styles.selectIcon} aria-hidden="true" />
              </div>

              <ErrorMessage name="time" component="p" className={styles.errorMessage} />
            </div>
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
              <IconChevronDown size={16} aria-hidden="true" />
            </button>

            <button type="submit" className={styles.confirmButton} disabled={isSubmitting}>
              {isSubmitting && (
                <IconLoader2 size={18} className={styles.spinner} aria-hidden="true" />
              )}
              Confirm Booking
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
