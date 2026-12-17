import { IconBrandInstagram, IconBrandFacebook, IconBrandLinkedin } from '@tabler/icons-react';

import Container from '@/components/Container/Container';
import Logo from '@/components/Logo/Logo';

import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.container}>
        <Logo className={styles.logo} />

        <p className={styles.copyright}>© 2025 PsyConnect. All rights reserved.</p>

        <ul className={styles.socials}>
          <li>
            <IconBrandInstagram size={24} aria-label="Instagram" />
          </li>

          <li>
            <IconBrandFacebook size={24} aria-label="Facebook" />
          </li>

          <li>
            <IconBrandLinkedin size={24} aria-label="LinkedIn" />
          </li>
        </ul>
      </Container>
    </footer>
  );
}
