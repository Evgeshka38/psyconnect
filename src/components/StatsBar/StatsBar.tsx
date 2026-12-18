import Container from '@/components/Container/Container';

import styles from './StatsBar.module.css';

const stats = [
  {
    value: '120+',
    label: 'Verified Specialists',
  },
  {
    value: '5,000+',
    label: 'Happy Clients',
  },
  {
    value: '10+',
    label: 'Years of Experience',
  },
];

export default function StatsBar() {
  return (
    <section className={styles.section} aria-label="Platform statistics">
      <Container>
        <dl className={styles.list}>
          {stats.map(({ value, label }) => (
            <div key={label} className={styles.item}>
              <dt className={styles.label}>{label}</dt>

              <dd className={styles.value}>{value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
