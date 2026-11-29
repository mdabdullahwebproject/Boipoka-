import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Category } from '../../types';
import { books } from '../../data/books';

interface CategoryCardProps {
  category: Category;
  compact?: boolean;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, compact = false }) => {
  const [imgError, setImgError] = useState(false);
  const count = books.filter((b) => b.categorySlug === category.slug).length;

  return (
    <Link
      to={`/categories/${category.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-xl bg-white border border-[#c8d8e4]/80 hover:border-[#2b6777] hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
    >
      <div className={`relative w-full overflow-hidden bg-[#c8d8e4]/40 ${compact ? 'h-24 sm:h-28' : 'h-32 sm:h-36'}`}>
        {!imgError && category.image ? (
          <img
            src={category.image}
            alt={category.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center bg-[#c8d8e4] text-[#2b6777]">
            <BookOpen className="w-8 h-8" />
          </div>
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#182b32]/65 via-[#182b32]/15 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute bottom-2 right-2.5 px-2 py-0.5 rounded bg-white/95 text-[#2b6777] text-[11px] font-semibold tabular-nums">
          {count}টি বই
        </span>
      </div>

      <div className="p-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-[#182b32] group-hover:text-[#2b6777] transition-colors truncate">
            {category.name}
          </h3>
          {!compact && (
            <p className="mt-0.5 text-xs text-[#526870] line-clamp-1">{category.nameEn}</p>
          )}
        </div>
        <ArrowRight className="w-4 h-4 text-[#2b6777] shrink-0 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
};
