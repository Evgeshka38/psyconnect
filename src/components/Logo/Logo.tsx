import Link from 'next/link';
import { IconLeaf } from '@tabler/icons-react';
import styles from './Logo.module.css';

interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={[styles.logo, className].filter(Boolean).join(' ')}
      aria-label="PsyConnect home"
    >
      <IconLeaf size={26} stroke={2} aria-hidden="true" />
      <span>PsyConnect</span>
    </Link>
  );
}
