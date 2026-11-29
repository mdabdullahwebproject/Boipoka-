import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, ArrowRight } from 'lucide-react';
import { Publisher } from '../../types';
import { books } from '../../data/books';

interface PublisherCardProps {
  publisher: Publisher;
}

export const PublisherCard: React.FC<PublisherCardProps> = ({ publisher }) => {
  const bookCount = books.filter((b) => b.publisherId === publisher.id).length;

  return (
    <Link
      to={`/publishers/${publisher.id}`}
      className="group flex flex-col bg-white rounded-xl border border-[#c8d8e4]/80 p-4 hover:border-[#2b6777] hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 h-full"
    >
      <div className="flex items-center gap-3.5">
        <div className="w-14 h-14 rounded-xl bg-[#2b6777] text-white flex items-center justify-center font-bold text-sm tracking-tight shrink-0 group-hover:bg-[#52ab98] transition-colors">
          {publisher.logoText}
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-[#182b32] group-hover:text-[#2b6777] transition-colors truncate">
            {publisher.name}
          </h3>
          <p className="text-xs text-[#526870] flex items-center gap-1 truncate">
            <Building2 className="w-3.5 h-3.5 shrink-0 text-[#52ab98]" />
            <span>{publisher.location}</span>
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#2b6777] tabular-nums">
            প্রকাশিত বই: {bookCount}টি
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs sm:text-sm text-[#526870] line-clamp-2 leading-relaxed">
        {publisher.description}
      </p>

      <div className="mt-auto pt-3 flex items-center justify-between text-xs font-semibold text-[#2b6777] border-t border-[#f2f2f2]">
        <span>প্রকাশনীর বই দেখুন</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
};
