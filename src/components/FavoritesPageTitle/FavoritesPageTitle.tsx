import styles from './FavoritesPageTitle.module.css';

export default function FavoritesPageTitle() {
  return (
    <div className={styles.heading}>
      <h1 className={styles.title}>Your Favorites</h1>

      <p className={styles.description}>Specialists you&apos;ve saved for quick access.</p>
    </div>
  );
}
