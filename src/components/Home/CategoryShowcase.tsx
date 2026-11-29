import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { categories } from '../../data/categories';
import { CategoryCard } from '../CategoryCard/CategoryCard';

export const CategoryShowcase: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleCategories = showAll ? categories : categories.slice(0, 10);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#182b32]">বিষয়ভিত্তিক বইয়ের ক্যাটাগরি</h2>
          <p className="mt-1 text-sm text-[#526870]">
            ইসলামিক, সাহিত্য, একাডেমিক ও প্রযুক্তিসহ ২০টি সমৃদ্ধ বিভাগে বই খুঁজুন
          </p>
        </div>

        <Link
          to="/categories"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2b6777] hover:text-[#52ab98] transition-colors whitespace-nowrap"
        >
          <span>সব ক্যাটাগরি দেখুন (২০টি)</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {visibleCategories.map((cat) => (
          <CategoryCard key={cat.slug} category={cat} compact />
        ))}
      </div>

      <div className="mt-5 flex justify-center">
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#c8d8e4] hover:border-[#2b6777] text-sm font-semibold text-[#2b6777] transition-colors cursor-pointer"
        >
          <span>{showAll ? 'সংক্ষিপ্ত করুন' : 'আরও ১০টি ক্যাটাগরি দেখুন (মোট ২০টি)'}</span>
          {showAll ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>
    </section>
  );
};
