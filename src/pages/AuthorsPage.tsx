import { useMemo, useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import { AUTHORS, getAuthorBySlug, getBooksByAuthor } from '../data/catalog';
import { useRouter } from '../utils/router';
import { AuthorCard } from '../components/AuthorCard';
import { BookGrid } from '../components/BookGrid';
import { Breadcrumb } from '../components/Breadcrumb';

interface AuthorsPageProps {
  authorSlug?: string;
}

export function AuthorsPage({ authorSlug }: AuthorsPageProps) {
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');
  const [activeLetter, setActiveLetter] = useState<string>('ALL');

  const selectedAuthor = authorSlug ? getAuthorBySlug(authorSlug) : undefined;

  const letters = useMemo(() => {
    const set = new Set(AUTHORS.map((a) => a.name[0].toUpperCase()));
    return ['ALL', ...Array.from(set).sort()];
  }, []);

  const filteredAuthors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUTHORS.filter((author) => {
      if (activeLetter !== 'ALL' && author.name[0].toUpperCase() !== activeLetter) {
        return false;
      }
      if (q) {
        const hay = `${author.name} ${author.city} ${author.shortBio} ${author.primaryGenres.join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [query, activeLetter]);

  // Individual Author Spotlight View
  if (authorSlug && selectedAuthor) {
    const authorBooks = getBooksByAuthor(selectedAuthor.slug);

    return (
      <div className="bg-white min-h-[75vh]">
        <div className="bg-[#FAF9F6] border-b border-[#E7E3DA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-14">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <Breadcrumb
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'Authors', href: '/authors' },
                  { label: selectedAuthor.name },
                ]}
              />
              <button
                type="button"
                onClick={() => navigate('/authors')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#141413] self-start sm:self-auto cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Authors</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-4">
                {selectedAuthor.portrait ? (
                  <div className="aspect-square bg-white border border-[#E7E3DA] overflow-hidden max-w-xs">
                    <img
                      src={selectedAuthor.portrait}
                      alt={`Portrait of ${selectedAuthor.name}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-square max-w-xs bg-[#EFECE4] border border-[#E7E3DA] flex flex-col items-center justify-center">
                    <span className="font-serif text-5xl font-semibold text-[#141413]">
                      {selectedAuthor.name
                        .split(' ')
                        .map((p) => p[0])
                        .join('')
                        .slice(0, 2)}
                    </span>
                    <span className="mt-2 text-xs uppercase tracking-[0.18em] text-[#57534E]">
                      House Author
                    </span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E85A1B] mb-2">
                  {selectedAuthor.city} · {selectedAuthor.primaryGenres.join(' / ')}
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#141413]">
                  {selectedAuthor.name}
                </h1>
                <p className="mt-5 text-base sm:text-[17px] text-[#292524] leading-[1.75] max-w-prose">
                  {selectedAuthor.fullBiography}
                </p>
                {selectedAuthor.awards.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-[#E7E3DA] text-xs text-[#57534E]">
                    <span className="font-semibold text-[#141413] mr-2">Honours:</span>
                    {selectedAuthor.awards.join(' · ')}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141413]">
                Books by {selectedAuthor.name}
              </h2>
              <p className="mt-1 text-sm text-[#57534E] tabular-nums">
                {authorBooks.length} {authorBooks.length === 1 ? 'edition' : 'editions'} in print
              </p>
            </div>
          </div>

          <BookGrid books={authorBooks} columns={4} showDate showBestsellerLabel />
        </section>
      </div>
    );
  }

  // Authors Directory View
  return (
    <div className="bg-white min-h-[75vh]">
      <div className="bg-[#FAF9F6] border-b border-[#E7E3DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Authors' },
            ]}
          />
          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#141413]">
                Authors Directory
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#57534E] max-w-2xl leading-relaxed">
                Meet the novelists, historians, essayists, and illustrators behind our literary and trade imprints.
              </p>
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search authors by name or city..."
                aria-label="Search authors"
                className="w-full pl-10 pr-9 py-2.5 bg-white border border-[#D6D0C4] text-sm text-[#141413] placeholder:text-[#78716C] focus:outline-none focus:border-[#141413]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear author search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#141413]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-1.5">
            {letters.map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => setActiveLetter(letter)}
                className={`px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  activeLetter === letter
                    ? 'bg-[#141413] text-white'
                    : 'bg-white border border-[#E7E3DA] text-[#57534E] hover:border-[#141413] hover:text-[#141413]'
                }`}
              >
                {letter === 'ALL' ? 'All' : letter}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredAuthors.length === 0 ? (
          <div className="border border-[#E7E3DA] bg-[#FAF9F6] px-6 py-14 text-center">
            <p className="font-serif text-xl font-semibold text-[#141413]">
              No authors matched your filter
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveLetter('ALL');
              }}
              className="mt-4 px-5 py-2.5 bg-[#141413] text-white text-sm font-semibold hover:bg-[#E85A1B] transition-colors"
            >
              Show All Authors
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAuthors.map((author) => (
              <AuthorCard
                key={author.slug}
                author={author}
                layout={author.portrait ? 'spotlight' : 'compact'}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
