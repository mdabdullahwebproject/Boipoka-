import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ArrowRight, Clock } from 'lucide-react';
import { books } from '../../data/books';
import { useCountdown } from '../../hooks/useCountdown';
import { ProductCard } from '../ProductCard/ProductCard';

export const FlashSaleSection: React.FC = () => {
  const { days, hours, minutes, seconds } = useCountdown();
  const flashBooks = books.filter((b) => b.collections.includes('flashSale')).slice(0, 5);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
      <div className="rounded-2xl bg-white border border-[#c8d8e4] overflow-hidden shadow-xs">
        {/* Promotional Header */}
        <div className="bg-[#2b6777] text-white px-5 sm:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#52ab98] flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">ফ্ল্যাশ সেল — সীমিত সময়ের অফার</h2>
              <p className="text-xs sm:text-sm text-[#c8d8e4]">
                নির্বাচিত বেস্টসেলার ও একাডেমিক বইয়ে বিশেষ ছাড় (সীমিত স্টক)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Countdown Timer */}
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#52ab98] hidden sm:block" />
              <div className="flex items-center gap-1.5 font-en tabular-nums text-center">
                <div className="px-2.5 py-1.5 rounded-lg bg-white/10 min-w-[44px]">
                  <span className="block text-sm sm:text-base font-bold leading-none">{pad(days)}</span>
                  <span className="text-[10px] text-[#c8d8e4]">দিন</span>
                </div>
                <span className="font-bold">:</span>
                <div className="px-2.5 py-1.5 rounded-lg bg-white/10 min-w-[44px]">
                  <span className="block text-sm sm:text-base font-bold leading-none">{pad(hours)}</span>
                  <span className="text-[10px] text-[#c8d8e4]">ঘণ্টা</span>
                </div>
                <span className="font-bold">:</span>
                <div className="px-2.5 py-1.5 rounded-lg bg-white/10 min-w-[44px]">
                  <span className="block text-sm sm:text-base font-bold leading-none">{pad(minutes)}</span>
                  <span className="text-[10px] text-[#c8d8e4]">মিনিট</span>
                </div>
                <span className="font-bold">:</span>
                <div className="px-2.5 py-1.5 rounded-lg bg-[#52ab98] min-w-[44px]">
                  <span className="block text-sm sm:text-base font-bold leading-none">{pad(seconds)}</span>
                  <span className="text-[10px] text-white">সেকেন্ড</span>
                </div>
              </div>
            </div>

            <Link
              to="/flash-sale"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#2b6777] hover:bg-[#c8d8e4] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
            >
              <span>সব অফার দেখুন</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 5-Column Product Grid */}
        <div className="p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4 bg-[#f2f2f2]/40">
          {flashBooks.map((book) => (
            <ProductCard key={book.id} book={book} compact />
          ))}
        </div>
      </div>
    </section>
  );
};
