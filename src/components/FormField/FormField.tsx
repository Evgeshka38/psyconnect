'use client';

import { useId, useState, type ReactNode } from 'react';
import { useField } from 'formik';
import { IconEye, IconEyeOff } from '@tabler/icons-react';

import styles from './FormField.module.css';

interface FormFieldProps {
  name: string;
  label: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'tel';
  icon?: ReactNode;
  autoComplete?: string;
  disabled?: boolean;
}

export default function FormField({
  name,
  label,
  placeholder,
  type = 'text',
  icon,
  autoComplete,
  disabled = false,
}: FormFieldProps) {
  const id = useId();

  const [field, meta] = useField<string>(name);
  const [showPassword, setShowPassword] = useState(false);

  const hasError = Boolean(meta.touched && meta.error);
  const isPassword = type === 'password';

  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      <div className={`${styles.inputWrapper} ${hasError ? styles.error : ''}`}>
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}

        <input
          {...field}
          id={id}
          type={inputType}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${id}-error` : undefined}
          className={styles.input}
        />

        {isPassword && (
          <button
            type="button"
            className={styles.passwordButton}
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={disabled}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <IconEye size={18} aria-hidden="true" />
            ) : (
              <IconEyeOff size={18} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {hasError && (
        <p id={`${id}-error`} className={styles.errorMessage}>
          {meta.error}
        </p>
      )}
    </div>
  );
}
