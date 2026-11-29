import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGES } from '../../data/categories';

export const PromoBanners: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 space-y-6">
      {/* Row 1: Two Large Editorial Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Link
          to="/categories/childrens-books"
          className="group relative rounded-2xl overflow-hidden bg-[#2b6777] min-h-[220px] flex items-end p-6 sm:p-8 border border-[#c8d8e4]"
        >
          <img
            src={HERO_IMAGES.childrenReading}
            alt="শিশুদের জন্য সেরা বই"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#182b32]/90 via-[#182b32]/45 to-transparent"
            aria-hidden="true"
          />
          <div className="relative z-10 text-white max-w-md">
            <p className="text-xs font-semibold text-[#c8d8e4]">শিশু-কিশোর কর্নার</p>
            <h3 className="mt-1 text-xl sm:text-2xl font-bold">শিশুদের জন্য সেরা ও সচিত্র বই</h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#c8d8e4]">
              ছোটদের কল্পনাশক্তি ও পাঠাভ্যাস গড়ে তুলতে সৃজনশীল গল্প ও বিজ্ঞান কল্পকাহিনী।
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#52ab98] group-hover:text-white transition-colors">
              <span>কালেকশন দেখুন</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>

        <Link
          to="/categories/novels"
          className="group relative rounded-2xl overflow-hidden bg-[#2b6777] min-h-[220px] flex items-end p-6 sm:p-8 border border-[#c8d8e4]"
        >
          <img
            src={HERO_IMAGES.fictionCollection}
            alt="আপনার পছন্দের বই খুঁজে নিন"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#182b32]/90 via-[#182b32]/45 to-transparent"
            aria-hidden="true"
          />
          <div className="relative z-10 text-white max-w-md">
            <p className="text-xs font-semibold text-[#c8d8e4]">বাংলা ও বিশ্বসাহিত্য</p>
            <h3 className="mt-1 text-xl sm:text-2xl font-bold">আপনার পছন্দের বই খুঁজে নিন</h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#c8d8e4]">
              সমকালীন উপন্যাস, মুক্তিযুদ্ধের গল্প ও ধ্রুপদি সাহিত্যে বিশেষ মূল্যছাড়।
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-[#52ab98] group-hover:text-white transition-colors">
              <span>উপন্যাস দেখুন</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>
      </div>

      {/* Row 2: Three Thematic Quick-Access Banners */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/categories/islamic-books"
          className="group rounded-xl bg-white border border-[#c8d8e4] p-5 hover:border-[#2b6777] hover:shadow-sm transition-all flex flex-col justify-between"
        >
          <div>
            <p className="text-xs font-semibold text-[#52ab98]">ইসলামিক কর্নার</p>
            <h4 className="mt-1 text-lg font-bold text-[#182b32] group-hover:text-[#2b6777]">
              ইসলামিক বইয়ের বিশেষ সংগ্রহ
            </h4>
            <p className="mt-1 text-xs text-[#526870]">সীরাত, তাফসীর ও সমকালীন চিন্তামূলক বই</p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2b6777]">
            <span>সংগ্রহ দেখুন</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        <Link
          to="/categories/academic-books"
          className="group rounded-xl bg-[#c8d8e4]/45 border border-[#c8d8e4] p-5 hover:border-[#2b6777] hover:shadow-sm transition-all flex flex-col justify-between"
        >
          <div>
            <p className="text-xs font-semibold text-[#2b6777]">শিক্ষার্থী সহায়িকা</p>
            <h4 className="mt-1 text-lg font-bold text-[#182b32] group-hover:text-[#2b6777]">
              নতুন শিক্ষাবর্ষের প্রস্তুতি
            </h4>
            <p className="mt-1 text-xs text-[#526870]">বিসিএস, ভর্তি পরীক্ষা ও বিশ্ববিদ্যালয়ের বই</p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2b6777]">
            <span>প্রস্তুতি শুরু করুন</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        <Link
          to="/categories/computer-programming"
          className="group rounded-xl bg-white border border-[#c8d8e4] p-5 hover:border-[#2b6777] hover:shadow-sm transition-all flex flex-col justify-between"
        >
          <div>
            <p className="text-xs font-semibold text-[#52ab98]">টেক ও ডেভেলপমেন্ট</p>
            <h4 className="mt-1 text-lg font-bold text-[#182b32] group-hover:text-[#2b6777]">
              প্রযুক্তি ও প্রোগ্রামিং বই
            </h4>
            <p className="mt-1 text-xs text-[#526870]">পাইথন, অ্যালগরিদম, এআই ও সফটওয়্যার ডিজাইন</p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2b6777]">
            <span>টেক বই দেখুন</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </div>
    </section>
  );
};
