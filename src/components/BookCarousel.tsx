import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Book } from '../types/book';
import { BookCard } from './BookCard';

interface BookCarouselProps {
  title: string;
  subtitle?: string;
  books: Book[];
  showDate?: boolean;
  showBestsellerLabel?: boolean;
  actionLabel?: string;
  onActionClick?: () => void;
  showIndicators?: boolean;
}

export function BookCarousel({
  title,
  subtitle,
  books,
  showDate = false,
  showBestsellerLabel = false,
  actionLabel,
  onActionClick,
  showIndicators = true,
}: BookCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [activeDot, setActiveDot] = useState(0);
  const [dotCount, setDotCount] = useState(1);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollPrev(scrollLeft > 8);
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 8);

    const pages = Math.max(1, Math.ceil(scrollWidth / Math.max(1, clientWidth)));
    setDotCount(pages);
    const current = Math.min(pages - 1, Math.round(scrollLeft / Math.max(1, clientWidth)));
    setActiveDot(current);
  }, []);

  useEffect(() => {
    updateScrollState();
    const handleResize = () => updateScrollState();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [books.length, updateScrollState]);

  const scrollByStep = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, el.clientWidth * 0.8);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const scrollToDot = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({
      left: index * el.clientWidth,
      behavior: 'smooth',
    });
  };

  if (books.length === 0) return null;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1.5 text-sm sm:text-base text-[#57534E] max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
          {actionLabel && onActionClick && (
            <button
              type="button"
              onClick={onActionClick}
              className="text-sm font-semibold text-[#141413] hover:text-[#E85A1B] underline underline-offset-4 mr-2 transition-colors whitespace-nowrap"
            >
              {actionLabel}
            </button>
          )}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByStep('prev')}
              disabled={!canScrollPrev}
              aria-label={`Previous ${title}`}
              className="w-10 h-10 inline-flex items-center justify-center border border-[#E7E3DA] bg-white text-[#141413] hover:border-[#141413] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep('next')}
              disabled={!canScrollNext}
              aria-label={`Next ${title}`}
              className="w-10 h-10 inline-flex items-center justify-center border border-[#E7E3DA] bg-white text-[#141413] hover:border-[#141413] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
      >
        {books.map((book) => (
          <div
            key={book.id}
            className="snap-start shrink-0 w-[68%] sm:w-[44%] md:w-[31%] lg:w-[23.2%]"
          >
            <BookCard
              book={book}
              showDate={showDate}
              showBestsellerLabel={showBestsellerLabel}
              variant="compact"
            />
          </div>
        ))}
      </div>

      {showIndicators && dotCount > 1 && (
        <div className="mt-5 flex items-center justify-center gap-2" aria-label="Slider pages">
          {Array.from({ length: dotCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToDot(idx)}
              aria-label={`Go to slide group ${idx + 1}`}
              className={`h-1.5 transition-all duration-200 ${
                activeDot === idx ? 'w-6 bg-[#E85A1B]' : 'w-2 bg-[#D6D0C4] hover:bg-[#A8A29E]'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
