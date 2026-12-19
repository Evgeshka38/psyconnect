import Container from '@/components/Container/Container';
import ProtectedRoute from '@/components/ProtectedRoute/ProtectedRoute';

export default function FavoritesPage() {
  return (
    <ProtectedRoute>
      <Container>
        <h1>Your Favorites</h1>
      </Container>
    </ProtectedRoute>
  );
}
