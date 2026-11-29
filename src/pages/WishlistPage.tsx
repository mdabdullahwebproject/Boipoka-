import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getBookById } from '../data/books';
import { authors } from '../data/authors';
import { formatBDT } from '../utils/formatters';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { BookCover } from '../components/Common/BookCover';

export const WishlistPage: React.FC = () => {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  const savedBooks = wishlist
    .map((id) => getBookById(id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumb items={[{ label: 'উইশলিস্ট' }]} />

      <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#c8d8e4]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#182b32]">আপনার সংরক্ষিত উইশলিস্ট</h1>
          <p className="mt-1 text-sm text-[#526870] tabular-nums">মোট {savedBooks.length}টি বই সংরক্ষিত রয়েছে</p>
        </div>
      </div>

      {savedBooks.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#c8d8e4] p-10 sm:p-14 text-center">
          <Heart className="w-14 h-14 text-[#52ab98] mx-auto mb-3" />
          <h2 className="text-xl font-bold text-[#182b32]">উইশলিস্টে কোনো বই নেই</h2>
          <p className="mt-2 text-sm text-[#526870] max-w-md mx-auto">
            পরবর্তীতে কেনার জন্য পছন্দের বইগুলোতে হার্ট আইকনে ক্লিক করে সংরক্ষণ করে রাখুন।
          </p>
          <Link
            to="/books"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2b6777] hover:bg-[#1e4b57] text-white text-sm font-bold transition-colors"
          >
            <span>বই খুঁজুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedBooks.map((book) => {
            const author = authors.find((a) => a.id === book.authorId);
            const isOutOfStock = book.availability === 'out-of-stock';
            return (
              <div
                key={book.id}
                className="bg-white rounded-2xl border border-[#c8d8e4]/80 p-4 flex gap-4 items-center"
              >
                <Link to={`/books/${book.id}`} className="w-20 shrink-0">
                  <BookCover book={book} size="sm" />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link
                    to={`/books/${book.id}`}
                    className="text-sm sm:text-base font-bold text-[#182b32] hover:text-[#2b6777] line-clamp-2"
                  >
                    {book.title}
                  </Link>
                  <p className="text-xs text-[#526870] mt-0.5">{author?.name}</p>

                  <div className="mt-2 flex items-baseline gap-2 tabular-nums font-en">
                    <span className="text-base font-bold text-[#2b6777]">{formatBDT(book.price)}</span>
                    {book.previousPrice && (
                      <span className="text-xs text-[#526870] line-through">
                        {formatBDT(book.previousPrice)}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isOutOfStock}
                      onClick={() => addToCart(book.id, 1)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        isOutOfStock
                          ? 'bg-[#f2f2f2] text-[#526870] cursor-not-allowed'
                          : 'bg-[#2b6777] hover:bg-[#1e4b57] text-white'
                      }`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{isOutOfStock ? 'স্টক শেষ' : 'কার্টে নিন'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(book.id)}
                      aria-label="উইশলিস্ট থেকে সরান"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#c8d8e4] text-xs font-medium text-[#526870] hover:text-[#2b6777] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>সরান</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
