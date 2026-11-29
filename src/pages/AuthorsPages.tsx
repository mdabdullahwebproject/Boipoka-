import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Award, MapPin, BookOpen } from 'lucide-react';
import { authors } from '../data/authors';
import { books } from '../data/books';
import { AuthorCard } from '../components/AuthorCard/AuthorCard';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { CatalogBrowser } from '../components/Shop/CatalogBrowser';

export const AuthorListingPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const filteredAuthors = authors.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.nameEn.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumb items={[{ label: 'লেখকবৃন্দ' }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-6 border-b border-[#c8d8e4]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#182b32]">সকল লেখকবৃন্দ</h1>
          <p className="mt-1 text-sm text-[#526870]">
            বাংলাদেশের প্রখ্যাত কথাসাহিত্যিক, গবেষক ও আন্তর্জাতিক বেস্টসেলার লেখকগণ
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="লেখকের নাম খুঁজুন..."
          className="h-10 px-4 rounded-xl bg-white border border-[#c8d8e4] text-sm w-full sm:w-64 focus:outline-none focus:border-[#2b6777]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredAuthors.map((author) => (
          <AuthorCard key={author.id} author={author} />
        ))}
      </div>
    </div>
  );
};

export const AuthorDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [imgError, setImgError] = useState(false);
  const author = authors.find((a) => a.id === id || a.slug === id);

  if (!author) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#182b32]">লেখক পাওয়া যায়নি</h1>
        <Link to="/authors" className="mt-4 inline-block px-5 py-2.5 rounded-xl bg-[#2b6777] text-white text-sm font-semibold">
          সকল লেখক দেখুন
        </Link>
      </div>
    );
  }

  const authorBooks = books.filter((b) => b.authorId === author.id);
  const initials = author.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('');

  const banner = (
    <div className="mb-8 rounded-2xl bg-white border border-[#c8d8e4] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
      <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-[#c8d8e4] border-2 border-[#2b6777] flex items-center justify-center shrink-0">
        {author.portrait && !imgError ? (
          <img
            src={author.portrait}
            alt={author.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-2xl font-bold text-[#2b6777]">{initials}</span>
        )}
      </div>

      <div className="flex-1">
        <p className="text-xs font-semibold text-[#52ab98] font-en">{author.nameEn}</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#182b32]">{author.name}</h2>
        <p className="mt-2 text-sm text-[#526870] leading-relaxed max-w-3xl">{author.fullBio}</p>
        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#2b6777] font-medium">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#52ab98]" />
            <span>{author.country}</span>
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <BookOpen className="w-3.5 h-3.5 text-[#52ab98]" />
            <span>মোট বই: {authorBooks.length}টি</span>
          </span>
          {author.notableAward && (
            <span className="inline-flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-[#52ab98]" />
              <span>{author.notableAward}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <CatalogBrowser
      title={`${author.name}-এর বইসমূহ`}
      sourceBooks={authorBooks}
      breadcrumbs={[{ label: 'লেখকবৃন্দ', to: '/authors' }, { label: author.name }]}
      topBanner={banner}
    />
  );
};
