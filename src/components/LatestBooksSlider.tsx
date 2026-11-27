import { getLatestBooks } from '../data/catalog';
import { useRouter } from '../utils/router';
import { BookCarousel } from './BookCarousel';

interface LatestBooksSliderProps {
  excludeBookId?: string;
  title?: string;
  subtitle?: string;
}

export function LatestBooksSlider({
  excludeBookId,
  title = 'Latest & Newly Published',
  subtitle = 'Recent hardcovers, literary translations, and fresh paperback editions off the press.',
}: LatestBooksSliderProps) {
  const { navigate } = useRouter();
  const latest = getLatestBooks()
    .filter((b) => b.id !== excludeBookId)
    .slice(0, 8);

  return (
    <BookCarousel
      title={title}
      subtitle={subtitle}
      books={latest}
      showDate
      actionLabel="View All Books"
      onActionClick={() => navigate('/books?sort=newest')}
    />
  );
}
