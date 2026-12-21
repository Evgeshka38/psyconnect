import Container from '@/components/Container/Container';
import ProtectedRoute from '@/components/ProtectedRoute/ProtectedRoute';

import FavoritesPageTitle from '@/components/FavoritesPageTitle/FavoritesPageTitle';
import FavoritesList from '@/components/FavoritesList/FavoritesList';

import styles from './page.module.css';

export default function FavoritesPage() {
  return (
    <ProtectedRoute>
      <section className={styles.page}>
        <Container>
          <FavoritesPageTitle />

          <FavoritesList />
        </Container>
      </section>
    </ProtectedRoute>
  );
}
