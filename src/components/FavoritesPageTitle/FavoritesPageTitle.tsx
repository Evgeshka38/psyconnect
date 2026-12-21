import styles from './FavoritesPageTitle.module.css';

export default function FavoritesPageTitle() {
  return (
    <div className={styles.heading}>
      <h1 className={styles.title}>Your Favorites</h1>

      <p className={styles.description}>Your saved psychologists in one place.</p>
    </div>
  );
}
