import React from 'react';
import { Zap, Sparkles, TrendingUp } from 'lucide-react';
import { books } from '../data/books';
import { useCountdown } from '../hooks/useCountdown';
import { CatalogBrowser } from '../components/Shop/CatalogBrowser';

export const FlashSalePage: React.FC = () => {
  const { days, hours, minutes, seconds } = useCountdown();
  const flashBooks = books.filter((b) => b.collections.includes('flashSale') || b.discountPercent >= 20);
  const pad = (n: number) => String(n).padStart(2, '0');

  const banner = (
    <div className="mb-6 rounded-2xl bg-[#2b6777] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-xl bg-[#52ab98] flex items-center justify-center shrink-0">
          <Zap className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">ফ্ল্যাশ সেল ও বিশেষ অফার</h2>
          <p className="text-sm text-[#c8d8e4]">সীমিত সময়ের জন্য ২০% থেকে ২৫% পর্যন্ত ছাড়</p>
        </div>
      </div>

      <div className="flex items-center gap-2 font-en tabular-nums">
        <div className="px-3 py-1.5 rounded-lg bg-white/15 text-center">
          <span className="block text-base font-bold">{pad(days)}</span>
          <span className="text-[10px] text-[#c8d8e4]">দিন</span>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-white/15 text-center">
          <span className="block text-base font-bold">{pad(hours)}</span>
          <span className="text-[10px] text-[#c8d8e4]">ঘণ্টা</span>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-white/15 text-center">
          <span className="block text-base font-bold">{pad(minutes)}</span>
          <span className="text-[10px] text-[#c8d8e4]">মিনিট</span>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-[#52ab98] text-center">
          <span className="block text-base font-bold">{pad(seconds)}</span>
          <span className="text-[10px]">সেকেন্ড</span>
        </div>
      </div>
    </div>
  );

  return (
    <CatalogBrowser
      title="ফ্ল্যাশ সেল বইসমূহ"
      sourceBooks={flashBooks}
      breadcrumbs={[{ label: 'ফ্ল্যাশ সেল' }]}
      defaultDiscountOnly
      topBanner={banner}
    />
  );
};

export const NewArrivalsPage: React.FC = () => {
  const newBooks = books.filter((b) => b.collections.includes('newArrivals') || b.publishedYear >= 2025);

  const banner = (
    <div className="mb-6 rounded-2xl bg-[#c8d8e4]/55 border border-[#c8d8e4] p-6 flex items-center gap-3.5">
      <div className="w-11 h-11 rounded-xl bg-[#2b6777] text-white flex items-center justify-center shrink-0">
        <Sparkles className="w-5 h-5" />
      </div>
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-[#182b32]">নতুন প্রকাশিত বইয়ের সম্ভার</h2>
        <p className="text-sm text-[#526870]">সাম্প্রতিক বইমেলা ও ২০২৫–২০২৬ সালের সদ্য প্রকাশিত সংস্করণ</p>
      </div>
    </div>
  );

  return (
    <CatalogBrowser
      title="নতুন প্রকাশিত বই"
      sourceBooks={newBooks}
      breadcrumbs={[{ label: 'নতুন প্রকাশিত বই' }]}
      defaultSort="newest"
      topBanner={banner}
    />
  );
};

export const BestSellersPage: React.FC = () => {
  const bestBooks = books.filter((b) => b.collections.includes('bestSellers') || b.salesCount >= 1800);

  const banner = (
    <div className="mb-6 rounded-2xl bg-white border border-[#c8d8e4] p-6 flex items-center gap-3.5">
      <div className="w-11 h-11 rounded-xl bg-[#52ab98] text-white flex items-center justify-center shrink-0">
        <TrendingUp className="w-5 h-5" />
      </div>
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-[#182b32]">পাঠকদের পছন্দের শীর্ষ বইসমূহ</h2>
        <p className="text-sm text-[#526870]">সর্বাধিক বিক্রিত ও উচ্চ রেটিংপ্রাপ্ত বইয়ের তালিকা</p>
      </div>
    </div>
  );

  return (
    <CatalogBrowser
      title="বেস্ট সেলার বই"
      sourceBooks={bestBooks}
      breadcrumbs={[{ label: 'বেস্ট সেলার' }]}
      defaultSort="bestselling"
      topBanner={banner}
    />
  );
};
