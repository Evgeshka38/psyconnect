import Image from 'next/image';
import Link from 'next/link';
import {
  IconArrowRight,
  IconRosetteDiscountCheck,
  IconShieldCheckFilled,
  IconStarFilled,
} from '@tabler/icons-react';

import Container from '@/components/Container/Container';

import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <Container className={styles.container}>
        <div className={styles.content}>
          <p className={styles.tagline}>
            <IconRosetteDiscountCheck size={16} aria-hidden="true" />
            Your mental health matters
          </p>

          <h1 className={styles.title}>Find Your Perfect Psychologist Online</h1>

          <p className={styles.description}>
            Connect with licensed therapists and coaches who understand your needs. Start your
            journey to better mental health today.
          </p>

          <Link href="/psychologists" className={styles.button}>
            Get Started
            <IconArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.visual}>
          <div className={styles.imageWrapper}>
            <Image
              src="/images/hero.png"
              alt="Woman attending an online psychological consultation"
              fill
              priority
              sizes="(max-width: 1200px) 45vw, 632px"
              className={styles.image}
            />
          </div>

          <div className={`${styles.badge} ${styles.licensedBadge}`}>
            <div className={styles.shieldIcon}>
              <IconShieldCheckFilled size={20} aria-hidden="true" />
            </div>

            <span>Licensed Specialists</span>
          </div>

          <div className={`${styles.badge} ${styles.ratingBadge}`}>
            <div className={styles.starIcon}>
              <IconStarFilled size={20} aria-hidden="true" />
            </div>

            <span>4.8 Average Rating</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
