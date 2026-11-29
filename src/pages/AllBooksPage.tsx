import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { books } from '../data/books';
import { SortOption } from '../types';
import { CatalogBrowser } from '../components/Shop/CatalogBrowser';

export const AllBooksPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const sortParam = (searchParams.get('sort') as SortOption) || 'popularity';
  const discountParam = searchParams.get('discount') === 'true';
  const availParam = (searchParams.get('availability') as 'all' | 'in-stock' | 'pre-order') || 'all';

  return (
    <CatalogBrowser
      title="সকল বই"
      subtitle="Boipoka-র সম্পূর্ণ বই সংগ্রহ—বিষয়, লেখক, প্রকাশনী ও মূল্য অনুযায়ী ফিল্টার করে খুঁজুন"
      sourceBooks={books}
      breadcrumbs={[{ label: 'সকল বই' }]}
      defaultSort={sortParam}
      defaultDiscountOnly={discountParam}
      defaultAvailability={availParam}
    />
  );
};
