import { CATEGORIES } from '../data/catalog';
import { useRouter } from '../utils/router';

export function Footer() {
  const { navigate } = useRouter();

  const handleLink = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <footer className="bg-[#141413] text-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Publisher Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex items-center gap-2.5 font-serif text-2xl font-bold tracking-tight text-white"
            >
              <span className="inline-block w-2.5 h-6 bg-[#E85A1B]" aria-hidden="true" />
              <span>Kestrel &amp; Co.</span>
            </a>
            <p className="text-sm text-[#A8A29E] leading-relaxed max-w-sm">
              An independent literary and trade publishing house dedicated to enduring fiction, narrative non-fiction, scholarship, and illustrated editions from New Delhi and London.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-medium text-[#D6D0C4]">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E85A1B] transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E85A1B] transition-colors"
              >
                X / Twitter
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E85A1B] transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Books & Imprints */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A8A29E] mb-4">
              Books
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E7E3DA]">
              <li>
                <a
                  href="/books"
                  onClick={(e) => handleLink(e, '/books')}
                  className="hover:text-[#E85A1B] transition-colors"
                >
                  All Books
                </a>
              </li>
              <li>
                <a
                  href="/books?filter=new-releases"
                  onClick={(e) => handleLink(e, '/books?filter=new-releases')}
                  className="hover:text-[#E85A1B] transition-colors"
                >
                  New Releases
                </a>
              </li>
              <li>
                <a
                  href="/books?filter=bestsellers"
                  onClick={(e) => handleLink(e, '/books?filter=bestsellers')}
                  className="hover:text-[#E85A1B] transition-colors"
                >
                  Bestsellers
                </a>
              </li>
              <li>
                <a
                  href="/books?filter=collector-series"
                  onClick={(e) => handleLink(e, '/books?filter=collector-series')}
                  className="hover:text-[#E85A1B] transition-colors"
                >
                  Collector Series
                </a>
              </li>
              <li>
                <a
                  href="/authors"
                  onClick={(e) => handleLink(e, '/authors')}
                  className="hover:text-[#E85A1B] transition-colors"
                >
                  Authors Directory
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A8A29E] mb-4">
              Categories
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#E7E3DA]">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <a
                    href={`/books?category=${encodeURIComponent(category.name)}`}
                    onClick={(e) =>
                      handleLink(e, `/books?category=${encodeURIComponent(category.name)}`)
                    }
                    className="hover:text-[#E85A1B] transition-colors"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* House & Legal */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A8A29E] mb-4">
              The House
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E7E3DA]">
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLink(e, '/about')}
                  className="hover:text-[#E85A1B] transition-colors"
                >
                  About the Publisher
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="hover:text-[#E85A1B] transition-colors"
                >
                  Contact &amp; Submissions
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => handleLink(e, '/privacy')}
                  className="hover:text-[#E85A1B] transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => handleLink(e, '/terms')}
                  className="hover:text-[#E85A1B] transition-colors"
                >
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A8A29E]">
          <p>
            © {new Date().getFullYear()} Kestrel &amp; Co. Publishing House Pvt. Ltd. All rights reserved.
          </p>
          <p>New Delhi · London · Singapore</p>
        </div>
      </div>
    </footer>
  );
}
