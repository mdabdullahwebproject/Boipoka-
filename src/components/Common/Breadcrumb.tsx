import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumb: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs sm:text-sm text-[#526870] mb-4">
      <Link to="/" className="hover:text-[#2b6777] transition-colors">
        হোম
      </Link>
      {items.map((item, index) => (
        <React.Fragment key={`${item.label}-${index}`}>
          <ChevronRight className="w-3.5 h-3.5 text-[#526870]/60 shrink-0" />
          {item.to ? (
            <Link to={item.to} className="hover:text-[#2b6777] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-[#182b32] font-medium truncate max-w-[220px] sm:max-w-xs">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
