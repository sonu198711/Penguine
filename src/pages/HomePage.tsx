import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  AUTHORS,
  CATEGORIES,
  EDITORIAL_CAMPAIGN_BANNER,
  getBestsellerBooks,
  getFeaturedBooks,
} from '../data/catalog';
import { useRouter } from '../utils/router';
import { AuthorCard } from '../components/AuthorCard';
import { BookCarousel } from '../components/BookCarousel';
import { BookGrid } from '../components/BookGrid';
import { CategoryCard } from '../components/CategoryCard';
import { HeroBanner } from '../components/HeroBanner';
import { LatestBooksSlider } from '../components/LatestBooksSlider';
import { NewsletterForm } from '../components/NewsletterForm';

export function HomePage() {
  const { navigate } = useRouter();
  const [bannerError, setBannerError] = useState(false);

  const featuredBooks = getFeaturedBooks();
  const bestsellerBooks = getBestsellerBooks();
  const portraitAuthors = AUTHORS.filter((a) => Boolean(a.portrait));
  const additionalFeaturedAuthors = AUTHORS.filter((a) => a.featured && !a.portrait);

  return (
    <div>
      {/* A. Hero Section */}
      <HeroBanner />

      {/* B. Featured / Highlighted Books */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E85A1B] mb-2">
                Editorial Picks
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141413]">
                Featured &amp; Highlighted Books
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#57534E] max-w-2xl">
                Essential works selected by our commissioning editors across fiction, public history, and contemporary thought.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/books?filter=featured')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] hover:text-[#E85A1B] underline underline-offset-4 transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
            >
              <span>View Featured Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <BookGrid books={featuredBooks} showDate showBestsellerLabel columns={4} />
        </div>
      </section>

      {/* C. Latest / Newly Published Books */}
      <section className="py-16 lg:py-20 bg-[#FAF9F6] border-y border-[#E7E3DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LatestBooksSlider />
        </div>
      </section>

      {/* D. Explore Categories */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E85A1B] mb-2">
                Browse by Subject
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141413]">
                Explore Categories
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#57534E] max-w-2xl">
                Ten curated lists spanning literary fiction, historical scholarship, enterprise, and illustrated children’s editions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/books')}
              className="text-sm font-semibold text-[#141413] hover:text-[#E85A1B] underline underline-offset-4 transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
            >
              Browse All Books →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {CATEGORIES.map((category, index) => (
              <CategoryCard key={category.slug} category={category} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* E. Bestselling Books */}
      <section className="py-16 lg:py-20 bg-[#FAF9F6] border-y border-[#E7E3DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookCarousel
            title="Bestselling Books"
            subtitle="Readers’ enduring favourites across bookshops, university campuses, and reading circles."
            books={bestsellerBooks}
            showBestsellerLabel
            actionLabel="All Bestsellers"
            onActionClick={() => navigate('/books?filter=bestsellers')}
          />
        </div>
      </section>

      {/* F. Featured Authors */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E85A1B] mb-2">
                The Writers
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141413]">
                Featured Authors
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#57534E] max-w-2xl">
                Novelists, historians, and thinkers shaping contemporary literary conversation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/authors')}
              className="text-sm font-semibold text-[#141413] hover:text-[#E85A1B] underline underline-offset-4 transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
            >
              Explore All Authors →
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {portraitAuthors.map((author) => (
              <AuthorCard key={author.slug} author={author} layout="spotlight" />
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {additionalFeaturedAuthors.map((author) => (
              <AuthorCard key={author.slug} author={author} layout="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* G. Promotional Editorial Banner */}
      <section className="bg-[#141413] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 relative aspect-[16/9] overflow-hidden bg-[#292524] border border-white/10">
              {!bannerError ? (
                <img
                  src={EDITORIAL_CAMPAIGN_BANNER}
                  alt="Clothbound collector books stacked beside a brass desk lamp"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center bg-gradient-to-br from-[#292524] to-[#141413]">
                  <p className="font-serif text-2xl text-[#E7D8C9]">
                    The Kestrel Clothbound Collector’s Library
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E85A1B] mb-3">
                Collector Imprint
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
                The Kestrel Collector’s Clothbound Series
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#D6D0C4] leading-relaxed">
                Smyth-sewn bindings, archival acid-free paper, and newly commissioned introductions. Designed to endure for decades on personal shelves and library tables.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/books?filter=collector-series')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E85A1B] text-white text-sm font-semibold hover:bg-[#CF4B11] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="text-sm font-semibold text-[#FAF9F6] hover:text-[#E85A1B] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                >
                  About Our Craft
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. Newsletter Section */}
      <NewsletterForm />
    </div>
  );
}
