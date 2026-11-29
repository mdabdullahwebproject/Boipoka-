import React, { useState } from 'react';
import { books } from '../../data/books';
import { BookCollectionKey } from '../../types';
import { BookSlider } from './BookSlider';

interface TabConfig {
  key: BookCollectionKey;
  label: string;
  heading: string;
  subtitle: string;
  viewAllTo: string;
}

const discoveryTabs: TabConfig[] = [
  {
    key: 'newArrivals',
    label: 'নতুন প্রকাশিত বই',
    heading: 'নতুন প্রকাশিত বই',
    subtitle: 'সাম্প্রতিক সময়ে প্রকাশিত সর্বাধুনিক বাংলা ও ইংরেজি বইসমূহ',
    viewAllTo: '/new-arrivals',
  },
  {
    key: 'bestSellers',
    label: 'সর্বাধিক বিক্রিত বই',
    heading: 'সর্বাধিক বিক্রিত বই',
    subtitle: 'পাঠকদের পছন্দের তালিকায় শীর্ষে থাকা বেস্টসেলার কালেকশন',
    viewAllTo: '/best-sellers',
  },
  {
    key: 'popular',
    label: 'জনপ্রিয় বই',
    heading: 'জনপ্রিয় বই',
    subtitle: 'সব বয়সী পাঠকের কাছে নিয়মিত সমাদৃত ও পঠিত বই',
    viewAllTo: '/books?sort=popularity',
  },
  {
    key: 'trending',
    label: 'ট্রেন্ডিং বই',
    heading: 'ট্রেন্ডিং বই',
    subtitle: 'এই মুহূর্তে পাঠকমহলে সবচেয়ে বেশি আলোচিত ও সংগৃহীত বই',
    viewAllTo: '/books?sort=newest',
  },
  {
    key: 'todaysDeals',
    label: 'আজকের সেরা অফার',
    heading: 'আজকের সেরা অফার',
    subtitle: 'বিশেষ ছাড়ে আজকের নির্বাচিত মানসম্মত বইগুলো সংগ্রহ করুন',
    viewAllTo: '/books?discount=true',
  },
];

const curatedTabs: TabConfig[] = [
  {
    key: 'recommended',
    label: 'আপনার জন্য নির্বাচিত',
    heading: 'আপনার জন্য নির্বাচিত',
    subtitle: 'পাঠাভ্যাস ও জনপ্রিয়তা অনুযায়ী বাছাইকৃত বিশেষ বইয়ের তালিকা',
    viewAllTo: '/books',
  },
  {
    key: 'editorsChoice',
    label: 'সম্পাদকের পছন্দ',
    heading: 'সম্পাদকের পছন্দ',
    subtitle: 'Boipoka সম্পাদনা পর্ষদের নির্বাচিত সাহিত্য ও মননশীল গ্রন্থ',
    viewAllTo: '/books?sort=rating-desc',
  },
  {
    key: 'topRated',
    label: 'সর্বোচ্চ রেটিং পাওয়া বই',
    heading: 'সর্বোচ্চ রেটিং পাওয়া বই',
    subtitle: 'পাঠকদের রিভিউ ও রেটিংয়ে সেরা মানের বইসমূহ',
    viewAllTo: '/books?sort=rating-desc',
  },
  {
    key: 'freeDelivery',
    label: 'ফ্রি ডেলিভারি বই',
    heading: 'ফ্রি ডেলিভারি বই',
    subtitle: 'এই বইগুলো অর্ডার করলে সারা দেশে ফ্রি ডেলিভারি সুবিধা পাবেন',
    viewAllTo: '/books',
  },
  {
    key: 'preOrder',
    label: 'প্রি-অর্ডার বই',
    heading: 'প্রি-অর্ডার বই',
    subtitle: 'প্রকাশের আগেই নিশ্চিত করুন আপনার আসন্ন প্রিয় বইয়ের কপি',
    viewAllTo: '/books?availability=pre-order',
  },
  {
    key: 'awardWinning',
    label: 'পুরস্কারপ্রাপ্ত বই',
    heading: 'পুরস্কারপ্রাপ্ত বই',
    subtitle: 'জাতীয় ও আন্তর্জাতিক সাহিত্য পুরস্কারপ্রাপ্ত কালজয়ী রচনা',
    viewAllTo: '/books?sort=rating-desc',
  },
];

