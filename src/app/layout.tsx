import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';

import AppProvider from '@/providers/AppProvider';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import ModalManager from '@/components/ModalManager/ModalManager';

import 'modern-normalize/modern-normalize.css';
import './globals.css';
import styles from './layout.module.css';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PsyConnect',
  description: 'Find your perfect psychologist online.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={manrope.variable}>
        <AppProvider>
          <div className={styles.layout}>
            <Header />

            <main className={styles.main}>{children}</main>

            <Footer />
          </div>

          <ModalManager />
        </AppProvider>
      </body>
    </html>
  );
}
