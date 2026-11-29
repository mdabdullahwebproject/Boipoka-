import React from 'react';
import { useStore } from '../../context/StoreContext';
import { books } from '../../data/books';
import { BookSlider } from './BookSlider';

export const RecentlyViewedSection: React.FC = () => {
  const { recentlyViewedIds } = useStore();
  const recentBooks = recentlyViewedIds
    .map((id) => books.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  if (recentBooks.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
      <BookSlider
        title="সম্প্রতি দেখা বই"
        subtitle="আপনার ব্রাউজিং ইতিহাস অনুযায়ী সাম্প্রতিক বইসমূহ"
        viewAllTo="/books"
        books={recentBooks}
        mode="slider"
      />
    </section>
  );
};
