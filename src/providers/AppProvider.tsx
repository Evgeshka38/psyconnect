'use client';

import type { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';

import QueryProvider from './QueryProvider';
import AuthProvider from './AuthProvider';
import FavoritesProvider from './FavoritesProvider';

interface AppProviderProps {
  children: ReactNode;
}

export default function AppProvider({ children }: AppProviderProps) {
  return (
    <QueryProvider>
      <AuthProvider>
        <FavoritesProvider>
          {children}

          <Toaster
            position="bottom-right"
            containerStyle={{
              zIndex: 'var(--z-index-toast)',
            }}
            toastOptions={{
              duration: 4000,
              style: {
                background: 'var(--color-surface)',
                color: 'var(--color-text-primary)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
              },
              success: {
                iconTheme: {
                  primary: 'var(--color-primary)',
                  secondary: 'var(--color-surface)',
                },
              },
              error: {
                iconTheme: {
                  primary: 'var(--color-error)',
                  secondary: 'var(--color-surface)',
                },
              },
            }}
          />
        </FavoritesProvider>
      </AuthProvider>
    </QueryProvider>
  );
}
