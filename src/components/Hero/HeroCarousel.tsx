import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HERO_IMAGES } from '../../data/categories';

interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  description: string;
  image: string;
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; to: string };
}

const slides: HeroSlide[] = [
  {
    id: 'slide-1',
    kicker: 'বিশেষ সাহিত্য ও প্রিমিয়াম কালেকশন',
    headline: 'প্রতিটি পৃষ্ঠায় নতুন ভাবনা, আপনার ব্যক্তিগত পাঠাগারের জন্য',
    description:
      'উপন্যাস, প্রবন্ধ, আত্মউন্নয়ন ও বিশ্বসাহিত্যের নির্বাচিত সেরা বইগুলো এখন ঘরে বসেই সংগ্রহ করুন দ্রুত হোম ডেলিভারিতে।',
    image: HERO_IMAGES.editorialBooks,
    primaryCta: { label: 'বই কিনুন', to: '/best-sellers' },
    secondaryCta: { label: 'সব বই দেখুন', to: '/books' },
  },
  {
    id: 'slide-2',
    kicker: 'ইসলামিক বইয়ের বিশেষ সংগ্রহ',
    headline: 'কুরআন, সীরাত ও ইসলামী জ্ঞানচর্চার নির্ভরযোগ্য ঠিকানা',
    description:
      'মানসম্মত প্রিন্ট, প্রামাণ্য অনুবাদ ও সমকালীন ইসলামিক গবেষণার শত শত বইয়ে উপভোগ করুন বিশেষ ছাড়।',
    image: HERO_IMAGES.islamicHeritage,
    primaryCta: { label: 'বই কিনুন', to: '/categories/islamic-books' },
    secondaryCta: { label: 'সব বই দেখুন', to: '/books' },
  },
  {
    id: 'slide-3',
    kicker: 'নতুন শিক্ষাবর্ষ ও প্রযুক্তি প্রস্তুতি',
    headline: 'একাডেমিক, প্রোগ্রামিং ও ক্যারিয়ার গড়ার আধুনিক বইসম্ভার',
    description:
      'সফটওয়্যার ইঞ্জিনিয়ারিং, বিসিএস, ভর্তি প্রস্তুতি ও বিশ্ববিদ্যালয়ের অপরিহার্য পাঠ্যবই এখন এক ছাদের নিচে।',
    image: HERO_IMAGES.academicTech,
    primaryCta: { label: 'বই কিনুন', to: '/categories/computer-programming' },
    secondaryCta: { label: 'সব বই দেখুন', to: '/categories/academic-books' },
  },
];

export const HeroCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  const activeSlide = slides[current];

  return (
    <section
      aria-label="প্রধান প্রোমোশনাল স্লাইডার"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6"
    >
      <div className="relative rounded-2xl overflow-hidden bg-[#2b6777] shadow-md border border-[#c8d8e4]/50">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[380px] sm:min-h-[440px]">
          {/* Left Text Panel */}
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-[#2b6777] text-white order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-xs sm:text-sm font-semibold text-[#c8d8e4] tracking-wide">
                  {activeSlide.kicker}
                </p>
                <h1 className="mt-2.5 text-2xl sm:text-4xl lg:text-[42px] font-bold leading-[1.2] text-balance text-white">
                  {activeSlide.headline}
                </h1>
                <p className="mt-4 text-sm sm:text-base text-[#c8d8e4] leading-relaxed max-w-xl">
                  {activeSlide.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to={activeSlide.primaryCta.to}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#52ab98] hover:bg-white hover:text-[#2b6777] text-white text-sm sm:text-base font-bold transition-colors whitespace-nowrap"
                  >
                    <span>{activeSlide.primaryCta.label}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={activeSlide.secondaryCta.to}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>{activeSlide.secondaryCta.label}</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls & Slide Indicators */}
            <div className="mt-8 flex items-center justify-between pt-4 border-t border-white/15">
              <div className="flex items-center gap-2" role="tablist" aria-label="স্লাইড নির্বাচন">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={current === idx}
                    aria-label={`স্লাইড ${idx + 1}`}
                    onClick={() => setCurrent(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      current === idx ? 'w-8 bg-[#52ab98]' : 'w-2.5 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="পূর্ববর্তী স্লাইড"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="পরবর্তী স্লাইড"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Photography Panel */}
          <div className="lg:col-span-6 relative min-h-[220px] sm:min-h-[300px] lg:min-h-full order-1 lg:order-2 bg-[#1e4b57]">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide.image}
                src={activeSlide.image}
                alt={activeSlide.headline}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            </AnimatePresence>
            <div
              className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#2b6777] to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
