import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import 'modern-normalize/modern-normalize.css';
import './globals.css';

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
      <body className={manrope.variable}>{children}</body>
    </html>
  );
}
