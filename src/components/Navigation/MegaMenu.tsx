import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { categories } from '../../data/categories';
import { authors } from '../../data/authors';
import { books } from '../../data/books';

interface MegaMenuProps {
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ onClose }) => {
  const featuredCategories = categories.slice(0, 12);
  const topAuthors = authors.slice(0, 6);

  return (
    <div className="absolute left-0 right-0 top-full z-40 bg-white border-t border-b border-[#c8d8e4] shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-12 gap-6">
        {/* Categories Grid */}
        <div className="col-span-8 border-r border-[#f2f2f2] pr-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-[#2b6777]">বিষয়ভিত্তিক বইয়ের ধরন</h3>
            <Link
              to="/categories"
              onClick={onClose}
              className="text-xs font-semibold text-[#52ab98] hover:text-[#2b6777] inline-flex items-center gap-1"
            >
              <span>সকল ক্যাটাগরি (২০টি)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-x-4 gap-y-2">
            {featuredCategories.map((cat) => {
              const count = books.filter((b) => b.categorySlug === cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  to={`/categories/${cat.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between px-2.5 py-1.5 rounded-lg hover:bg-[#c8d8e4]/30 text-sm text-[#182b32] hover:text-[#2b6777] transition-colors"
                >
                  <span className="truncate">{cat.name}</span>
                  <span className="text-xs text-[#526870] tabular-nums ml-2">{count}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Popular Authors & Quick Collections */}
        <div className="col-span-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-[#2b6777]">জনপ্রিয় লেখকবৃন্দ</h3>
              <Link
                to="/authors"
                onClick={onClose}
                className="text-xs font-semibold text-[#52ab98] hover:text-[#2b6777]"
              >
                সব লেখক
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {topAuthors.map((author) => (
                <Link
                  key={author.id}
                  to={`/authors/${author.id}`}
                  onClick={onClose}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#182b32] hover:bg-[#c8d8e4]/30 hover:text-[#2b6777] truncate transition-colors"
                >
                  {author.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-4 p-3.5 rounded-xl bg-[#f2f2f2] flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#2b6777]">ফ্ল্যাশ সেল অফার!</p>
              <p className="text-[11px] text-[#526870]">নির্বাচিত বইয়ে ২৫% পর্যন্ত ছাড়</p>
            </div>
            <Link
              to="/flash-sale"
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg bg-[#52ab98] text-white text-xs font-semibold hover:bg-[#2b6777] transition-colors whitespace-nowrap"
            >
              অফার দেখুন
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
