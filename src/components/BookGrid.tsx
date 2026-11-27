import { BookOpen } from 'lucide-react';
import { Book } from '../types/book';
import { BookCard } from './BookCard';

interface BookGridProps {
  books: Book[];
  showDate?: boolean;
  showBestsellerLabel?: boolean;
  columns?: 3 | 4;
  emptyTitle?: string;
  emptyDescription?: string;
  onResetFilters?: () => void;
}

export function BookGrid({
  books,
  showDate = true,
  showBestsellerLabel = true,
  columns = 4,
  emptyTitle = 'No books matched your selection',
  emptyDescription = 'Try clearing one or more filters or broadening your search term.',
  onResetFilters,
}: BookGridProps) {
  if (books.length === 0) {
    return (
      <div className="border border-[#E7E3DA] bg-[#FAF9F6] px-6 py-16 text-center">
        <BookOpen className="w-8 h-8 mx-auto text-[#78716C] mb-3" strokeWidth={1.5} />
        <h3 className="font-serif text-xl font-semibold text-[#141413]">{emptyTitle}</h3>
        <p className="mt-2 text-sm text-[#57534E] max-w-md mx-auto">{emptyDescription}</p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium bg-[#141413] text-white hover:bg-[#E85A1B] transition-colors"
          >
            Reset All Filters
          </button>
        )}
      </div>
    );
  }

  const gridColsClass =
    columns === 3
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10'
      : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10';

  return (
    <div className={`grid ${gridColsClass}`}>
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          showDate={showDate}
          showBestsellerLabel={showBestsellerLabel}
        />
      ))}
    </div>
  );
}
