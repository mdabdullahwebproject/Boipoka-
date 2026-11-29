import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Heart,
  Minus,
  Plus,
  CheckCircle2,
  Truck,
  BookOpen,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { books, getBookById } from '../data/books';
import { authors } from '../data/authors';
import { publishers } from '../data/publishers';
import { categories } from '../data/categories';
import { formatBDT } from '../utils/formatters';
import { useStore } from '../context/StoreContext';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { BookCover } from '../components/Common/BookCover';
import { RatingStars } from '../components/Common/RatingStars';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { Review } from '../types';

export const BookDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist, markBookViewed, showToast } = useStore();

  const book = id ? getBookById(id) : undefined;
  const [qty, setQty] = useState(1);
  const [activeView, setActiveView] = useState<'cover' | 'preview'>('cover');
  const [customReviews, setCustomReviews] = useState<Review[]>([]);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  useEffect(() => {
    setQty(1);
    setActiveView('cover');
    setCustomReviews([]);
    if (book) {
      markBookViewed(book.id);
    }
  }, [book?.id, markBookViewed]);

  const relatedBooks = useMemo(() => {
    if (!book) return [];
    return books
      .filter((b) => b.id !== book.id && (b.categorySlug === book.categorySlug || b.authorId === book.authorId))
      .slice(0, 5);
  }, [book]);

  const bundleBooks = useMemo(() => {
    if (!book) return [];
    return books
      .filter((b) => b.id !== book.id && b.availability !== 'out-of-stock')
      .slice(0, 2);
  }, [book]);

  if (!book) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#182b32]">বইটি পাওয়া যায়নি</h1>
        <p className="mt-2 text-sm text-[#526870]">দুঃখিত, আপনি যে বইটি খুঁজছেন তা আমাদের তালিকায় নেই।</p>
        <Link
          to="/books"
          className="mt-5 inline-block px-5 py-2.5 rounded-xl bg-[#2b6777] text-white text-sm font-semibold"
        >
          সকল বই দেখুন
        </Link>
      </div>
    );
  }

  const author = authors.find((a) => a.id === book.authorId);
  const publisher = publishers.find((p) => p.id === book.publisherId);
  const category = categories.find((c) => c.slug === book.categorySlug);
  const wishlisted = isInWishlist(book.id);
  const isOutOfStock = book.availability === 'out-of-stock';

  const allReviews = [...customReviews, ...book.reviews];
  const bundleItems = [book, ...bundleBooks];
  const bundleTotal = bundleItems.reduce((sum, item) => sum + item.price, 0);

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    addToCart(book.id, qty);
    navigate('/checkout');
  };

  const handleBundleAdd = () => {
    bundleItems.forEach((item) => {
      if (item.availability !== 'out-of-stock') {
        addToCart(item.id, 1);
      }
    });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewText.trim()) {
      showToast('অনুগ্রহ করে আপনার নাম ও মন্তব্য লিখুন।', 'error');
      return;
    }
    const newRev: Review = {
      id: `rev-user-${Date.now()}`,
      userName: `${reviewerName.trim()} (ডেমো)`,
      rating: reviewRating,
      date: 'আজ',
      comment: reviewText.trim(),
      verifiedDemo: true,
    };
    setCustomReviews((prev) => [newRev, ...prev]);
    setReviewerName('');
    setReviewText('');
    showToast('আপনার রিভিউ যোগ করা হয়েছে (ডেমো)।', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumb
        items={[
          { label: category?.name ?? 'বই', to: category ? `/categories/${category.slug}` : '/books' },
          { label: book.title },
        ]}
      />

      {/* Main Contiguous Product Module */}
      <div className="bg-white rounded-2xl border border-[#c8d8e4]/80 p-5 sm:p-8 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Large Book Cover & Preview Switcher */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[320px] bg-[#f2f2f2] rounded-2xl p-5 border border-[#c8d8e4]/60">
              {activeView === 'cover' ? (
                <BookCover book={book} size="lg" />
              ) : (
                <div className="aspect-[3/4] rounded-lg bg-white border border-[#c8d8e4] p-5 flex flex-col justify-between shadow-inner">
                  <div>
                    <p className="text-[11px] font-semibold text-[#52ab98] uppercase tracking-wider">
                      একটু পড়ে দেখুন (নমুনা পৃষ্ঠা)
                    </p>
                    <h4 className="mt-2 text-base font-bold text-[#182b32]">{book.title}</h4>
                    <p className="text-xs text-[#526870] mb-3">লেখক: {author?.name}</p>
                    <div className="h-px bg-[#c8d8e4] mb-3" />
                    <p className="text-xs sm:text-sm text-[#182b32] leading-relaxed">
                      {book.description}
                    </p>
                    <p className="mt-3 text-xs text-[#526870] leading-relaxed">
                      অধ্যায় ১: প্রতিটি বই পাঠকের ভাবনার জগতে নতুন জানালা খুলে দেয়। {book.title} বইটিতে লেখক অত্যন্ত যত্ন ও গভীরতার সাথে মূল বিষয়বস্তু উপস্থাপন করেছেন...
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#f2f2f2] flex justify-between text-[11px] text-[#526870] font-en">
                    <span>{publisher?.nameEn}</span>
                    <span>পৃষ্ঠা ১ / {book.pages}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Preview Switcher Thumbnails */}
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveView('cover')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  activeView === 'cover'
                    ? 'bg-[#2b6777] text-white border-[#2b6777]'
                    : 'bg-white text-[#182b32] border-[#c8d8e4] hover:border-[#2b6777]'
                }`}
              >
                প্রচ্ছদ দেখুন
              </button>
              <button
                type="button"
                onClick={() => setActiveView('preview')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  activeView === 'preview'
                    ? 'bg-[#2b6777] text-white border-[#2b6777]'
                    : 'bg-white text-[#182b32] border-[#c8d8e4] hover:border-[#2b6777]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>একটু পড়ে দেখুন</span>
              </button>
            </div>
          </div>

          {/* Right: Purchase & Details Module */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#526870]">
              <Link
                to={category ? `/categories/${category.slug}` : '/books'}
                className="font-semibold text-[#52ab98] hover:underline"
              >
                {category?.name}
              </Link>
              <span>·</span>
              <span>{book.language}</span>
              <span>·</span>
              <span>{book.edition}</span>
            </div>

            <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#182b32] leading-snug">
              {book.title}
            </h1>
            {book.titleEn && (
              <p className="mt-1 text-sm text-[#526870] font-en">{book.titleEn}</p>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#526870]">
              <span>
                লেখক:{' '}
                <Link to={`/authors/${book.authorId}`} className="font-bold text-[#2b6777] hover:underline">
                  {author?.name}
                </Link>
              </span>
              <span>
                প্রকাশনী:{' '}
                <Link to={`/publishers/${book.publisherId}`} className="font-semibold text-[#182b32] hover:text-[#2b6777]">
                  {publisher?.name}
                </Link>
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <RatingStars rating={book.rating} reviewCount={allReviews.length} size="md" />
              <span className="text-xs text-[#526870] tabular-nums">
                বিক্রিত কপি (ডেমো): {book.salesCount}+
              </span>
            </div>

            {/* Price Box */}
            <div className="mt-5 p-4 rounded-xl bg-[#f2f2f2] border border-[#c8d8e4]/60 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-3 tabular-nums font-en">
                  <span className="text-3xl font-bold text-[#2b6777]">{formatBDT(book.price)}</span>
                  {book.previousPrice && (
                    <span className="text-base text-[#526870] line-through">
                      {formatBDT(book.previousPrice)}
                    </span>
                  )}
                </div>
                {book.discountPercent > 0 && book.previousPrice && (
                  <p className="mt-1 text-xs font-semibold text-[#52ab98] tabular-nums">
                    আপনি সাশ্রয় করছেন {formatBDT(book.previousPrice - book.price)} ({book.discountPercent}% ছাড়)
                  </p>
                )}
              </div>

              <div className="text-xs sm:text-sm font-semibold">
                {isOutOfStock ? (
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-[#c8d8e4] text-[#526870]">
                    স্টক শেষ
                  </span>
                ) : book.availability === 'pre-order' ? (
                  <span className="px-3 py-1.5 rounded-lg bg-[#c8d8e4] text-[#2b6777]">
                    প্রি-অর্ডার চলছে
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[#2b6777]">
                    <CheckCircle2 className="w-4 h-4 text-[#52ab98]" />
                    <span className="tabular-nums">স্টকে আছে (ডেমো স্টক: {book.stockCount}টি)</span>
                  </span>
                )}
              </div>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center border border-[#c8d8e4] rounded-xl bg-white h-12">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="পরিমাণ কমান"
                  className="px-3.5 h-full text-[#2b6777] hover:bg-[#f2f2f2] rounded-l-xl cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-base font-bold tabular-nums font-en">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="পরিমাণ বাড়ান"
                  className="px-3.5 h-full text-[#2b6777] hover:bg-[#f2f2f2] rounded-r-xl cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={isOutOfStock}
                onClick={() => addToCart(book.id, qty)}
                className={`flex-1 min-w-[160px] h-12 inline-flex items-center justify-center gap-2 px-5 rounded-xl text-sm sm:text-base font-bold transition-colors cursor-pointer ${
                  isOutOfStock
                    ? 'bg-[#f2f2f2] text-[#526870] cursor-not-allowed'
                    : 'bg-[#2b6777] hover:bg-[#1e4b57] text-white'
                }`}
              >
                <ShoppingBag className="w-5 h-5" />
                <span>{isOutOfStock ? 'স্টক শেষ' : 'কার্টে যোগ করুন'}</span>
              </button>

              <button
                type="button"
                disabled={isOutOfStock}
                onClick={handleBuyNow}
                className={`h-12 inline-flex items-center justify-center gap-2 px-5 rounded-xl text-sm sm:text-base font-bold transition-colors cursor-pointer ${
                  isOutOfStock
                    ? 'bg-[#f2f2f2] text-[#526870] cursor-not-allowed'
                    : 'bg-[#52ab98] hover:bg-[#2b6777] text-white'
                }`}
              >
                <Zap className="w-4 h-4" />
                <span>এখনই কিনুন</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(book.id)}
                aria-label="উইশলিস্ট"
                className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                  wishlisted
                    ? 'bg-[#2b6777] border-[#2b6777] text-white'
                    : 'border-[#c8d8e4] text-[#2b6777] hover:bg-[#c8d8e4]/35'
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Service Highlights */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#526870] pt-5 border-t border-[#f2f2f2]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#52ab98] shrink-0" />
                <span>ঢাকায় ৫০৳ এবং ঢাকার বাইরে ৯০৳ ডেলিভারি চার্জ (১,২০০৳+ এ ফ্রি)</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#52ab98] shrink-0" />
                <span>১০০% অরিজিনাল প্রিন্ট ও ৭ দিনের সহজ রিটার্ন সুবিধা</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Description + Specifications */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#c8d8e4]/80 p-6">
          <h2 className="text-lg font-bold text-[#182b32] pb-3 border-b border-[#f2f2f2]">বইটির সারসংক্ষেপ</h2>
          <p className="mt-4 text-sm sm:text-base text-[#182b32] leading-relaxed">
            {book.description}
          </p>
          <p className="mt-3 text-sm text-[#526870] leading-relaxed">
            প্রকাশক {publisher?.name} কর্তৃক প্রকাশিত এই বইটি পাঠকদের জন্য মানসম্মত কাগজ ও পরিচ্ছন্ন মুদ্রণে প্রস্তুত করা হয়েছে। ব্যক্তিগত পাঠাগার কিংবা প্রিয়জনকে উপহার দেওয়ার জন্য এটি একটি চমৎকার সংযোজন।
          </p>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#c8d8e4]/80 p-6">
          <h2 className="text-lg font-bold text-[#182b32] pb-3 border-b border-[#f2f2f2]">বইয়ের বিবরণ (Specifications)</h2>
          <dl className="mt-3 divide-y divide-[#f2f2f2] text-sm">
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#526870]">বইয়ের নাম</dt>
              <dd className="font-semibold text-[#182b32] text-right">{book.title}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#526870]">লেখক</dt>
              <dd className="font-semibold text-[#2b6777] text-right">{author?.name}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#526870]">প্রকাশনী</dt>
              <dd className="font-medium text-[#182b32] text-right">{publisher?.name}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#526870] font-en">ISBN</dt>
              <dd className="font-en font-medium text-[#182b32] tabular-nums">{book.isbn}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#526870]">সংস্করণ</dt>
              <dd className="font-medium text-[#182b32]">{book.edition}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#526870]">পৃষ্ঠা সংখ্যা</dt>
              <dd className="font-en font-medium text-[#182b32] tabular-nums">{book.pages}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#526870]">ভাষা</dt>
              <dd className="font-medium text-[#182b32]">{book.language}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Frequently Bought Together */}
      {bundleBooks.length > 0 && (
        <div className="mt-8 bg-white rounded-2xl border border-[#c8d8e4]/80 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#f2f2f2]">
            <div>
              <h2 className="text-lg font-bold text-[#182b32]">একসাথে যা বেশি কেনা হয় (Frequently Bought Together)</h2>
              <p className="text-xs text-[#526870]">এই ৩টি বই একসাথে কার্টে যোগ করুন</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-base font-bold text-[#2b6777] font-en tabular-nums">
                মোট: {formatBDT(bundleTotal)}
              </span>
              <button
                type="button"
                onClick={handleBundleAdd}
                className="px-4 py-2 rounded-xl bg-[#52ab98] hover:bg-[#2b6777] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                সবগুলো কার্টে নিন
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {bundleItems.map((bItem) => (
              <Link
                key={bItem.id}
                to={`/books/${bItem.id}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#f2f2f2]/70 hover:bg-[#c8d8e4]/35 transition-colors"
              >
                <div className="w-14 shrink-0">
                  <BookCover book={bItem} size="sm" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-[#182b32] line-clamp-2">{bItem.title}</h4>
                  <p className="mt-1 text-sm font-bold text-[#2b6777] font-en tabular-nums">
                    {formatBDT(bItem.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Rating Summary & Demo Customer Reviews */}
      <div className="mt-8 bg-white rounded-2xl border border-[#c8d8e4]/80 p-6">
        <h2 className="text-lg font-bold text-[#182b32] pb-3 border-b border-[#f2f2f2]">
          পাঠক রিভিউ ও রেটিং (নমুনা ডেমো)
        </h2>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-4">
            <div className="p-5 rounded-xl bg-[#f2f2f2] text-center">
              <p className="text-4xl font-bold text-[#2b6777] font-en tabular-nums">
                {book.rating.toFixed(1)}
              </p>
              <div className="mt-2 flex justify-center">
                <RatingStars rating={book.rating} size="md" />
              </div>
              <p className="mt-1 text-xs text-[#526870] tabular-nums">
                {allReviews.length}টি নমুনা রিভিউয়ের ভিত্তিতে
              </p>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-3 p-4 rounded-xl border border-[#c8d8e4]">
              <h3 className="text-sm font-bold text-[#182b32]">আপনার রিভিউ লিখুন (ডেমো)</h3>
              <input
                type="text"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="আপনার নাম"
                className="w-full h-10 px-3 rounded-lg border border-[#c8d8e4] text-sm focus:outline-none focus:border-[#2b6777]"
              />
              <select
                value={reviewRating}
                onChange={(e) => setReviewRating(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-lg border border-[#c8d8e4] text-sm bg-white focus:outline-none focus:border-[#2b6777]"
              >
                <option value={5}>৫ তারকা — চমৎকার</option>
                <option value={4}>৪ তারকা — ভালো</option>
                <option value={3}>৩ তারকা — মোটামুটি</option>
              </select>
              <textarea
                rows={3}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="বইটি সম্পর্কে আপনার মতামত..."
                className="w-full p-3 rounded-lg border border-[#c8d8e4] text-sm focus:outline-none focus:border-[#2b6777]"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#2b6777] hover:bg-[#1e4b57] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                রিভিউ জমা দিন
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {allReviews.map((rev) => (
              <div key={rev.id} className="p-4 rounded-xl border border-[#f2f2f2] bg-[#f2f2f2]/45">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#182b32]">{rev.userName}</span>
                  <span className="text-xs text-[#526870]">{rev.date}</span>
                </div>
                <div className="mt-1">
                  <RatingStars rating={rev.rating} />
                </div>
                <p className="mt-2 text-sm text-[#182b32] leading-relaxed">{rev.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Books */}
      {relatedBooks.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl sm:text-2xl font-bold text-[#182b32] mb-5">সম্পর্কিত আরও বই</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {relatedBooks.map((rel) => (
              <ProductCard key={rel.id} book={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
