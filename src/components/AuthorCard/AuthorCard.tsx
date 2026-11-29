import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Author } from '../../types';
import { books } from '../../data/books';

interface AuthorCardProps {
  author: Author;
}

export const AuthorCard: React.FC<AuthorCardProps> = ({ author }) => {
  const [imgError, setImgError] = useState(false);
  const bookCount = books.filter((b) => b.authorId === author.id).length;
  const initials = author.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('');

  return (
    <Link
      to={`/authors/${author.id}`}
      className="group flex flex-col bg-white rounded-xl border border-[#c8d8e4]/80 p-4 hover:border-[#2b6777] hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 h-full"
    >
      <div className="flex items-center gap-3.5">
        <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 bg-[#c8d8e4] border-2 border-[#c8d8e4] group-hover:border-[#52ab98] transition-colors flex items-center justify-center">
          {author.portrait && !imgError ? (
            <img
              src={author.portrait}
              alt={author.name}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-lg font-bold text-[#2b6777]">{initials}</span>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="text-base font-bold text-[#182b32] group-hover:text-[#2b6777] transition-colors truncate">
            {author.name}
          </h3>
          <p className="text-xs text-[#526870] font-en truncate">{author.nameEn}</p>
          <p className="mt-1 text-xs font-medium text-[#52ab98] tabular-nums">{bookCount}টি বই</p>
        </div>
      </div>

      <p className="mt-3 text-xs sm:text-sm text-[#526870] line-clamp-2 leading-relaxed">
        {author.shortBio}
      </p>

      <div className="mt-auto pt-3 flex items-center justify-between text-xs font-semibold text-[#2b6777] border-t border-[#f2f2f2]">
        <span>বইগুলো দেখুন</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
};
