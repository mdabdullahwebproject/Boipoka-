import React, { useState } from 'react';
import { Book } from '../../types';
import { authors } from '../../data/authors';
import { publishers } from '../../data/publishers';

interface BookCoverProps {
  book: Book;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BookCover: React.FC<BookCoverProps> = ({ book, className = '', size = 'md' }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const author = authors.find((a) => a.id === book.authorId);
  const publisher = publishers.find((p) => p.id === book.publisherId);
  const palette = book.coverPalette ?? { bg: '#2b6777', accent: '#52ab98', text: '#ffffff' };

  const showImage = Boolean(book.coverImage) && !imgFailed;

  const titleSizeClass =
    size === 'sm'
      ? 'text-[10px] leading-tight'
      : size === 'lg'
        ? 'text-xl sm:text-2xl leading-snug'
        : 'text-sm leading-snug';

  const authorSizeClass = size === 'sm' ? 'text-[8px]' : size === 'lg' ? 'text-sm' : 'text-[11px]';

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#f2f2f2] select-none ${className}`}
    >
      {showImage ? (
        <div className="relative h-full w-full flex items-center justify-center p-2 bg-[#f2f2f2]">
          {!imgLoaded && (
            <div className="absolute inset-2 rounded bg-[#c8d8e4]/40 animate-pulse" aria-hidden="true" />
          )}
          <img
            src={book.coverImage}
            alt={`${book.title} - ${author?.name ?? ''}`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgFailed(true)}
            className={`h-full w-full object-contain drop-shadow-sm transition-opacity duration-200 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      ) : (
        /* Editorial Hardcover Book Jacket Fallback */
        <div
          className="relative h-full w-full flex flex-col justify-between p-3 sm:p-4 shadow-inner overflow-hidden"
          style={{
            backgroundColor: palette.bg,
            color: palette.text,
          }}
        >
          {/* Subtle spine groove */}
          <div
            className="absolute inset-y-0 left-0 w-2.5 sm:w-3 opacity-25"
            style={{ backgroundColor: '#000000' }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-y-0 left-2.5 sm:left-3 w-px opacity-30"
            style={{ backgroundColor: '#ffffff' }}
            aria-hidden="true"
          />

          {/* Decorative top hairline */}
          <div className="relative z-10 pl-2 flex items-center justify-between gap-2">
            <span
              className="text-[9px] sm:text-[10px] font-medium tracking-wide uppercase opacity-85 truncate"
              style={{ color: palette.text }}
            >
              {publisher?.nameEn ?? publisher?.name ?? 'Boipoka'}
            </span>
            <span
              className="h-1.5 w-6 rounded-full shrink-0"
              style={{ backgroundColor: palette.accent }}
              aria-hidden="true"
            />
          </div>

          {/* Center Title Block */}
          <div className="relative z-10 pl-2 my-auto py-2">
            <div
              className="w-8 h-0.5 mb-2 rounded-full"
              style={{ backgroundColor: palette.accent }}
              aria-hidden="true"
            />
            <h4 className={`font-bold text-balance line-clamp-4 ${titleSizeClass}`}>
              {book.title}
            </h4>
            {book.titleEn && size !== 'sm' && (
              <p className="mt-1 text-[10px] opacity-75 font-en line-clamp-1">{book.titleEn}</p>
            )}
          </div>

          {/* Bottom Author Plate */}
          <div className="relative z-10 pl-2 pt-2 border-t border-white/20 flex items-end justify-between gap-1">
            <span className={`font-medium opacity-95 truncate ${authorSizeClass}`}>
              {author?.name ?? ''}
            </span>
            {size === 'lg' && (
              <span className="text-[10px] opacity-75 shrink-0">{book.edition}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
