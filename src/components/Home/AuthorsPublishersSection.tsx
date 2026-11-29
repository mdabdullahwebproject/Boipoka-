import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { authors } from '../../data/authors';
import { publishers } from '../../data/publishers';
import { AuthorCard } from '../AuthorCard/AuthorCard';
import { PublisherCard } from '../PublisherCard/PublisherCard';

export const AuthorsPublishersSection: React.FC = () => {
  const featuredAuthors = authors.slice(0, 4);
  const featuredPublishers = publishers.slice(0, 4);

  return (
    <>
      {/* Featured Authors */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#182b32]">জনপ্রিয় লেখকবৃন্দ</h2>
            <p className="mt-1 text-sm text-[#526870]">
              বাংলাদেশ ও বিশ্বের খ্যাতিমান লেখকদের কালজয়ী ও সমকালীন বইসমূহ
            </p>
          </div>
          <Link
            to="/authors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2b6777] hover:text-[#52ab98] transition-colors whitespace-nowrap"
          >
            <span>সকল লেখক দেখুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredAuthors.map((author) => (
            <AuthorCard key={author.id} author={author} />
          ))}
        </div>
      </section>

      {/* Featured Publishers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#182b32]">স্বনামধন্য প্রকাশনীসমূহ</h2>
            <p className="mt-1 text-sm text-[#526870]">
              দেশের শীর্ষস্থানীয় ও আন্তর্জাতিক প্রকাশনা প্রতিষ্ঠানের আসল কপি
            </p>
          </div>
          <Link
            to="/publishers"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2b6777] hover:text-[#52ab98] transition-colors whitespace-nowrap"
          >
            <span>সকল প্রকাশনী দেখুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredPublishers.map((publisher) => (
            <PublisherCard key={publisher.id} publisher={publisher} />
          ))}
        </div>
      </section>
    </>
  );
};
