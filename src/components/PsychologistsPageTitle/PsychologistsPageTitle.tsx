import styles from './PsychologistsPageTitle.module.css';

export default function PsychologistsPageTitle() {
  return (
    <div className={styles.heading}>
      <h1 className={styles.title}>Find Your Psychologist</h1>

      <p className={styles.description}>
        Browse our verified specialists and find the perfect match for your needs.
      </p>
    </div>
  );
}
