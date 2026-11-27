import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Check,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import {
  formatPublicationDate,
  getAuthorBySlug,
  getBookBySlug,
} from '../data/catalog';
import { useRouter } from '../utils/router';
import { BookCover } from '../components/BookCover';
import { Breadcrumb } from '../components/Breadcrumb';
import { LatestBooksSlider } from '../components/LatestBooksSlider';
import { RelatedBooksSlider } from '../components/RelatedBooksSlider';

interface BookDetailsPageProps {
  slug: string;
}

export function BookDetailsPage({ slug }: BookDetailsPageProps) {
  const { navigate, goBack } = useRouter();
  const book = getBookBySlug(slug);

  const [activeGalleryView, setActiveGalleryView] = useState<'cover' | 'excerpt'>('cover');
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setActiveGalleryView('cover');
    setIsZoomOpen(false);
  }, [slug]);

  useEffect(() => {
    if (!book) return;
    try {
      const savedRaw = window.localStorage.getItem('kestrel_reading_list');
      if (savedRaw) {
        const list: string[] = JSON.parse(savedRaw);
        setIsSaved(list.includes(book.id));
      } else {
        setIsSaved(false);
      }
    } catch {
      setIsSaved(false);
    }
  }, [book]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isZoomOpen) setIsZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isZoomOpen]);

  const toggleSaveToReadingList = () => {
    if (!book) return;
    try {
      const savedRaw = window.localStorage.getItem('kestrel_reading_list');
      const list: string[] = savedRaw ? JSON.parse(savedRaw) : [];
      const nextList = list.includes(book.id)
        ? list.filter((id) => id !== book.id)
        : [...list, book.id];
      window.localStorage.setItem('kestrel_reading_list', JSON.stringify(nextList));
      setIsSaved(nextList.includes(book.id));
    } catch {
      setIsSaved((prev) => !prev);
    }
  };

  if (!book) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
        <BookOpen className="w-10 h-10 mx-auto text-[#78716C] mb-4" strokeWidth={1.5} />
        <h1 className="font-serif text-3xl font-semibold text-[#141413]">
          Book Not Found
        </h1>
        <p className="mt-3 text-base text-[#57534E]">
          The edition you are looking for may have moved or is not listed in our current catalogue.
        </p>
        <button
          type="button"
          onClick={() => navigate('/books')}
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[#141413] text-white text-sm font-semibold hover:bg-[#E85A1B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Books</span>
        </button>
      </div>
    );
  }

  const authorProfile = getAuthorBySlug(book.authorSlug);

  // Build specifications cleanly; omit unavailable fields rather than showing blanks
  const specifications: { label: string; value?: string | number; mono?: boolean }[] = [
    { label: 'Publisher', value: book.publisher },
    { label: 'Imprint', value: book.imprint },
    { label: 'Publication Date', value: formatPublicationDate(book.publicationDate) },
    { label: 'Language', value: book.language },
    { label: 'ISBN', value: book.isbn, mono: true },
    { label: 'Number of Pages', value: book.pages ? `${book.pages} pages` : undefined },
    { label: 'Book Format', value: book.format },
    { label: 'Category', value: book.category },
    { label: 'Edition', value: book.edition },
  ].filter((spec) => Boolean(spec.value));

  return (
    <article className="bg-white">
      {/* Top Breadcrumb & Back Navigation */}
      <div className="bg-[#FAF9F6] border-b border-[#E7E3DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Books', href: '/books' },
              {
                label: book.category,
                href: `/books?category=${encodeURIComponent(book.category)}`,
              },
              { label: book.title },
            ]}
          />

          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#141413] transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Books</span>
          </button>
        </div>
      </div>

      {/* B. Main Book Information Section (2-Column Editorial Layout) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Large Cover + Gallery + Zoom */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#FAF9F6] border border-[#E7E3DA] p-6 sm:p-10 relative">
              {activeGalleryView === 'cover' ? (
                <div className="relative max-w-[340px] mx-auto group">
                  <BookCover book={book} priority />
                  <button
                    type="button"
                    onClick={() => setIsZoomOpen(true)}
                    aria-label="Zoom book cover"
                    className="mt-4 w-full py-2 border border-[#E7E3DA] bg-white text-xs font-medium text-[#141413] hover:border-[#141413] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Inspect Cover Artwork</span>
                  </button>
                </div>
              ) : (
                <div className="max-w-[340px] mx-auto aspect-[3/4] bg-white border border-[#E7E3DA] p-6 sm:p-8 flex flex-col justify-between shadow-sm">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#78716C] mb-4">
                      Opening Excerpt · {book.title}
                    </p>
                    <p className="font-serif text-base sm:text-lg text-[#141413] leading-relaxed first-letter:text-4xl first-letter:font-bold first-letter:float-left first-letter:mr-2.5 first-letter:leading-none">
                      {book.excerpt || book.description}
                    </p>
                  </div>
                  <p className="text-xs text-[#57534E] pt-4 border-t border-[#E7E3DA]">
                    {book.author} — {book.imprint}
                  </p>
                </div>
              )}
            </div>

            {/* Thumbnail Gallery Switcher */}
            {book.excerpt && (
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setActiveGalleryView('cover')}
                  className={`py-2.5 px-3 text-xs font-semibold border transition-colors cursor-pointer ${
                    activeGalleryView === 'cover'
                      ? 'border-[#141413] bg-[#141413] text-white'
                      : 'border-[#E7E3DA] bg-white text-[#141413] hover:border-[#141413]'
                  }`}
                >
                  Front Cover
                </button>
                <button
                  type="button"
                  onClick={() => setActiveGalleryView('excerpt')}
                  className={`py-2.5 px-3 text-xs font-semibold border transition-colors cursor-pointer ${
                    activeGalleryView === 'excerpt'
                      ? 'border-[#141413] bg-[#141413] text-white'
                      : 'border-[#E7E3DA] bg-white text-[#141413] hover:border-[#141413]'
                  }`}
                >
                  Read First Page
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Editorial Metadata & Synopsis */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-3">
              <button
                type="button"
                onClick={() =>
                  navigate(`/books?category=${encodeURIComponent(book.category)}`)
                }
                className="font-semibold text-[#E85A1B] hover:underline underline-offset-4 cursor-pointer"
              >
                {book.category}
              </button>
              <span aria-hidden="true">·</span>
              <span>{book.imprint}</span>
              {book.bestseller && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#141413]">National Bestseller</span>
                </>
              )}
              {book.newRelease && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#141413]">New Release</span>
                </>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#141413] leading-[1.12]">
              {book.title}
            </h1>

            {book.subtitle && (
              <p className="mt-2 font-serif italic text-lg sm:text-xl text-[#57534E]">
                {book.subtitle}
              </p>
            )}

            <p className="mt-4 text-base text-[#141413]">
              By{' '}
              <button
                type="button"
                onClick={() => navigate(`/authors/${book.authorSlug}`)}
                className="font-semibold hover:text-[#E85A1B] underline underline-offset-4 transition-colors cursor-pointer"
              >
                {book.author}
              </button>
            </p>

            {/* Quick Key Facts Strip */}
            <div className="mt-6 py-4 border-y border-[#E7E3DA] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#57534E]">
              <span>
                Format: <strong className="text-[#141413] font-semibold">{book.format}</strong>
              </span>
              {book.edition && (
                <span>
                  Edition: <strong className="text-[#141413] font-semibold">{book.edition}</strong>
                </span>
              )}
              <span>
                Published:{' '}
                <strong className="text-[#141413] font-semibold">
                  {formatPublicationDate(book.publicationDate)}
                </strong>
              </span>
              {book.isbn && (
                <span>
                  ISBN:{' '}
                  <strong className="font-mono tabular-nums text-[#141413] font-medium">
                    {book.isbn}
                  </strong>
                </span>
              )}
            </div>

            {/* Book Synopsis */}
            <div className="mt-8 space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                Synopsis
              </h2>
              <p className="text-base sm:text-[17px] text-[#292524] leading-[1.75] max-w-prose">
                {book.description}
              </p>
            </div>

            {/* Editorial Praise Quote */}
            {book.praiseQuote && (
              <blockquote className="mt-8 py-6 border-y border-[#E7E3DA]">
                <p className="font-serif italic text-xl text-[#141413] leading-relaxed">
                  &ldquo;{book.praiseQuote.quote}&rdquo;
                </p>
                <footer className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E]">
                  — {book.praiseQuote.source}
                </footer>
              </blockquote>
            )}

            {/* Interactive Reader Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={toggleSaveToReadingList}
                className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold border transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-[#141413] text-white border-[#141413]'
                    : 'bg-white text-[#141413] border-[#141413] hover:bg-[#FAF9F6]'
                }`}
              >
                {isSaved ? (
                  <>
                    <Check className="w-4 h-4 text-[#E85A1B]" />
                    <span>Saved to Reading List</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4" />
                    <span>Save to Reading List</span>
                  </>
                )}
              </button>

              {book.verifiedLinks?.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#E85A1B] text-white text-sm font-semibold hover:bg-[#CF4B11] transition-colors"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ))}

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#E7E3DA] text-sm font-medium text-[#57534E] hover:border-[#141413] hover:text-[#141413] transition-colors cursor-pointer"
              >
                Request Review / Trade Inquiry
              </button>
            </div>

            {/* Subject Keywords (unboxed text separators) */}
            {book.tags.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[#E7E3DA] text-xs text-[#57534E]">
                <span className="font-semibold text-[#141413] mr-2">Subjects:</span>
                {book.tags.map((tag, idx) => (
                  <span key={tag}>
                    {idx > 0 && <span className="mx-1.5" aria-hidden="true">·</span>}
                    <button
                      type="button"
                      onClick={() => navigate(`/search?q=${encodeURIComponent(tag)}`)}
                      className="capitalize hover:text-[#E85A1B] transition-colors cursor-pointer"
                    >
                      {tag}
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* C. About the Author & D. Book Specifications */}
      <section className="bg-[#FAF9F6] border-y border-[#E7E3DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* About the Author */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E85A1B] mb-2">
                About the Author
              </p>
              <div className="bg-white border border-[#E7E3DA] p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
                {authorProfile?.portrait ? (
                  <img
                    src={authorProfile.portrait}
                    alt={`Portrait of ${book.author}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 sm:w-28 sm:h-28 object-cover shrink-0 border border-[#E7E3DA]"
                  />
                ) : (
                  <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 bg-[#EFECE4] border border-[#E7E3DA] flex items-center justify-center font-serif text-2xl font-semibold text-[#141413]">
                    {book.author
                      .split(' ')
                      .map((p) => p[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                )}

                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#141413]">
                    {book.author}
                  </h2>
                  {authorProfile && (
                    <p className="text-xs text-[#57534E] mt-1">{authorProfile.city}</p>
                  )}
                  <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                    {authorProfile?.fullBiography || book.authorBiography}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate(`/authors/${book.authorSlug}`)}
                    className="mt-4 text-xs font-semibold text-[#E85A1B] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Explore More Books by This Author →
                  </button>
                </div>
              </div>
            </div>

            {/* Book Information / Specifications */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E85A1B] mb-2">
                Edition Details
              </p>
              <div className="bg-white border border-[#E7E3DA] p-6 sm:p-8">
                <h2 className="font-serif text-xl font-semibold text-[#141413] mb-4">
                  Book Specifications
                </h2>
                <dl className="divide-y divide-[#E7E3DA]">
                  {specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-2.5 flex items-baseline justify-between gap-4 text-sm"
                    >
                      <dt className="text-[#57534E] shrink-0">{spec.label}</dt>
                      <dd
                        className={`text-right font-medium text-[#141413] ${
                          spec.mono ? 'font-mono text-xs tabular-nums' : ''
                        }`}
                      >
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. Related / Recommended Books Carousel */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RelatedBooksSlider currentBook={book} />
        </div>
      </section>

      {/* F. Latest Books Slider */}
      <section className="py-14 lg:py-16 bg-[#FAF9F6] border-t border-[#E7E3DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LatestBooksSlider
            excludeBookId={book.id}
            title="More New Releases"
            subtitle="Recently published editions from Kestrel & Co."
          />
        </div>
      </section>

      {/* Cover Zoom Modal */}
      {isZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Cover preview for ${book.title}`}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative max-w-md w-full bg-white p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              aria-label="Close cover preview"
              className="absolute right-3 top-3 z-10 w-9 h-9 bg-white/90 border border-[#E7E3DA] inline-flex items-center justify-center text-[#141413] hover:border-[#141413]"
            >
              <X className="w-4 h-4" />
            </button>
            <BookCover book={book} priority />
            <p className="mt-4 text-center font-serif text-sm font-semibold text-[#141413]">
              {book.title} — {book.author}
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
