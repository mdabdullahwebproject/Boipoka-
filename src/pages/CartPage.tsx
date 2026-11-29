import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getBookById } from '../data/books';
import { authors } from '../data/authors';
import { calculateDeliveryCharge, formatBDT } from '../utils/formatters';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { BookCover } from '../components/Common/BookCover';

export const CartPage: React.FC = () => {
  const { cart, cartSubtotal, cartSavings, updateCartQuantity, removeFromCart, clearCart } = useStore();

  const cartDetails = cart
    .map((item) => {
      const book = getBookById(item.bookId);
      if (!book) return null;
      const author = authors.find((a) => a.id === book.authorId);
      return { item, book, author };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const hasFreeDeliveryBook = cartDetails.some((d) => d.book.collections.includes('freeDelivery'));
  const deliveryCharge = calculateDeliveryCharge(cartSubtotal, hasFreeDeliveryBook, 'ঢাকা');
  const grandTotal = cartSubtotal + deliveryCharge;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumb items={[{ label: 'শপিং কার্ট' }]} />

      <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#c8d8e4]">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#182b32]">আপনার শপিং কার্ট</h1>
        {cartDetails.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs sm:text-sm font-semibold text-[#526870] hover:text-[#2b6777] cursor-pointer"
          >
            সব মুছুন
          </button>
        )}
      </div>

      {cartDetails.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#c8d8e4] p-10 sm:p-14 text-center">
          <ShoppingBag className="w-14 h-14 text-[#52ab98] mx-auto mb-3" />
          <h2 className="text-xl font-bold text-[#182b32]">আপনার কার্টটি বর্তমানে খালি</h2>
          <p className="mt-2 text-sm text-[#526870] max-w-md mx-auto">
            পছন্দের বইগুলো খুঁজে কার্টে যোগ করুন। ১,২০০৳+ অর্ডারে পাচ্ছেন ফ্রি হোম ডেলিভারি।
          </p>
          <Link
            to="/books"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2b6777] hover:bg-[#1e4b57] text-white text-sm font-bold transition-colors"
          >
            <span>বই ব্রাউজ করুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-3.5">
            {cartDetails.map(({ item, book, author }) => (
              <div
                key={book.id}
                className="bg-white rounded-2xl border border-[#c8d8e4]/80 p-4 flex items-center gap-4"
              >
                <Link to={`/books/${book.id}`} className="w-16 sm:w-20 shrink-0">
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

                  <div className="mt-2 flex flex-wrap items-center gap-2 tabular-nums font-en">
                    <span className="text-sm sm:text-base font-bold text-[#2b6777]">
                      {formatBDT(book.price)}
                    </span>
                    {book.previousPrice && (
                      <span className="text-xs text-[#526870] line-through">
                        {formatBDT(book.previousPrice)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
                  <div className="inline-flex items-center border border-[#c8d8e4] rounded-lg bg-white">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(book.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      aria-label="পরিমাণ কমান"
                      className="p-2 text-[#2b6777] hover:bg-[#f2f2f2] disabled:opacity-40 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-sm font-bold tabular-nums font-en">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(book.id, item.quantity + 1)}
                      aria-label="পরিমাণ বাড়ান"
                      className="p-2 text-[#2b6777] hover:bg-[#f2f2f2] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-right min-w-[72px] tabular-nums font-en">
                    <p className="text-sm sm:text-base font-bold text-[#182b32]">
                      {formatBDT(book.price * item.quantity)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(book.id)}
                    aria-label="সরান"
                    className="p-2 rounded-lg text-[#526870] hover:text-[#2b6777] hover:bg-[#f2f2f2] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            <div className="pt-2">
              <Link
                to="/books"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2b6777] hover:text-[#52ab98]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>আরও বই কেনাকাটা চালিয়ে যান</span>
              </Link>
            </div>
          </div>

          {/* Summary Panel */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl border border-[#c8d8e4] p-6 sticky top-28">
              <h2 className="text-lg font-bold text-[#182b32] pb-3 border-b border-[#f2f2f2]">
                অর্ডার সারসংক্ষেপ
              </h2>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#526870]">সাবটোটাল</dt>
                  <dd className="font-semibold text-[#182b32] font-en tabular-nums">
                    {formatBDT(cartSubtotal)}
                  </dd>
                </div>

                {cartSavings > 0 && (
                  <div className="flex justify-between text-[#52ab98]">
                    <dt>মোট সাশ্রয় (ছাড়)</dt>
                    <dd className="font-semibold font-en tabular-nums">-{formatBDT(cartSavings)}</dd>
                  </div>
                )}

                <div className="flex justify-between">
                  <dt className="text-[#526870]">আনুমানিক ডেলিভারি চার্জ (ঢাকা)</dt>
                  <dd className="font-semibold text-[#182b32] font-en tabular-nums">
                    {deliveryCharge === 0 ? 'ফ্রি' : formatBDT(deliveryCharge)}
                  </dd>
                </div>

                <div className="pt-3 border-t border-[#f2f2f2] flex justify-between items-baseline">
                  <dt className="text-base font-bold text-[#182b32]">সর্বমোট (Grand Total)</dt>
                  <dd className="text-xl font-bold text-[#2b6777] font-en tabular-nums">
                    {formatBDT(grandTotal)}
                  </dd>
                </div>
              </dl>

              <Link
                to="/checkout"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#2b6777] hover:bg-[#1e4b57] text-white text-sm sm:text-base font-bold transition-colors"
              >
                <span>চেকআউট করুন</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <p className="mt-3 text-[11px] text-[#526870] text-center">
                ১,২০০৳+ অর্ডারে অথবা ফ্রি-ডেলিভারি বই থাকলে কোনো শিপিং চার্জ নেই।
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
