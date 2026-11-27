import { useState } from 'react';
import { Book } from '../types/book';

interface BookCoverProps {
  book: Book;
  className?: string;
  priority?: boolean;
  showSpine?: boolean;
}

function TypographicJacket({ book }: { book: Book }) {
  const { coverStyle, title, author, imprint } = book;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden select-none"
      style={{
        backgroundColor: coverStyle.background,
        color: coverStyle.textColor,
      }}
    >
      {/* Subtle archival linen grain & spine fold */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.16) 0.5px, transparent 0.5px)',
          backgroundSize: '6px 6px',
        }}
      />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/25 via-white/10 to-transparent" />

      {coverStyle.pattern === 'triband' && (
        <>
          <div
            className="relative z-10 px-4 py-2.5 flex items-center justify-between text-[10px] font-semibold tracking-[0.18em] uppercase"
            style={{ backgroundColor: coverStyle.bandColor, color: '#FFFFFF' }}
          >
            <span>{imprint}</span>
            <span>Kestrel</span>
          </div>
          <div className="relative z-10 mx-4 my-auto bg-[#FAF9F6] text-[#141413] px-4 py-5 border border-black/10 shadow-sm">
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#57534E] mb-2">
              {book.category}
            </p>
            <h4 className="font-serif text-base sm:text-lg font-semibold leading-snug text-[#141413]">
              {title}
            </h4>
            <div className="mt-3 pt-2.5 border-t border-[#E7E3DA] text-xs font-medium text-[#57534E]">
              {author}
            </div>
          </div>
          <div
            className="relative z-10 h-6 w-full"
            style={{ backgroundColor: coverStyle.bandColor }}
          />
        </>
      )}

      {coverStyle.pattern === 'arch' && (
        <div className="relative z-10 flex flex-col justify-between h-full p-5">
          <div className="flex items-center justify-between text-[10px] tracking-[0.18em] uppercase opacity-80">
            <span>{imprint}</span>
            <span>{book.publicationDate.slice(0, 4)}</span>
          </div>
          <div className="my-auto py-4">
            <div
              className="w-16 h-24 mx-auto mb-5 rounded-t-full border-2 flex items-end justify-center pb-2"
              style={{ borderColor: coverStyle.accentColor }}
            >
              <div
                className="w-8 h-12 rounded-t-full opacity-75"
                style={{ backgroundColor: coverStyle.bandColor }}
              />
            </div>
            <h4 className="font-serif text-lg sm:text-xl font-semibold leading-tight text-center">
              {title}
            </h4>
          </div>
          <div className="pt-3 border-t border-current/20 flex items-center justify-between text-xs">
            <span className="font-medium">{author}</span>
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: coverStyle.bandColor }}
            />
          </div>
        </div>
      )}

      {coverStyle.pattern === 'grid' && (
        <div className="relative z-10 flex flex-col justify-between h-full p-5">
          <div
            className="h-1.5 w-12"
            style={{ backgroundColor: coverStyle.bandColor }}
          />
          <div className="my-auto">
            <p className="text-[10px] uppercase tracking-[0.18em] opacity-70 mb-2">
              {imprint}
            </p>
            <h4 className="font-serif text-lg sm:text-xl font-semibold leading-tight">
              {title}
            </h4>
            {book.subtitle && (
              <p className="mt-2 text-[11px] leading-snug opacity-75 line-clamp-2">
                {book.subtitle}
              </p>
            )}
          </div>
          <div className="grid grid-cols-3 gap-1 pt-4 border-t border-current/15 items-end">
            <span className="col-span-2 text-xs font-semibold">{author}</span>
            <span
              className="h-3 w-full"
              style={{ backgroundColor: coverStyle.bandColor }}
            />
          </div>
        </div>
      )}

      {coverStyle.pattern === 'monolith' && (
        <div className="relative z-10 flex flex-col justify-between h-full p-5">
          <div className="text-[10px] uppercase tracking-[0.2em] opacity-75">
            {imprint}
          </div>
          <div className="my-auto border-y border-current/25 py-5">
            <h4 className="font-serif text-lg sm:text-xl font-semibold leading-snug">
              {title}
            </h4>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="tracking-wide font-medium">{author}</span>
            <span className="text-[10px] uppercase tracking-widest opacity-70">
              {book.format}
            </span>
          </div>
        </div>
      )}

      {coverStyle.pattern === 'botanical' && (
        <div className="relative z-10 flex flex-col justify-between h-full p-5">
          <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.16em] opacity-85">
            <span>{imprint}</span>
            <span>Illustrated</span>
          </div>
          <div className="my-auto text-center px-2">
            <svg
              viewBox="0 0 64 40"
              className="w-12 h-8 mx-auto mb-3 opacity-85"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M32 36V12M32 24C24 24 18 18 16 10C24 10 30 16 32 24ZM32 20C40 20 46 14 48 6C40 6 34 12 32 20Z"
                stroke={coverStyle.accentColor}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h4 className="font-serif text-lg font-semibold leading-snug">
              {title}
            </h4>
          </div>
          <div className="text-center text-xs font-medium pt-2 border-t border-current/20">
            {author}
          </div>
        </div>
      )}
    </div>
  );
}

export function BookCover({
  book,
  className = '',
  priority = false,
  showSpine = true,
}: BookCoverProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-[3px] bg-[#F5F2EB] ${
        showSpine ? 'book-shadow' : ''
      } ${className}`}
    >
      {book.coverImage && !imageError ? (
        <>
          <img
            src={book.coverImage}
            alt={`${book.title} by ${book.author} book cover`}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out"
          />
          {showSpine && (
            <div className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/20 via-white/10 to-transparent" />
          )}
        </>
      ) : (
        <TypographicJacket book={book} />
      )}
    </div>
  );
}
