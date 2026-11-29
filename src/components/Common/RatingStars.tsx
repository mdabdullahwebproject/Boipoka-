import React from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  reviewCount?: number;
  size?: 'sm' | 'md';
}

export const RatingStars: React.FC<RatingStarsProps> = ({ rating, reviewCount, size = 'sm' }) => {
  const iconClass = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5" aria-label={`রেটিং ${rating} / ৫`}>
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = rating >= star - 0.25;
          return (
            <Star
              key={star}
              className={`${iconClass} ${
                filled ? 'fill-[#52ab98] text-[#52ab98]' : 'fill-transparent text-[#c8d8e4]'
              }`}
            />
          );
        })}
      </div>
      <span className="text-xs text-[#526870] tabular-nums font-en">
        {rating.toFixed(1)}
        {typeof reviewCount === 'number' ? ` (${reviewCount})` : ''}
      </span>
    </div>
  );
};
