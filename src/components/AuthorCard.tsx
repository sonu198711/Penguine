import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Author } from '../types/book';
import { getBooksByAuthor } from '../data/catalog';
import { useRouter } from '../utils/router';

interface AuthorCardProps {
  author: Author;
  layout?: 'spotlight' | 'compact';
}

function AuthorMonogram({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="w-full h-full bg-[#EFECE4] flex flex-col items-center justify-center border border-[#E7E3DA] select-none">
      <span className="font-serif text-3xl font-semibold text-[#141413] tracking-tight">
        {initials}
      </span>
      <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#57534E]">
        House Author
      </span>
    </div>
  );
}

export function AuthorCard({ author, layout = 'spotlight' }: AuthorCardProps) {
  const { navigate } = useRouter();
  const [imgError, setImgError] = useState(false);
  const authorBooks = getBooksByAuthor(author.slug);

  if (layout === 'compact') {
    return (
      <article className="bg-white border border-[#E7E3DA] p-6 flex flex-col justify-between transition-all duration-200 hover:border-[#141413]">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#57534E] mb-2">
            <span>{author.city}</span>
            <span className="tabular-nums">
              {authorBooks.length} {authorBooks.length === 1 ? 'book' : 'books'}
            </span>
          </div>
          <h3 className="font-serif text-xl font-semibold text-[#141413]">
            <a
              href={`/authors/${author.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/authors/${author.slug}`);
              }}
              className="hover:text-[#E85A1B] transition-colors"
            >
              {author.name}
            </a>
          </h3>
          <p className="mt-2 text-sm text-[#57534E] leading-relaxed line-clamp-3">
            {author.shortBio}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E7E3DA]/80 flex items-center justify-between">
          <span className="text-xs text-[#78716C]">
            {author.primaryGenres.join(' · ')}
          </span>
          <button
            type="button"
            onClick={() => navigate(`/authors/${author.slug}`)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:text-[#E85A1B] transition-colors whitespace-nowrap"
          >
            Explore Author
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white border border-[#E7E3DA] grid grid-cols-1 sm:grid-cols-12 overflow-hidden">
      <div className="sm:col-span-5 aspect-square sm:aspect-auto bg-[#F5F2EB] overflow-hidden">
        {author.portrait && !imgError ? (
          <img
            src={author.portrait}
            alt={`Editorial portrait of author ${author.name}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <AuthorMonogram name={author.name} />
        )}
      </div>

      <div className="sm:col-span-7 p-6 lg:p-8 flex flex-col justify-between">
        <div>
          <p className="text-xs font-medium text-[#57534E] mb-2">
            {author.city} · {author.primaryGenres.join(' / ')}
          </p>
          <h3 className="font-serif text-2xl font-semibold text-[#141413]">
            <a
              href={`/authors/${author.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/authors/${author.slug}`);
              }}
              className="hover:text-[#E85A1B] transition-colors"
            >
              {author.name}
            </a>
          </h3>
          <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
            {author.shortBio}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#E7E3DA] flex items-center justify-between gap-4">
          <span className="text-xs text-[#78716C] tabular-nums">
            {authorBooks.length} {authorBooks.length === 1 ? 'Published Title' : 'Published Titles'}
          </span>
          <button
            type="button"
            onClick={() => navigate(`/authors/${author.slug}`)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141413] hover:text-[#E85A1B] transition-colors whitespace-nowrap"
          >
            Explore Author
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
