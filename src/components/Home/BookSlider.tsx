import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Book } from '../../types';
import { ProductCard } from '../ProductCard/ProductCard';

interface BookSliderProps {
  title: string;
  subtitle?: string;
  viewAllTo: string;
  viewAllLabel?: string;
  books: Book[];
  mode?: 'grid' | 'slider';
}

export const BookSlider: React.FC<BookSliderProps> = ({
  title,
  subtitle,
  viewAllTo,
  viewAllLabel = 'সব দেখুন',
  books,
  mode = 'slider',
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.clientWidth;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -width * 0.75 : width * 0.75,
      behavior: 'smooth',
    });
  };

  if (books.length === 0) return null;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#182b32]">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-[#526870]">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          {mode === 'slider' && (
            <div className="hidden md:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollByAmount('left')}
                aria-label="বামে স্ক্রল করুন"
                className="w-8 h-8 rounded-lg border border-[#c8d8e4] bg-white hover:bg-[#2b6777] hover:text-white text-[#2b6777] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount('right')}
                aria-label="ডানে স্ক্রল করুন"
                className="w-8 h-8 rounded-lg border border-[#c8d8e4] bg-white hover:bg-[#2b6777] hover:text-white text-[#2b6777] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
          <Link
            to={viewAllTo}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2b6777] hover:text-[#52ab98] transition-colors whitespace-nowrap"
          >
            <span>{viewAllLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {mode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {books.slice(0, 10).map((book) => (
            <ProductCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="flex gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-2 snap-x"
        >
          {books.map((book) => (
            <div
              key={book.id}
              className="w-[46%] sm:w-[31%] md:w-[23.5%] lg:w-[19%] shrink-0 snap-start"
            >
              <ProductCard book={book} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
