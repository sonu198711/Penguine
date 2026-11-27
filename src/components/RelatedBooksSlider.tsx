import { Book } from '../types/book';
import { getRelatedBooks } from '../data/catalog';
import { useRouter } from '../utils/router';
import { BookCarousel } from './BookCarousel';

interface RelatedBooksSliderProps {
  currentBook: Book;
}

export function RelatedBooksSlider({ currentBook }: RelatedBooksSliderProps) {
  const { navigate } = useRouter();
  const related = getRelatedBooks(currentBook, 8);

  if (related.length === 0) return null;

  return (
    <BookCarousel
      title="Related & Recommended Books"
      subtitle={`Further reading in ${currentBook.category} and kindred subjects from our catalogue.`}
      books={related}
      showBestsellerLabel
      actionLabel="Explore Category"
      onActionClick={() =>
        navigate(`/books?category=${encodeURIComponent(currentBook.category)}`)
      }
    />
  );
}
