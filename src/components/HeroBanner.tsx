import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { getBookBySlug } from '../data/catalog';
import { useRouter } from '../utils/router';
import { BookCover } from './BookCover';

export function HeroBanner() {
  const { navigate } = useRouter();
  const leadBook = getBookBySlug('the-monsoon-cartographer');

  if (!leadBook) return null;

  return (
    <section className="bg-[#FAF9F6] border-b border-[#E7E3DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E85A1B] mb-4">
              Autumn Lead Release · {leadBook.imprint}
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold text-[#141413] leading-[1.08] tracking-tight">
              Stories crafted for slow reading and lasting shelf life.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#57534E] leading-relaxed max-w-2xl">
              Featuring our flagship novel{' '}
              <span className="font-serif italic text-[#141413] font-medium">
                {leadBook.title}
              </span>{' '}
              by {leadBook.author}—an atmospheric coastal epic of brass astrolabes, spice routes, and recovered family letters along the Malabar shore.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/books')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#141413] text-white text-sm font-semibold hover:bg-[#E85A1B] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Books</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate(`/books/${leadBook.slug}`)}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#141413] text-[#141413] text-sm font-semibold hover:bg-[#141413] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Discover More</span>
              </button>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E7E3DA] grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="font-serif text-xl sm:text-2xl font-semibold text-[#141413] tabular-nums">
                  10
                </p>
                <p className="text-xs text-[#57534E] mt-0.5">Editorial Categories</p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl font-semibold text-[#141413] tabular-nums">
                  18
                </p>
                <p className="text-xs text-[#57534E] mt-0.5">Curated Editions</p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl font-semibold text-[#141413] tabular-nums">
                  8
                </p>
                <p className="text-xs text-[#57534E] mt-0.5">House Authors</p>
              </div>
            </div>
          </motion.div>

          {/* Right Featured Book Cover Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full bg-white border border-[#E7E3DA] p-6 sm:p-8 flex flex-col justify-between">
              <div className="max-w-[280px] sm:max-w-[300px] w-full mx-auto">
                <button
                  type="button"
                  onClick={() => navigate(`/books/${leadBook.slug}`)}
                  className="block w-full text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85A1B]"
                  aria-label={`Read about ${leadBook.title}`}
                >
                  <BookCover
                    book={leadBook}
                    priority
                    className="transition-transform duration-300 group-hover:-translate-y-1.5"
                  />
                </button>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E7E3DA] flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#57534E]">
                    {leadBook.category} · {leadBook.format}
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-[#141413] mt-0.5">
                    {leadBook.title}
                  </h2>
                  <p className="text-sm text-[#57534E]">{leadBook.author}</p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(`/books/${leadBook.slug}`)}
                  className="text-xs font-semibold text-[#E85A1B] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Read Synopsis →
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
