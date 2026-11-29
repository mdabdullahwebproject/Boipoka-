import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { books } from '../data/books';
import { CatalogBrowser } from '../components/Shop/CatalogBrowser';

export const CategoryDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#182b32]">ক্যাটাগরি পাওয়া যায়নি</h1>
        <p className="mt-2 text-sm text-[#526870]">অনুগ্রহ করে সকল ক্যাটাগরি থেকে আপনার পছন্দের বিষয় বেছে নিন।</p>
        <Link
          to="/categories"
          className="mt-5 inline-block px-5 py-2.5 rounded-xl bg-[#2b6777] text-white text-sm font-semibold"
        >
          সকল ক্যাটাগরি দেখুন
        </Link>
      </div>
    );
  }

  const categoryBooks = books.filter((b) => b.categorySlug === category.slug);

  const banner = (
    <div className="mb-6 rounded-2xl overflow-hidden bg-[#2b6777] text-white relative min-h-[160px] flex items-center p-6 sm:p-8 border border-[#c8d8e4]">
      <img
        src={category.image}
        alt={category.name}
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div className="relative z-10 max-w-2xl">
        <p className="text-xs font-semibold text-[#c8d8e4] font-en">{category.nameEn}</p>
        <h2 className="mt-1 text-2xl sm:text-3xl font-bold">{category.name}</h2>
        <p className="mt-2 text-sm text-[#c8d8e4]">{category.description}</p>
      </div>
    </div>
  );

  return (
    <CatalogBrowser
      title={`${category.name} সংগ্রহ`}
      sourceBooks={categoryBooks}
      breadcrumbs={[{ label: 'সকল ক্যাটাগরি', to: '/categories' }, { label: category.name }]}
      hideCategoryFilter
      topBanner={banner}
    />
  );
};
