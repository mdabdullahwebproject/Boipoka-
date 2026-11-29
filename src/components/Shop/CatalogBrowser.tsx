import React, { useMemo, useState, useEffect } from 'react';
import { SlidersHorizontal, X, RotateCcw, ChevronLeft, ChevronRight, SearchX } from 'lucide-react';
import { Book, SortOption } from '../../types';
import { categories } from '../../data/categories';
import { authors } from '../../data/authors';
import { publishers } from '../../data/publishers';
import { ProductCard } from '../ProductCard/ProductCard';
import { Breadcrumb, BreadcrumbItem } from '../Common/Breadcrumb';

interface CatalogBrowserProps {
  title: string;
  subtitle?: string;
  sourceBooks: Book[];
  breadcrumbs: BreadcrumbItem[];
  hideCategoryFilter?: boolean;
  defaultSort?: SortOption;
  defaultDiscountOnly?: boolean;
  defaultAvailability?: 'all' | 'in-stock' | 'pre-order';
  topBanner?: React.ReactNode;
}

const ITEMS_PER_PAGE = 15;

export const CatalogBrowser: React.FC<CatalogBrowserProps> = ({
  title,
  subtitle,
  sourceBooks,
  breadcrumbs,
  hideCategoryFilter = false,
  defaultSort = 'popularity',
  defaultDiscountOnly = false,
  defaultAvailability = 'all',
  topBanner,
}) => {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedAuthors, setSelectedAuthors] = useState<string[]>([]);
  const [selectedPublishers, setSelectedPublishers] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(2500);
  const [minRating, setMinRating] = useState<number>(0);
  const [availability, setAvailability] = useState<'all' | 'in-stock' | 'pre-order'>(defaultAvailability);
  const [discountOnly, setDiscountOnly] = useState<boolean>(defaultDiscountOnly);
  const [sortBy, setSortBy] = useState<SortOption>(defaultSort);
  const [page, setPage] = useState<number>(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setPage(1);
  }, [
    sourceBooks,
    selectedCategories,
    selectedAuthors,
    selectedPublishers,
    maxPrice,
    minRating,
    availability,
    discountOnly,
    sortBy,
  ]);

  const toggleItem = (list: string[], setter: React.Dispatch<React.SetStateAction<string[]>>, id: string) => {
    setter(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedAuthors([]);
    setSelectedPublishers([]);
    setMaxPrice(2500);
    setMinRating(0);
    setAvailability('all');
    setDiscountOnly(false);
    setSortBy('popularity');
    setPage(1);
  };

  const filteredBooks = useMemo(() => {
    const result = sourceBooks.filter((book) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(book.categorySlug)) return false;
      if (selectedAuthors.length > 0 && !selectedAuthors.includes(book.authorId)) return false;
      if (selectedPublishers.length > 0 && !selectedPublishers.includes(book.publisherId)) return false;
      if (book.price > maxPrice) return false;
      if (book.rating < minRating) return false;
      if (availability === 'in-stock' && book.availability === 'out-of-stock') return false;
      if (availability === 'pre-order' && book.availability !== 'pre-order') return false;
      if (discountOnly && book.discountPercent <= 0) return false;
      return true;
    });

    const sorted = [...result];
    switch (sortBy) {
      case 'newest':
        sorted.sort((a, b) => b.publishedYear - a.publishedYear || b.reviewCount - a.reviewCount);
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'bestselling':
        sorted.sort((a, b) => b.salesCount - a.salesCount);
        break;
      case 'popularity':
      default:
        sorted.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }
    return sorted;
  }, [
    sourceBooks,
    selectedCategories,
    selectedAuthors,
    selectedPublishers,
    maxPrice,
    minRating,
    availability,
    discountOnly,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pagedBooks = filteredBooks.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  const activeFilterCount =
    selectedCategories.length +
    selectedAuthors.length +
    selectedPublishers.length +
    (maxPrice < 2500 ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (availability !== 'all' ? 1 : 0) +
    (discountOnly ? 1 : 0);

  const FilterControls = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#f2f2f2]">
        <h2 className="text-base font-bold text-[#182b32]">ফিল্টারসমূহ</h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2b6777] hover:text-[#52ab98] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>রিসেট</span>
          </button>
        )}
      </div>

      {/* Availability & Discount */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-bold text-[#2b6777]">স্টক ও ছাড়</h3>
        <label className="flex items-center gap-2 text-sm text-[#182b32] cursor-pointer">
          <input
            type="checkbox"
            checked={discountOnly}
            onChange={(e) => setDiscountOnly(e.target.checked)}
            className="rounded border-[#c8d8e4] accent-[#2b6777]"
          />
          <span>শুধুমাত্র ছাড়ের বই</span>
        </label>
        <div className="space-y-1.5 pt-1">
          {[
            { value: 'all', label: 'সকল অবস্থা' },
            { value: 'in-stock', label: 'স্টকে আছে' },
            { value: 'pre-order', label: 'প্রি-অর্ডার' },
          ].map((opt) => (
            <label key={opt.value} className="flex items-center gap-2 text-sm text-[#182b32] cursor-pointer">
              <input
                type="radio"
                name="availability-filter"
                checked={availability === opt.value}
                onChange={() => setAvailability(opt.value as 'all' | 'in-stock' | 'pre-order')}
                className="accent-[#2b6777]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-2.5 pt-4 border-t border-[#f2f2f2]">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#2b6777]">সর্বোচ্চ মূল্য</h3>
          <span className="text-xs font-bold text-[#182b32] font-en tabular-nums">৳{maxPrice}</span>
        </div>
        <input
          type="range"
          min={150}
          max={2500}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#2b6777] cursor-pointer"
          aria-label="সর্বোচ্চ মূল্য"
        />
        <div className="flex justify-between text-[11px] text-[#526870] font-en tabular-nums">
          <span>৳150</span>
          <span>৳2,500</span>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="space-y-2 pt-4 border-t border-[#f2f2f2]">
        <h3 className="text-sm font-bold text-[#2b6777]">সর্বনিম্ন রেটিং</h3>
        <div className="space-y-1.5">
          {[0, 4.5, 4.8].map((ratingVal) => (
            <label key={ratingVal} className="flex items-center gap-2 text-sm text-[#182b32] cursor-pointer">
              <input
                type="radio"
                name="rating-filter"
                checked={minRating === ratingVal}
                onChange={() => setMinRating(ratingVal)}
                className="accent-[#2b6777]"
              />
              <span className="tabular-nums">
                {ratingVal === 0 ? 'সকল রেটিং' : `${ratingVal}+ তারকা`}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Categories */}
      {!hideCategoryFilter && (
        <div className="space-y-2 pt-4 border-t border-[#f2f2f2]">
          <h3 className="text-sm font-bold text-[#2b6777]">ক্যাটাগরি</h3>
          <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1">
            {categories.map((cat) => (
              <label key={cat.slug} className="flex items-center gap-2 text-xs sm:text-sm text-[#182b32] cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.slug)}
                  onChange={() => toggleItem(selectedCategories, setSelectedCategories, cat.slug)}
                  className="accent-[#2b6777]"
                />
                <span className="truncate">{cat.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Authors */}
      <div className="space-y-2 pt-4 border-t border-[#f2f2f2]">
        <h3 className="text-sm font-bold text-[#2b6777]">লেখক</h3>
        <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
          {authors.map((author) => (
            <label key={author.id} className="flex items-center gap-2 text-xs sm:text-sm text-[#182b32] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedAuthors.includes(author.id)}
                onChange={() => toggleItem(selectedAuthors, setSelectedAuthors, author.id)}
                className="accent-[#2b6777]"
              />
              <span className="truncate">{author.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Publishers */}
      <div className="space-y-2 pt-4 border-t border-[#f2f2f2]">
        <h3 className="text-sm font-bold text-[#2b6777]">প্রকাশনী</h3>
        <div className="max-h-44 overflow-y-auto space-y-1.5 pr-1">
          {publishers.map((pub) => (
            <label key={pub.id} className="flex items-center gap-2 text-xs sm:text-sm text-[#182b32] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedPublishers.includes(pub.id)}
                onChange={() => toggleItem(selectedPublishers, setSelectedPublishers, pub.id)}
                className="accent-[#2b6777]"
              />
              <span className="truncate">{pub.name}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumb items={breadcrumbs} />

      {topBanner}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 mb-6 border-b border-[#c8d8e4]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#182b32]">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-[#526870]">{subtitle}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#c8d8e4] text-sm font-semibold text-[#2b6777] cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>ফিল্টার {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}</span>
          </button>

          <span className="text-xs sm:text-sm text-[#526870] tabular-nums">
            মোট <strong className="text-[#182b32]">{filteredBooks.length}</strong>টি বই
          </span>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="সাজানোর ধরন"
            className="h-10 px-3 rounded-xl bg-white border border-[#c8d8e4] text-sm font-medium text-[#182b32] focus:outline-none focus:border-[#2b6777] cursor-pointer"
          >
            <option value="popularity">জনপ্রিয়তা অনুযায়ী</option>
            <option value="bestselling">সর্বাধিক বিক্রিত</option>
            <option value="newest">সর্বশেষ প্রকাশিত</option>
            <option value="price-asc">কম দাম থেকে বেশি</option>
            <option value="price-desc">বেশি দাম থেকে কম</option>
            <option value="rating-desc">সর্বোচ্চ রেটিং</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="bg-white rounded-2xl border border-[#c8d8e4]/80 p-5 sticky top-28">
            <FilterControls />
          </div>
        </aside>

        {/* Main Grid */}
        <div className="lg:col-span-9">
          {pagedBooks.length > 0 ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5 sm:gap-4">
                {pagedBooks.map((book) => (
                  <ProductCard key={book.id} book={book} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white border border-[#c8d8e4] text-sm font-medium text-[#2b6777] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>পূর্ববর্তী</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setPage(num)}
                      className={`w-9 h-9 rounded-lg text-sm font-bold font-en tabular-nums transition-colors cursor-pointer ${
                        safePage === num
                          ? 'bg-[#2b6777] text-white'
                          : 'bg-white border border-[#c8d8e4] text-[#182b32] hover:bg-[#c8d8e4]/40'
                      }`}
                    >
                      {num}
                    </button>
                  ))}

                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white border border-[#c8d8e4] text-sm font-medium text-[#2b6777] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <span>পরবর্তী</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white rounded-2xl border border-[#c8d8e4] p-10 text-center">
              <SearchX className="w-12 h-12 text-[#52ab98] mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#182b32]">কোনো বই পাওয়া যায়নি</h3>
              <p className="mt-1 text-sm text-[#526870]">
                নির্বাচিত ফিল্টারের সাথে কোনো বই মেলেনি। অনুগ্রহ করে ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 px-5 py-2.5 rounded-xl bg-[#2b6777] text-white text-sm font-semibold hover:bg-[#1e4b57] transition-colors cursor-pointer"
              >
                সব ফিল্টার রিসেট করুন
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#182b32]/60"
            onClick={() => setMobileFilterOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[85%] max-w-xs bg-white h-full overflow-y-auto p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-bold text-[#2b6777]">বই ফিল্টার</span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[#f2f2f2] cursor-pointer"
                aria-label="বন্ধ করুন"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterControls />
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full py-3 rounded-xl bg-[#2b6777] text-white font-semibold text-sm cursor-pointer"
            >
              ফলাফল দেখুন ({filteredBooks.length})
            </button>
          </aside>
        </div>
      )}
    </div>
  );
};
