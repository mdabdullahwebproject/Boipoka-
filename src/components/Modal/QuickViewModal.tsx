import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Heart, Minus, Plus, ExternalLink } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { authors } from '../../data/authors';
import { publishers } from '../../data/publishers';
import { categories } from '../../data/categories';
import { formatBDT } from '../../utils/formatters';
import { BookCover } from '../Common/BookCover';
import { RatingStars } from '../Common/RatingStars';

export const QuickViewModal: React.FC = () => {
  const { quickViewBook, closeQuickView, addToCart, toggleWishlist, isInWishlist } = useStore();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [quickViewBook?.id]);

  useEffect(() => {
    if (!quickViewBook) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [quickViewBook, closeQuickView]);

  if (!quickViewBook) return null;

  const author = authors.find((a) => a.id === quickViewBook.authorId);
  const publisher = publishers.find((p) => p.id === quickViewBook.publisherId);
  const category = categories.find((c) => c.slug === quickViewBook.categorySlug);
  const wishlisted = isInWishlist(quickViewBook.id);
  const isOutOfStock = quickViewBook.availability === 'out-of-stock';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#182b32]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={closeQuickView}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-[#c8d8e4] overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="বন্ধ করুন"
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-[#f2f2f2] text-[#182b32] hover:bg-[#2b6777] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 p-5 sm:p-7">
          <div className="sm:col-span-5 flex items-center justify-center bg-[#f2f2f2] rounded-xl p-4">
            <div className="w-40 sm:w-full max-w-[200px]">
              <BookCover book={quickViewBook} size="lg" />
            </div>
          </div>

          <div className="sm:col-span-7 flex flex-col">
            <p className="text-xs text-[#526870]">
              {category?.name} <span className="mx-1">·</span> {quickViewBook.language}
            </p>
            <h2 id="quick-view-title" className="mt-1 text-xl font-bold text-[#182b32] leading-snug">
              {quickViewBook.title}
            </h2>
            {quickViewBook.titleEn && (
              <p className="text-xs text-[#526870] font-en mt-0.5">{quickViewBook.titleEn}</p>
            )}

            <p className="mt-2 text-sm text-[#526870]">
              লেখক:{' '}
              <Link
                to={`/authors/${quickViewBook.authorId}`}
                onClick={closeQuickView}
                className="font-semibold text-[#2b6777] hover:underline"
              >
                {author?.name}
              </Link>
              <span className="mx-1.5">·</span>
              প্রকাশনী:{' '}
              <Link
                to={`/publishers/${quickViewBook.publisherId}`}
                onClick={closeQuickView}
                className="font-medium text-[#182b32] hover:text-[#2b6777]"
              >
                {publisher?.name}
              </Link>
            </p>

            <div className="mt-2.5">
              <RatingStars rating={quickViewBook.rating} reviewCount={quickViewBook.reviewCount} size="md" />
            </div>

            <div className="mt-4 flex items-baseline gap-2.5 tabular-nums font-en">
              <span className="text-2xl font-bold text-[#2b6777]">{formatBDT(quickViewBook.price)}</span>
              {quickViewBook.previousPrice && (
                <span className="text-sm text-[#526870] line-through">
                  {formatBDT(quickViewBook.previousPrice)}
                </span>
              )}
              {quickViewBook.discountPercent > 0 && (
                <span className="text-xs font-semibold text-[#52ab98]">
                  ({quickViewBook.discountPercent}% ছাড়)
                </span>
              )}
            </div>

            <p className="mt-3 text-sm text-[#526870] leading-relaxed line-clamp-3">
              {quickViewBook.description}
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-[#526870] bg-[#f2f2f2] p-3 rounded-lg">
              <div>
                ISBN: <span className="font-en text-[#182b32] font-medium">{quickViewBook.isbn}</span>
              </div>
              <div>
                পৃষ্ঠা: <span className="font-en text-[#182b32] font-medium">{quickViewBook.pages}</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center border border-[#c8d8e4] rounded-lg bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="পরিমাণ কমান"
                  className="p-2 text-[#2b6777] hover:bg-[#f2f2f2] rounded-l-lg cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-3 text-sm font-semibold tabular-nums font-en">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="পরিমাণ বাড়ান"
                  className="p-2 text-[#2b6777] hover:bg-[#f2f2f2] rounded-r-lg cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={isOutOfStock}
                onClick={() => {
                  addToCart(quickViewBook.id, qty);
                  closeQuickView();
                }}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  isOutOfStock
                    ? 'bg-[#f2f2f2] text-[#526870] cursor-not-allowed'
                    : 'bg-[#2b6777] text-white hover:bg-[#1e4b57]'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{isOutOfStock ? 'স্টক শেষ' : 'কার্টে যোগ করুন'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(quickViewBook.id)}
                aria-label="উইশলিস্ট"
                className={`p-2.5 rounded-lg border transition-colors cursor-pointer ${
                  wishlisted
                    ? 'bg-[#2b6777] border-[#2b6777] text-white'
                    : 'border-[#c8d8e4] text-[#2b6777] hover:bg-[#c8d8e4]/30'
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link
              to={`/books/${quickViewBook.id}`}
              onClick={closeQuickView}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2b6777] hover:text-[#52ab98] transition-colors"
            >
              <span>বইটির সম্পূর্ণ বিবরণ দেখুন</span>
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
