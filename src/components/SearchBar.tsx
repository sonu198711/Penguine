import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchCatalog } from '../data/catalog';
import { useRouter } from '../utils/router';

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTED_QUERIES = [
  'Monsoon',
  'History',
  'Kavita Raghavan',
  'Business',
  'Banyan',
  'Archives',
];

export function SearchBar({ isOpen, onClose }: SearchBarProps) {
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim();
  const liveResults = trimmed ? searchCatalog(trimmed).slice(0, 5) : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmed) return;
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    onClose();
  };

  const handleOpenBook = (slug: string) => {
    navigate(`/books/${slug}`);
    onClose();
  };

  const handleSelectSuggestion = (term: string) => {
    setQuery(term);
    navigate(`/search?q=${encodeURIComponent(term)}`);
    onClose();
  };

  return (
    <div className="border-t border-[#E7E3DA] bg-[#FAF9F6] shadow-lg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5">
        <form onSubmit={handleSubmit} className="relative flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by book title, author, category, or keyword..."
              aria-label="Search books across the catalogue"
              className="w-full pl-10 pr-10 py-3 bg-white border border-[#D6D0C4] text-sm text-[#141413] placeholder:text-[#78716C] focus:outline-none focus:border-[#141413]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#141413]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={!trimmed}
            className="px-5 py-3 bg-[#141413] text-white text-sm font-semibold hover:bg-[#E85A1B] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
          >
            Search
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close search bar"
            className="p-2.5 text-[#57534E] hover:text-[#141413] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        {!trimmed && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#78716C] font-medium mr-1">Popular searches:</span>
            {SUGGESTED_QUERIES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => handleSelectSuggestion(term)}
                className="px-2.5 py-1 bg-white border border-[#E7E3DA] text-[#141413] hover:border-[#E85A1B] hover:text-[#E85A1B] transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {trimmed && (
          <div className="mt-4 bg-white border border-[#E7E3DA] divide-y divide-[#E7E3DA]">
            {liveResults.length > 0 ? (
              <>
                {liveResults.map((book) => (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => handleOpenBook(book.slug)}
                    className="w-full text-left px-4 py-3 flex items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-serif text-sm font-semibold text-[#141413] truncate">
                        {book.title}
                      </p>
                      <p className="text-xs text-[#57534E] truncate">
                        {book.author} · {book.category}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#78716C] shrink-0" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
                    onClose();
                  }}
                  className="w-full px-4 py-2.5 text-left text-xs font-semibold text-[#E85A1B] hover:bg-[#FAF9F6] transition-colors flex items-center justify-between"
                >
                  <span>View all results for &ldquo;{trimmed}&rdquo;</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            ) : (
              <div className="px-4 py-5 text-sm text-[#57534E]">
                No titles found for &ldquo;{trimmed}&rdquo;. Try another title, author, or category.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
