import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Building2, Calendar, BookOpen } from 'lucide-react';
import { publishers } from '../data/publishers';
import { books } from '../data/books';
import { PublisherCard } from '../components/PublisherCard/PublisherCard';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { CatalogBrowser } from '../components/Shop/CatalogBrowser';

export const PublisherListingPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const filtered = publishers.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.nameEn.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumb items={[{ label: 'প্রকাশনী' }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-6 border-b border-[#c8d8e4]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#182b32]">প্রকাশনী তালিকা</h1>
          <p className="mt-1 text-sm text-[#526870]">
            বাংলাদেশ ও বিশ্বের শীর্ষস্থানীয় প্রকাশনা প্রতিষ্ঠানসমূহ
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="প্রকাশনীর নাম খুঁজুন..."
          className="h-10 px-4 rounded-xl bg-white border border-[#c8d8e4] text-sm w-full sm:w-64 focus:outline-none focus:border-[#2b6777]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((publisher) => (
          <PublisherCard key={publisher.id} publisher={publisher} />
        ))}
      </div>
    </div>
  );
};

export const PublisherDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const publisher = publishers.find((p) => p.id === id || p.slug === id);

  if (!publisher) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#182b32]">প্রকাশনী পাওয়া যায়নি</h1>
        <Link to="/publishers" className="mt-4 inline-block px-5 py-2.5 rounded-xl bg-[#2b6777] text-white text-sm font-semibold">
          সকল প্রকাশনী দেখুন
        </Link>
      </div>
    );
  }

  const pubBooks = books.filter((b) => b.publisherId === publisher.id);

  const banner = (
    <div className="mb-8 rounded-2xl bg-[#2b6777] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
      <div className="w-20 h-20 rounded-2xl bg-white text-[#2b6777] flex items-center justify-center font-bold text-xl shrink-0">
        {publisher.logoText}
      </div>
      <div className="flex-1">
        <p className="text-xs font-semibold text-[#c8d8e4] font-en">{publisher.nameEn}</p>
        <h2 className="text-2xl sm:text-3xl font-bold">{publisher.name}</h2>
        <p className="mt-2 text-sm text-[#c8d8e4] max-w-3xl leading-relaxed">{publisher.description}</p>
        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#c8d8e4]">
          <span className="inline-flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5 text-[#52ab98]" />
            <span>{publisher.location}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#52ab98]" />
            <span>প্রতিষ্ঠিত: {publisher.established}</span>
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <BookOpen className="w-3.5 h-3.5 text-[#52ab98]" />
            <span>তালিকাভুক্ত বই: {pubBooks.length}টি</span>
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <CatalogBrowser
      title={`${publisher.name}-এর প্রকাশিত বই`}
      sourceBooks={pubBooks}
      breadcrumbs={[{ label: 'প্রকাশনী', to: '/publishers' }, { label: publisher.name }]}
      topBanner={banner}
    />
  );
};
