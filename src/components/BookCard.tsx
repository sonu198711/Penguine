import { ArrowRight } from 'lucide-react';
import { Book } from '../types/book';
import { formatPublicationMonthYear } from '../data/catalog';
import { useRouter } from '../utils/router';
import { BookCover } from './BookCover';

interface BookCardProps {
  book: Book;
  showDate?: boolean;
  showBestsellerLabel?: boolean;
  variant?: 'default' | 'compact';
}

export function BookCard({
  book,
  showDate = false,
  showBestsellerLabel = false,
  variant = 'default',
}: BookCardProps) {
  const { navigate } = useRouter();

  const handleOpenBook = () => {
    navigate(`/books/${book.slug}`);
  };

  return (
    <article className="group flex flex-col h-full">
      <button
        type="button"
        onClick={handleOpenBook}
        className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A1B] focus-visible:ring-offset-4 rounded-[3px]"
        aria-label={`View details for ${book.title} by ${book.author}`}
      >
        <div className="bg-[#FAF9F6] p-4 sm:p-5 border border-[#E7E3DA]/80 transition-all duration-200 group-hover:-translate-y-1 group-hover:border-[#D6D0C4] group-hover:shadow-md">
          <BookCover book={book} />
        </div>
      </button>

      <div className="flex flex-col flex-1 pt-4">
        <div className="flex items-center gap-2 text-xs text-[#57534E] mb-1.5">
          <button
            type="button"
            onClick={() => navigate(`/books?category=${encodeURIComponent(book.category)}`)}
            className="hover:text-[#E85A1B] transition-colors text-left font-medium"
          >
            {book.category}
          </button>
          {showBestsellerLabel && book.bestseller && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#E85A1B]">Bestseller</span>
            </>
          )}
          {showDate && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{formatPublicationMonthYear(book.publicationDate)}</span>
            </>
          )}
        </div>

        <h3
          className={`font-serif font-semibold text-[#141413] leading-snug group-hover:text-[#E85A1B] transition-colors ${
            variant === 'compact' ? 'text-base' : 'text-[17px]'
          }`}
        >
          <a
            href={`/books/${book.slug}`}
            onClick={(e) => {
              e.preventDefault();
              handleOpenBook();
            }}
          >
            {book.title}
          </a>
        </h3>

        <p className="mt-1 text-sm text-[#57534E]">
          <button
            type="button"
            onClick={() => navigate(`/authors/${book.authorSlug}`)}
            className="hover:text-[#141413] hover:underline underline-offset-2 transition-colors text-left"
          >
            {book.author}
          </button>
        </p>

        <div className="mt-auto pt-3">
          <button
            type="button"
            onClick={handleOpenBook}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] group-hover:text-[#E85A1B] transition-colors whitespace-nowrap"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
