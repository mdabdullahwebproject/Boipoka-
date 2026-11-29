import React from 'react';
import { categories } from '../data/categories';
import { books } from '../data/books';
import { CategoryCard } from '../components/CategoryCard/CategoryCard';
import { Breadcrumb } from '../components/Common/Breadcrumb';

export const CategoriesPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumb items={[{ label: 'সকল ক্যাটাগরি' }]} />

      <div className="mb-8 pb-5 border-b border-[#c8d8e4]">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#182b32]">সকল বইয়ের ক্যাটাগরি</h1>
        <p className="mt-1.5 text-sm text-[#526870]">
          মোট <strong className="text-[#2b6777]">{categories.length}টি</strong> ক্যাটাগরিতে{' '}
          <strong className="text-[#2b6777]">{books.length}টি</strong> নির্বাচিত বই
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
        {categories.map((cat) => (
          <CategoryCard key={cat.slug} category={cat} />
        ))}
      </div>
    </div>
  );
};
