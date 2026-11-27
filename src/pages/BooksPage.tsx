import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { BOOKS, CATEGORIES, sortBooks } from '../data/catalog';
import { BookCategory, BookFormat, SortOption } from '../types/book';
import { useRouter } from '../utils/router';
import { BookGrid } from '../components/BookGrid';
import { Breadcrumb } from '../components/Breadcrumb';
import { CollectionFilter, FilterSidebar } from '../components/FilterSidebar';
import { Pagination } from '../components/Pagination';
import { SortingDropdown } from '../components/SortingDropdown';

const PAGE_SIZE = 9;

export function BooksPage() {
  const { search, navigate } = useRouter();

  const [selectedCategories, setSelectedCategories] = useState<BookCategory[]>([]);
  const [selectedCollection, setSelectedCollection] = useState<CollectionFilter>('all');
  const [selectedFormat, setSelectedFormat] = useState<BookFormat | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [extraLoadedPages, setExtraLoadedPages] = useState(0);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sync URL query params -> local state on mount / URL change
  useEffect(() => {
    const params = new URLSearchParams(search);
    const catParam = params.get('category');
    const filterParam = params.get('filter') as CollectionFilter | null;
    const sortParam = params.get('sort') as SortOption | null;
    const qParam = params.get('q') ?? '';

    if (catParam) {
      const matched = catParam
        .split(',')
        .map((c) => c.trim())
        .filter((c): c is BookCategory =>
          CATEGORIES.some((cat) => cat.name.toLowerCase() === c.toLowerCase())
        )
        .map(
          (c) =>
            CATEGORIES.find((cat) => cat.name.toLowerCase() === c.toLowerCase())!.name
        );
      setSelectedCategories(matched);
    } else {
      setSelectedCategories([]);
    }

    if (
      filterParam &&
      ['all', 'new-releases', 'bestsellers', 'featured', 'collector-series'].includes(
        filterParam
      )
    ) {
      setSelectedCollection(filterParam);
    } else {
      setSelectedCollection('all');
    }

    if (
      sortParam &&
      ['newest', 'oldest', 'title-asc', 'title-desc', 'author-asc'].includes(sortParam)
    ) {
      setSortBy(sortParam);
    }

    setSearchQuery(qParam);
    setCurrentPage(1);
    setExtraLoadedPages(0);
  }, [search]);

  const toggleCategory = (category: BookCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
    setCurrentPage(1);
    setExtraLoadedPages(0);
  };

  const handleCollectionChange = (collection: CollectionFilter) => {
    setSelectedCollection(collection);
    setCurrentPage(1);
    setExtraLoadedPages(0);
  };

  const handleFormatChange = (format: BookFormat | 'all') => {
    setSelectedFormat(format);
    setCurrentPage(1);
    setExtraLoadedPages(0);
  };

  const handleSortChange = (nextSort: SortOption) => {
    setSortBy(nextSort);
    setCurrentPage(1);
    setExtraLoadedPages(0);
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedCollection('all');
    setSelectedFormat('all');
    setSearchQuery('');
    setSortBy('newest');
    setCurrentPage(1);
    setExtraLoadedPages(0);
    navigate('/books', { replace: true });
  };

  const filteredBooks = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = BOOKS.filter((book) => {
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(book.category)
      ) {
        return false;
      }

      if (selectedCollection === 'new-releases' && !book.newRelease) return false;
      if (selectedCollection === 'bestsellers' && !book.bestseller) return false;
      if (selectedCollection === 'featured' && !book.featured) return false;
      if (selectedCollection === 'collector-series' && !book.collectorSeries)
        return false;

      if (selectedFormat !== 'all' && book.format !== selectedFormat) return false;

      if (normalizedQuery) {
        const haystack = [
          book.title,
          book.subtitle ?? '',
          book.author,
          book.category,
          ...book.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });

    return sortBooks(filtered, sortBy);
  }, [selectedCategories, selectedCollection, selectedFormat, searchQuery, sortBy]);

  const totalItems = filteredBooks.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * PAGE_SIZE;
  const endIndex = Math.min(
    totalItems,
    startIndex + PAGE_SIZE * (1 + extraLoadedPages)
  );
  const visibleBooks = filteredBooks.slice(startIndex, endIndex);
  const canLoadMore = endIndex < totalItems;

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedCollection !== 'all' ||
    selectedFormat !== 'all' ||
    searchQuery.trim().length > 0;

  const pageHeading =
    selectedCollection === 'new-releases'
      ? 'New Releases'
      : selectedCollection === 'bestsellers'
      ? 'Bestselling Books'
      : selectedCollection === 'collector-series'
      ? 'Collector Series'
      : selectedCategories.length === 1
      ? selectedCategories[0]
      : 'Explore Books';

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Page Header Band */}
      <div className="bg-[#FAF9F6] border-b border-[#E7E3DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Books', href: '/books' },
              ...(pageHeading !== 'Explore Books' ? [{ label: pageHeading }] : []),
            ]}
          />

          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#141413]">
                {pageHeading}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#57534E] max-w-2xl leading-relaxed">
                Browse our complete trade catalogue across literary fiction, narrative non-fiction, history, politics, business, and illustrated classics.
              </p>
            </div>

            <div className="text-sm text-[#57534E] tabular-nums shrink-0">
              <span className="font-serif text-2xl font-semibold text-[#141413] mr-1.5">
                {totalItems}
              </span>
              {totalItems === 1 ? 'book available' : 'books available'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block lg:col-span-3">
            <FilterSidebar
              selectedCategories={selectedCategories}
              onToggleCategory={toggleCategory}
              selectedCollection={selectedCollection}
              onSelectCollection={handleCollectionChange}
              selectedFormat={selectedFormat}
              onSelectFormat={handleFormatChange}
              onClearAll={clearAllFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </div>

          {/* Right Listing Column */}
          <div className="lg:col-span-9">
            {/* Search within books + Sort + Mobile Filter Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pb-6 border-b border-[#E7E3DA]">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                    setExtraLoadedPages(0);
                  }}
                  placeholder="Filter by title, author, or keyword..."
                  aria-label="Search within books"
                  className="w-full pl-10 pr-9 py-2.5 bg-white border border-[#D6D0C4] text-sm text-[#141413] placeholder:text-[#78716C] focus:outline-none focus:border-[#141413]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setCurrentPage(1);
                      setExtraLoadedPages(0);
                    }}
                    aria-label="Clear book search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#141413]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2.5 border border-[#D6D0C4] bg-white text-sm font-medium text-[#141413] hover:border-[#141413]"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Filters</span>
                </button>

                <SortingDropdown value={sortBy} onChange={handleSortChange} />
              </div>
            </div>

            {/* Active Filter Indicators */}
            {hasActiveFilters && (
              <div className="py-4 flex flex-wrap items-center gap-2 border-b border-[#E7E3DA]">
                <span className="text-xs font-medium text-[#57534E] mr-1">
                  Active filters:
                </span>

                {selectedCollection !== 'all' && (
                  <button
                    type="button"
                    onClick={() => handleCollectionChange('all')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF9F6] border border-[#D6D0C4] text-xs font-medium text-[#141413] hover:border-[#141413]"
                  >
                    <span className="capitalize">{selectedCollection.replace('-', ' ')}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}

                {selectedCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF9F6] border border-[#D6D0C4] text-xs font-medium text-[#141413] hover:border-[#141413]"
                  >
                    <span>{cat}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}

                {selectedFormat !== 'all' && (
                  <button
                    type="button"
                    onClick={() => handleFormatChange('all')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF9F6] border border-[#D6D0C4] text-xs font-medium text-[#141413] hover:border-[#141413]"
                  >
                    <span>{selectedFormat}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}

                {searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF9F6] border border-[#D6D0C4] text-xs font-medium text-[#141413] hover:border-[#141413]"
                  >
                    <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
                    <X className="w-3 h-3" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="ml-auto text-xs font-semibold text-[#E85A1B] hover:underline underline-offset-4 cursor-pointer"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Book Grid */}
            <div className="pt-8">
              <BookGrid
                books={visibleBooks}
                columns={3}
                showDate
                showBestsellerLabel
                onResetFilters={clearAllFilters}
              />
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={totalItems}
              visibleCount={visibleBooks.length}
              onPageChange={(page) => {
                setCurrentPage(page);
                setExtraLoadedPages(0);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              canLoadMore={canLoadMore}
              onLoadMore={() => setExtraLoadedPages((prev) => prev + 1)}
            />
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isMobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Books"
        >
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setIsMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-full max-w-xs bg-white h-full overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <span className="font-serif text-lg font-semibold text-[#141413]">
                Filters
              </span>
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-2 text-[#57534E] hover:text-[#141413]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <FilterSidebar
              selectedCategories={selectedCategories}
              onToggleCategory={toggleCategory}
              selectedCollection={selectedCollection}
              onSelectCollection={handleCollectionChange}
              selectedFormat={selectedFormat}
              onSelectFormat={handleFormatChange}
              onClearAll={clearAllFilters}
              hasActiveFilters={hasActiveFilters}
            />

            <div className="mt-8 pt-4 border-t border-[#E7E3DA]">
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                className="w-full py-3 bg-[#141413] text-white text-sm font-semibold hover:bg-[#E85A1B] transition-colors"
              >
                View {totalItems} {totalItems === 1 ? 'Book' : 'Books'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
