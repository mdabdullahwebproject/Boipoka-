import React, { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { books } from '../data/books';
import { authors } from '../data/authors';
import { publishers } from '../data/publishers';
import { categories } from '../data/categories';
import { CatalogBrowser } from '../components/Shop/CatalogBrowser';

export const SearchResultsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('q') || '').trim();

  const matchedBooks = useMemo(() => {
    if (!query) return books;
    const q = query.toLowerCase();
    return books.filter((book) => {
      const author = authors.find((a) => a.id === book.authorId);
      const pub = publishers.find((p) => p.id === book.publisherId);
      const cat = categories.find((c) => c.slug === book.categorySlug);
      return (
        book.title.toLowerCase().includes(q) ||
        (book.titleEn && book.titleEn.toLowerCase().includes(q)) ||
        book.isbn.toLowerCase().includes(q) ||
        book.description.toLowerCase().includes(q) ||
        (author && (author.name.toLowerCase().includes(q) || author.nameEn.toLowerCase().includes(q))) ||
        (pub && (pub.name.toLowerCase().includes(q) || pub.nameEn.toLowerCase().includes(q))) ||
        (cat && (cat.name.toLowerCase().includes(q) || cat.nameEn.toLowerCase().includes(q)))
      );
    });
  }, [query]);

  return (
    <CatalogBrowser
      title={query ? `অনুসন্ধান ফলাফল: “${query}”` : 'বই অনুসন্ধান'}
      subtitle={
        matchedBooks.length > 0
          ? `“${query}” অনুসন্ধানে মোট ${matchedBooks.length}টি বই পাওয়া গেছে`
          : `“${query}” এর জন্য কোনো ফলাফল পাওয়া যায়নি`
      }
      sourceBooks={matchedBooks}
      breadcrumbs={[{ label: 'অনুসন্ধান' }]}
      topBanner={
        matchedBooks.length === 0 ? (
          <div className="mb-6 p-4 rounded-xl bg-[#c8d8e4]/40 border border-[#c8d8e4] flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-[#182b32]">
              আপনি চাইলে আমাদের সকল বই অথবা জনপ্রিয় ক্যাটাগরিগুলো ঘুরে দেখতে পারেন।
            </span>
            <Link
              to="/books"
              className="px-4 py-2 rounded-lg bg-[#2b6777] text-white text-xs font-semibold"
            >
              সকল বই দেখুন
            </Link>
          </div>
        ) : undefined
      }
    />
  );
};
