import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  visibleCount: number;
  onPageChange: (page: number) => void;
  onLoadMore?: () => void;
  canLoadMore?: boolean;
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  visibleCount,
  onPageChange,
  onLoadMore,
  canLoadMore = false,
}: PaginationProps) {
  if (totalItems === 0) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="mt-12 pt-8 border-t border-[#E7E3DA] flex flex-col sm:flex-row items-center justify-between gap-6">
      <p className="text-xs text-[#57534E] tabular-nums">
        Showing <span className="font-semibold text-[#141413]">{visibleCount}</span> of{' '}
        <span className="font-semibold text-[#141413]">{totalItems}</span> books · Page{' '}
        <span className="font-semibold text-[#141413]">{currentPage}</span> of{' '}
        <span className="font-semibold text-[#141413]">{totalPages}</span>
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {canLoadMore && onLoadMore && (
          <button
            type="button"
            onClick={onLoadMore}
            className="px-4 py-2 border border-[#141413] text-xs font-semibold text-[#141413] hover:bg-[#141413] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            Load More Books
          </button>
        )}

        {totalPages > 1 && (
          <nav aria-label="Pagination" className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              aria-label="Previous page"
              className="w-9 h-9 inline-flex items-center justify-center border border-[#E7E3DA] bg-white text-[#141413] hover:border-[#141413] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {pages.map((page) => {
              const isCurrent = page === currentPage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => onPageChange(page)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`w-9 h-9 inline-flex items-center justify-center text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#141413] text-white border border-[#141413]'
                      : 'bg-white text-[#141413] border border-[#E7E3DA] hover:border-[#141413]'
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              aria-label="Next page"
              className="w-9 h-9 inline-flex items-center justify-center border border-[#E7E3DA] bg-white text-[#141413] hover:border-[#141413] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
