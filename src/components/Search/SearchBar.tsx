import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Clock, ArrowUpRight, Trash2 } from 'lucide-react';
import { books } from '../../data/books';
import { authors } from '../../data/authors';
import { publishers } from '../../data/publishers';
import { categories } from '../../data/categories';
import { formatBDT } from '../../utils/formatters';
import { useStore } from '../../context/StoreContext';
import { BookCover } from '../Common/BookCover';

interface SearchBarProps {
  className?: string;
  onSubmitted?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ className = '', onSubmitted }) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { searchHistory, addSearchHistory, clearSearchHistory } = useStore();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return books
      .filter((book) => {
        const author = authors.find((a) => a.id === book.authorId);
        const pub = publishers.find((p) => p.id === book.publisherId);
        const cat = categories.find((c) => c.slug === book.categorySlug);
        return (
          book.title.toLowerCase().includes(q) ||
          (book.titleEn && book.titleEn.toLowerCase().includes(q)) ||
          book.isbn.toLowerCase().includes(q) ||
          (author && (author.name.toLowerCase().includes(q) || author.nameEn.toLowerCase().includes(q))) ||
          (pub && (pub.name.toLowerCase().includes(q) || pub.nameEn.toLowerCase().includes(q))) ||
          (cat && (cat.name.toLowerCase().includes(q) || cat.nameEn.toLowerCase().includes(q)))
        );
      })
      .slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      navigate('/books');
      setIsOpen(false);
      onSubmitted?.();
      return;
    }
    addSearchHistory(trimmed);
    setIsOpen(false);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    onSubmitted?.();
  };

  const handleSelectBook = (bookId: string) => {
    if (query.trim()) addSearchHistory(query.trim());
    setIsOpen(false);
    navigate(`/books/${bookId}`);
    onSubmitted?.();
  };

  const handleSelectHistory = (term: string) => {
    setQuery(term);
    addSearchHistory(term);
    setIsOpen(false);
    navigate(`/search?q=${encodeURIComponent(term)}`);
    onSubmitted?.();
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <form onSubmit={handleSubmit} className="relative flex items-center w-full">
        <div className="relative flex-1 flex items-center">
          <Search
            className="w-4 h-4 sm:w-5 sm:h-5 text-[#526870] absolute left-3.5 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            placeholder="বইয়ের নাম, লেখক, প্রকাশনী বা ISBN দিয়ে খুঁজুন..."
            aria-label="বই খুঁজুন"
            className="w-full h-10 sm:h-11 pl-10 sm:pl-11 pr-9 rounded-l-xl bg-[#f2f2f2] border border-r-0 border-[#c8d8e4] text-sm text-[#182b32] placeholder:text-[#526870] focus:outline-none focus:bg-white focus:border-[#2b6777] transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="সার্চ মুছুন"
              className="absolute right-2.5 p-1 text-[#526870] hover:text-[#2b6777] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <button
          type="submit"
          className="h-10 sm:h-11 px-4 sm:px-5 rounded-r-xl bg-[#2b6777] hover:bg-[#1e4b57] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5"
        >
          <span className="hidden sm:inline">খুঁজুন</span>
          <Search className="w-4 h-4 sm:hidden" />
        </button>
      </form>

      {/* Autocomplete Dropdown */}
      {isOpen && (query.trim().length > 0 || searchHistory.length > 0) && (
        <div className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white rounded-xl border border-[#c8d8e4] shadow-xl overflow-hidden max-h-[70vh] overflow-y-auto">
          {query.trim().length === 0 ? (
            <div className="p-3">
              <div className="flex items-center justify-between px-1 pb-2 border-b border-[#f2f2f2]">
                <span className="text-xs font-semibold text-[#526870]">সাম্প্রতিক অনুসন্ধান</span>
                <button
                  type="button"
                  onClick={clearSearchHistory}
                  className="inline-flex items-center gap-1 text-xs text-[#2b6777] hover:underline cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>সব মুছুন</span>
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {searchHistory.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handleSelectHistory(term)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f2f2f2] hover:bg-[#c8d8e4]/60 text-xs font-medium text-[#182b32] transition-colors cursor-pointer"
                  >
                    <Clock className="w-3 h-3 text-[#526870]" />
                    <span>{term}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : suggestions.length > 0 ? (
            <div>
              <div className="px-3.5 py-2 bg-[#f2f2f2]/70 border-b border-[#c8d8e4]/50 flex items-center justify-between text-xs text-[#526870]">
                <span>সাজেস্টেড বই ({suggestions.length})</span>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="font-semibold text-[#2b6777] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>সকল ফলাফল দেখুন</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <ul className="divide-y divide-[#f2f2f2]">
                {suggestions.map((book) => {
                  const author = authors.find((a) => a.id === book.authorId);
                  return (
                    <li key={book.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectBook(book.id)}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 hover:bg-[#c8d8e4]/25 text-left transition-colors cursor-pointer"
                      >
                        <div className="w-10 shrink-0">
                          <BookCover book={book} size="sm" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-[#182b32] truncate">{book.title}</p>
                          <p className="text-xs text-[#526870] truncate">
                            {author?.name} · <span className="font-en">ISBN: {book.isbn}</span>
                          </p>
                        </div>
                        <div className="text-right shrink-0 tabular-nums font-en">
                          <p className="text-sm font-bold text-[#2b6777]">{formatBDT(book.price)}</p>
                          {book.previousPrice && (
                            <p className="text-[11px] text-[#526870] line-through">
                              {formatBDT(book.previousPrice)}
                            </p>
                          )}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <div className="p-6 text-center text-sm text-[#526870]">
              “{query}” এর জন্য কোনো বই পাওয়া যায়নি। অন্য শব্দ দিয়ে চেষ্টা করুন।
            </div>
          )}
        </div>
      )}
    </div>
  );
};