const thematicTabs: TabConfig[] = [
  {
    key: 'islamic',
    label: 'ইসলামিক বই কালেকশন',
    heading: 'ইসলামিক বই কালেকশন',
    subtitle: 'কুরআন, সীরাত, ইসলামী অর্থনীতি ও আত্মশুদ্ধিমূলক প্রামাণ্য বই',
    viewAllTo: '/categories/islamic-books',
  },
  {
    key: 'childrens',
    label: 'শিশু-কিশোরদের বই',
    heading: 'শিশু-কিশোরদের বই',
    subtitle: 'ছবিওয়ালা গল্প, সায়েন্স ফিকশন ও কিশোর অ্যাডভেঞ্চার',
    viewAllTo: '/categories/childrens-books',
  },
  {
    key: 'academic',
    label: 'একাডেমিক বই কালেকশন',
    heading: 'একাডেমিক বই কালেকশন',
    subtitle: 'বিসিএস, ভর্তি প্রস্তুতি, মেডিকেল ও ইঞ্জিনিয়ারিং পাঠ্যবই',
    viewAllTo: '/categories/academic-books',
  },
];

export const DiscoveryTabbedBand: React.FC = () => {
  const [activeKey, setActiveKey] = useState<BookCollectionKey>('newArrivals');
  const currentTab = discoveryTabs.find((t) => t.key === activeKey) ?? discoveryTabs[0];
  const filteredBooks = books.filter((b) => b.collections.includes(currentTab.key));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
      <div className="bg-white rounded-2xl border border-[#c8d8e4]/80 p-5 sm:p-7 shadow-xs">
        <div className="flex items-center gap-1.5 p-1.5 rounded-xl bg-[#f2f2f2] overflow-x-auto no-scrollbar mb-6">
          {discoveryTabs.map((tab) => {
            const active = tab.key === activeKey;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveKey(tab.key)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2b6777] text-white shadow-xs'
                    : 'text-[#526870] hover:text-[#2b6777] hover:bg-white/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <BookSlider
          title={currentTab.heading}
          subtitle={currentTab.subtitle}
          viewAllTo={currentTab.viewAllTo}
          books={filteredBooks}
          mode="slider"
        />
      </div>
    </section>
  );
};

export const CuratedTabbedBand: React.FC = () => {
  const [activeKey, setActiveKey] = useState<BookCollectionKey>('recommended');
  const currentTab = curatedTabs.find((t) => t.key === activeKey) ?? curatedTabs[0];
  const filteredBooks = books.filter((b) => b.collections.includes(currentTab.key));

  return (
    <section className="bg-[#c8d8e4]/35 border-y border-[#c8d8e4]/80 py-12 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-1.5 p-1.5 rounded-xl bg-white border border-[#c8d8e4]/80 overflow-x-auto no-scrollbar mb-6">
          {curatedTabs.map((tab) => {
            const active = tab.key === activeKey;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveKey(tab.key)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2b6777] text-white shadow-xs'
                    : 'text-[#526870] hover:text-[#2b6777] hover:bg-[#f2f2f2]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <BookSlider
          title={currentTab.heading}
          subtitle={currentTab.subtitle}
          viewAllTo={currentTab.viewAllTo}
          books={filteredBooks}
          mode="grid"
        />
      </div>
    </section>
  );
};

export const ThematicTabbedBand: React.FC = () => {
  const [activeKey, setActiveKey] = useState<BookCollectionKey>('islamic');
  const currentTab = thematicTabs.find((t) => t.key === activeKey) ?? thematicTabs[0];
  const filteredBooks = books.filter((b) => b.collections.includes(currentTab.key));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
      <div className="bg-white rounded-2xl border border-[#c8d8e4]/80 p-5 sm:p-7 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#f2f2f2]">
          <div>
            <p className="text-xs font-semibold text-[#52ab98]">বিষয়ভিত্তিক বিশেষ সংগ্রহ</p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#182b32]">পাঠকের পছন্দের প্রধান ধারা</h2>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#f2f2f2] overflow-x-auto no-scrollbar">
            {thematicTabs.map((tab) => {
              const active = tab.key === activeKey;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveKey(tab.key)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#52ab98] text-white shadow-xs'
                      : 'text-[#526870] hover:text-[#2b6777]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <BookSlider
          title={currentTab.heading}
          subtitle={currentTab.subtitle}
          viewAllTo={currentTab.viewAllTo}
          books={filteredBooks}
          mode="slider"
        />
      </div>
    </section>
  );
};
