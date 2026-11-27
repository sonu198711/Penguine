import React, { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORIES, searchCatalog } from '../data/catalog';
import { useRouter } from '../utils/router';
import { BookGrid } from '../components/BookGrid';
import { Breadcrumb } from '../components/Breadcrumb';

const QUICK_SUGGESTIONS = ['Monsoon', 'History', 'Fiction', 'Archives', 'Raghavan', 'Banyan'];

export function SearchPage() {
  const { search, navigate } = useRouter();
  const params = new URLSearchParams(search);
  const urlQuery = params.get('q') ?? '';
  const [inputValue, setInputValue] = useState(urlQuery);

  useEffect(() => {
    setInputValue(urlQuery);
  }, [urlQuery]);

  const results = searchCatalog(urlQuery);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(inputValue.trim())}`);
  };

  const handleClear = () => {
    setInputValue('');
    navigate('/search');
  };

  return (
    <div className="bg-white min-h-[75vh]">
      <div className="bg-[#FAF9F6] border-b border-[#E7E3DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Search' },
            ]}
          />

          <h1 className="mt-5 font-serif text-3xl sm:text-4xl font-semibold text-[#141413]">
            Search Catalogue
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#57534E]">
            Search across titles, authors, categories, imprints, and subject keywords.
          </p>

          <form onSubmit={handleSearchSubmit} className="mt-6 max-w-2xl flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type a title, author, category, or topic..."
                aria-label="Search books"
                className="w-full pl-10 pr-10 py-3 bg-white border border-[#D6D0C4] text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
              />
              {inputValue && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#141413]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-[#141413] text-white text-sm font-semibold hover:bg-[#E85A1B] transition-colors cursor-pointer whitespace-nowrap"
            >
              Search Books
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#78716C]">Try:</span>
            {QUICK_SUGGESTIONS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => navigate(`/search?q=${encodeURIComponent(term)}`)}
                className="px-2.5 py-1 bg-white border border-[#E7E3DA] text-[#141413] hover:border-[#E85A1B] hover:text-[#E85A1B] transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {urlQuery.trim() ? (
          <>
            <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#E7E3DA] pb-4">
              <p className="text-sm text-[#57534E] tabular-nums">
                Showing <strong className="text-[#141413]">{results.length}</strong>{' '}
                {results.length === 1 ? 'result' : 'results'} for{' '}
                <strong className="text-[#141413]">&ldquo;{urlQuery}&rdquo;</strong>
              </p>
              <button
                type="button"
                onClick={handleClear}
                className="text-xs font-semibold text-[#E85A1B] hover:underline underline-offset-4 cursor-pointer"
              >
                Clear search
              </button>
            </div>

            <BookGrid
              books={results}
              columns={4}
              showDate
              showBestsellerLabel
              emptyTitle={`No books found for "${urlQuery}"`}
              emptyDescription="Check your spelling, try searching by author surname, or explore one of our ten subject categories below."
              onResetFilters={() => navigate('/books')}
            />
          </>
        ) : (
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#141413] mb-6">
              Browse by Category
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() =>
                    navigate(`/books?category=${encodeURIComponent(cat.name)}`)
                  }
                  className="p-4 text-left bg-[#FAF9F6] border border-[#E7E3DA] hover:border-[#141413] transition-colors cursor-pointer"
                >
                  <p className="font-serif text-base font-semibold text-[#141413]">
                    {cat.name}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
