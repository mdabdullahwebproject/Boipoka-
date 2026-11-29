import React, { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailRegex.test(trimmed)) {
      setStatus('error');
      setFeedback('অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।');
      return;
    }
    setStatus('success');
    setFeedback('ধন্যবাদ! নতুন বই ও বিশেষ অফারের আপডেট আপনার ইমেইলে পাঠানো হবে (ডেমো)।');
    setEmail('');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-14">
      <div className="rounded-2xl bg-[#c8d8e4]/55 border border-[#c8d8e4] px-6 sm:px-10 py-8 sm:py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#2b6777] mb-1.5">
            <Mail className="w-4 h-4 text-[#52ab98]" />
            <span>নিউজলেটার সাবস্ক্রিপশন</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#182b32]">
            নতুন প্রকাশিত বই ও বিশেষ ছাড়ের খবর সবার আগে পান
          </h2>
          <p className="mt-1.5 text-sm text-[#526870]">
            প্রতি সপ্তাহে নির্বাচিত বইয়ের রিভিউ, ফ্ল্যাশ সেল এবং বইমেলা আপডেট সরাসরি আপনার ইনবক্সে।
          </p>
        </div>

        <div className="w-full lg:w-auto lg:min-w-[420px]">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="আপনার ইমেইল ঠিকানা লিখুন..."
              aria-label="ইমেইল ঠিকানা"
              className="flex-1 h-11 px-4 rounded-xl bg-white border border-[#c8d8e4] text-sm text-[#182b32] placeholder:text-[#526870] focus:outline-none focus:border-[#2b6777]"
            />
            <button
              type="submit"
              className="h-11 px-6 rounded-xl bg-[#2b6777] hover:bg-[#1e4b57] text-white text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              সাবস্ক্রাইব করুন
            </button>
          </form>

          {status === 'success' && (
            <p className="mt-2.5 text-xs font-medium text-[#2b6777] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#52ab98] shrink-0" />
              <span>{feedback}</span>
            </p>
          )}
          {status === 'error' && (
            <p className="mt-2.5 text-xs font-medium text-[#182b32] flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-[#2b6777] shrink-0" />
              <span>{feedback}</span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
