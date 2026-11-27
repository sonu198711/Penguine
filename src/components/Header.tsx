import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { useRouter } from '../utils/router';
import { SearchBar } from './SearchBar';

export function Header() {
  const { pathname, search, navigate } = useRouter();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileCategoriesOpen, setIsMobileCategoriesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCategoriesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setIsCategoriesOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname, search]);

  const params = new URLSearchParams(search);
  const currentFilter = params.get('filter');
  const currentCategory = params.get('category');

  const isActiveLink = (key: string) => {
    switch (key) {
      case 'home':
        return pathname === '/';
      case 'books':
        return pathname === '/books' && !currentFilter && !currentCategory;
      case 'categories':
        return pathname === '/books' && Boolean(currentCategory);
      case 'authors':
        return pathname.startsWith('/authors');
      case 'new-releases':
        return pathname === '/books' && currentFilter === 'new-releases';
      case 'bestsellers':
        return pathname === '/books' && currentFilter === 'bestsellers';
      default:
        return false;
    }
  };

  const navLinkClass = (active: boolean) =>
    `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
      active
        ? 'text-[#E85A1B]'
        : 'text-[#141413] hover:text-[#E85A1B]'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b transition-shadow duration-200 ${
        isScrolled ? 'border-[#E7E3DA] shadow-xs' : 'border-[#E7E3DA]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#141413] whitespace-nowrap shrink-0 flex items-center gap-2.5"
        >
          <span
            className="inline-block w-2.5 h-6 bg-[#E85A1B]"
            aria-hidden="true"
          />
          <span>Kestrel &amp; Co.</span>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className={navLinkClass(isActiveLink('home'))}
          >
            Home
          </a>

          <a
            href="/books"
            onClick={(e) => {
              e.preventDefault();
              navigate('/books');
            }}
            className={navLinkClass(isActiveLink('books'))}
          >
            Books
          </a>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setIsCategoriesOpen((prev) => !prev)}
              aria-expanded={isCategoriesOpen}
              className={`${navLinkClass(isActiveLink('categories'))} inline-flex items-center gap-1 cursor-pointer`}
            >
              <span>Categories</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isCategoriesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isCategoriesOpen && (
              <div className="absolute left-0 top-full mt-3 w-[440px] bg-white border border-[#E7E3DA] shadow-xl p-5 grid grid-cols-2 gap-x-6 gap-y-2 z-50">
                {CATEGORIES.map((category) => (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() =>
                      navigate(`/books?category=${encodeURIComponent(category.name)}`)
                    }
                    className="text-left py-1.5 text-sm text-[#141413] hover:text-[#E85A1B] transition-colors flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{category.name}</span>
                    <span
                      className="w-2 h-2 shrink-0"
                      style={{ backgroundColor: category.accentHex }}
                      aria-hidden="true"
                    />
                  </button>
                ))}
                <div className="col-span-2 mt-2 pt-3 border-t border-[#E7E3DA]">
                  <button
                    type="button"
                    onClick={() => navigate('/books')}
                    className="text-xs font-semibold text-[#E85A1B] hover:underline underline-offset-4"
                  >
                    Browse Complete Book Catalogue →
                  </button>
                </div>
              </div>
            )}
          </div>

          <a
            href="/authors"
            onClick={(e) => {
              e.preventDefault();
              navigate('/authors');
            }}
            className={navLinkClass(isActiveLink('authors'))}
          >
            Authors
          </a>

          <a
            href="/books?filter=new-releases"
            onClick={(e) => {
              e.preventDefault();
              navigate('/books?filter=new-releases');
            }}
            className={navLinkClass(isActiveLink('new-releases'))}
          >
            New Releases
          </a>

          <a
            href="/books?filter=bestsellers"
            onClick={(e) => {
              e.preventDefault();
              navigate('/books?filter=bestsellers');
            }}
            className={navLinkClass(isActiveLink('bestsellers'))}
          >
            Bestsellers
          </a>
        </nav>

        {/* Zone 3: Search Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen((prev) => !prev)}
            aria-label={isSearchOpen ? 'Close search' : 'Open search'}
            aria-expanded={isSearchOpen}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isSearchOpen
                ? 'border-[#141413] bg-[#141413] text-white'
                : 'border-[#E7E3DA] bg-[#FAF9F6] text-[#141413] hover:border-[#141413]'
            }`}
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Search</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#E7E3DA] text-[#141413] hover:border-[#141413] transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#E7E3DA] bg-white px-4 py-5 space-y-1 max-h-[80vh] overflow-y-auto"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className={`block py-2.5 text-base font-medium ${
              isActiveLink('home') ? 'text-[#E85A1B]' : 'text-[#141413]'
            }`}
          >
            Home
          </a>

          <a
            href="/books"
            onClick={(e) => {
              e.preventDefault();
              navigate('/books');
            }}
            className={`block py-2.5 text-base font-medium ${
              isActiveLink('books') ? 'text-[#E85A1B]' : 'text-[#141413]'
            }`}
          >
            Books
          </a>

          <div>
            <button
              type="button"
              onClick={() => setIsMobileCategoriesOpen((prev) => !prev)}
              className="w-full py-2.5 flex items-center justify-between text-base font-medium text-[#141413]"
            >
              <span>Categories</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  isMobileCategoriesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isMobileCategoriesOpen && (
              <div className="pl-3 pb-2 grid grid-cols-1 gap-1 border-l border-[#E7E3DA]">
                {CATEGORIES.map((category) => (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() =>
                      navigate(`/books?category=${encodeURIComponent(category.name)}`)
                    }
                    className="py-1.5 text-left text-sm text-[#57534E] hover:text-[#E85A1B]"
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="/authors"
            onClick={(e) => {
              e.preventDefault();
              navigate('/authors');
            }}
            className={`block py-2.5 text-base font-medium ${
              isActiveLink('authors') ? 'text-[#E85A1B]' : 'text-[#141413]'
            }`}
          >
            Authors
          </a>

          <a
            href="/books?filter=new-releases"
            onClick={(e) => {
              e.preventDefault();
              navigate('/books?filter=new-releases');
            }}
            className={`block py-2.5 text-base font-medium ${
              isActiveLink('new-releases') ? 'text-[#E85A1B]' : 'text-[#141413]'
            }`}
          >
            New Releases
          </a>

          <a
            href="/books?filter=bestsellers"
            onClick={(e) => {
              e.preventDefault();
              navigate('/books?filter=bestsellers');
            }}
            className={`block py-2.5 text-base font-medium ${
              isActiveLink('bestsellers') ? 'text-[#E85A1B]' : 'text-[#141413]'
            }`}
          >
            Bestsellers
          </a>
        </nav>
      )}
    </header>
  );
}
