import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { Book } from '../../types';
import { authors } from '../../data/authors';
import { publishers } from '../../data/publishers';
import { formatBDT } from '../../utils/formatters';
import { useStore } from '../../context/StoreContext';
import { BookCover } from '../Common/BookCover';
import { RatingStars } from '../Common/RatingStars';

interface ProductCardProps {
  book: Book;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ book, compact = false }) => {
  const { addToCart, toggleWishlist, isInWishlist, openQuickView } = useStore();
  const author = authors.find((a) => a.id === book.authorId);
  const publisher = publishers.find((p) => p.id === book.publisherId);
  const wishlisted = isInWishlist(book.id);

  const isOutOfStock = book.availability === 'out-of-stock';
  const isPreOrder = book.availability === 'pre-order';
  const isLowStock = book.availability === 'low-stock';

  return (
    <article className="group relative flex flex-col h-full bg-white rounded-xl border border-[#c8d8e4]/70 hover:border-[#2b6777]/40 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 overflow-hidden">
      {/* Cover Container */}
      <div className="relative p-3 pb-2 bg-white">
        <Link to={`/books/${book.id}`} className="block focus:outline-none">
          <BookCover book={book} />
        </Link>

        {/* Discount tag (single clean accent tag) */}
        {book.discountPercent > 0 && !isOutOfStock && (
          <span className="absolute top-4 left-4 z-10 px-2 py-0.5 rounded-md bg-[#52ab98] text-white text-[11px] font-semibold tabular-nums font-en shadow-xs">
            -{book.discountPercent}%
          </span>
        )}

        {/* Quick Actions on Top Right */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(book.id);
            }}
            aria-label={wishlisted ? 'উইশলিস্ট থেকে সরান' : 'উইশলিস্টে যোগ করুন'}
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
              wishlisted
                ? 'bg-[#2b6777] border-[#2b6777] text-white'
                : 'bg-white/95 border-[#c8d8e4] text-[#2b6777] hover:bg-[#c8d8e4]/40'
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              openQuickView(book);
            }}
            aria-label="দ্রুত দেখুন"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/95 border border-[#c8d8e4] text-[#2b6777] hover:bg-[#2b6777] hover:text-white transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Out of stock overlay notice */}
        {isOutOfStock && (
          <div className="absolute inset-x-3 bottom-2 py-1 text-center rounded-md bg-[#182b32]/85 text-white text-xs font-medium">
            স্টক শেষ
          </div>
        )}
      </div>

      {/* Metadata & Pricing */}
      <div className={`flex flex-col flex-1 px-3.5 pb-3.5 ${compact ? 'pt-1' : 'pt-1.5'}`}>
        {/* Unboxed Author · Publisher metadata */}
        <p className="text-[11px] text-[#526870] truncate">
          <Link to={`/authors/${book.authorId}`} className="hover:text-[#2b6777] transition-colors">
            {author?.name}
          </Link>
          <span aria-hidden="true" className="mx-1">·</span>
          <Link to={`/publishers/${book.publisherId}`} className="hover:text-[#2b6777] transition-colors">
            {publisher?.name}
          </Link>
        </p>

        {/* Book Title */}
        <h3 className="mt-1 text-sm sm:text-[15px] font-semibold text-[#182b32] leading-snug line-clamp-2 min-h-[2.5rem]">
          <Link to={`/books/${book.id}`} className="hover:text-[#2b6777] transition-colors">
            {book.title}
          </Link>
        </h3>

        {/* Rating */}
        <div className="mt-1.5">
          <RatingStars rating={book.rating} reviewCount={book.reviewCount} />
        </div>

        {/* Availability Status */}
        <div className="mt-1.5 text-[11px] font-medium">
          {isOutOfStock ? (
            <span className="text-[#526870]">বর্তমানে পাওয়া যাচ্ছে না</span>
          ) : isPreOrder ? (
            <span className="text-[#2b6777]">প্রি-অর্ডার চলছে</span>
          ) : isLowStock ? (
            <span className="text-[#52ab98] tabular-nums">সীমিত স্টক ({book.stockCount}টি বাকি)</span>
          ) : (
            <span className="text-[#52ab98]">স্টকে আছে</span>
          )}
        </div>

        {/* Price Row & Action */}
        <div className="mt-auto pt-3 flex items-center justify-between gap-2 border-t border-[#f2f2f2]">
          <div className="flex items-baseline gap-1.5 tabular-nums font-en">
            <span className="text-base font-bold text-[#2b6777]">{formatBDT(book.price)}</span>
            {book.previousPrice && book.previousPrice > book.price && (
              <span className="text-xs text-[#526870] line-through">
                {formatBDT(book.previousPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={() => addToCart(book.id, 1)}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isOutOfStock
                ? 'bg-[#f2f2f2] text-[#526870] cursor-not-allowed'
                : 'bg-[#2b6777] text-white hover:bg-[#1e4b57]'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{isPreOrder ? 'প্রি-অর্ডার' : 'কার্টে নিন'}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
