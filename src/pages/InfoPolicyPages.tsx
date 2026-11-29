import React, { useState } from 'react';
import { ChevronDown, CheckCircle2, Mail, Phone, MapPin, BookOpen } from 'lucide-react';
import { Breadcrumb } from '../components/Common/Breadcrumb';

export const AboutPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
    <Breadcrumb items={[{ label: 'আমাদের সম্পর্কে' }]} />
    <div className="bg-white rounded-2xl border border-[#c8d8e4] p-6 sm:p-10 space-y-5">
      <div className="inline-flex items-center gap-2 text-xs font-bold text-[#52ab98]">
        <BookOpen className="w-4 h-4" />
        <span>আমাদের গল্প</span>
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold text-[#182b32]">
        <span className="font-en text-[#2b6777]">Boipoka</span> — বাংলাদেশের পাঠকদের নির্ভরযোগ্য অনলাইন বইয়ের ঠিকানা
      </h1>
      <p className="text-sm sm:text-base text-[#182b32] leading-relaxed">
        দেশের প্রতিটি প্রান্তে পাঠকদের হাতে মানসম্মত বাংলা ও ইংরেজি বই পৌঁছে দেওয়ার লক্ষ্যে Boipoka কাজ করে যাচ্ছে। ইসলামিক সাহিত্য, কথাসাহিত্য, একাডেমিক, মেডিকেল, ইঞ্জিনিয়ারিং, প্রোগ্রামিং এবং শিশু-কিশোরদের বইসহ ২০টি স্বতন্ত্র ক্যাটাগরিতে আমাদের সংগ্রহ সমৃদ্ধ।
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
        <div className="p-4 rounded-xl bg-[#f2f2f2]">
          <p className="text-2xl font-bold text-[#2b6777] font-en tabular-nums">64+</p>
          <p className="text-xs text-[#526870] mt-1">তালিকাভুক্ত নির্বাচিত বই (ডেমো ক্যাটালগ)</p>
        </div>
        <div className="p-4 rounded-xl bg-[#f2f2f2]">
          <p className="text-2xl font-bold text-[#2b6777] font-en tabular-nums">20</p>
          <p className="text-xs text-[#526870] mt-1">বিষয়ভিত্তিক বইয়ের ক্যাটাগরি</p>
        </div>
        <div className="p-4 rounded-xl bg-[#f2f2f2]">
          <p className="text-2xl font-bold text-[#2b6777] font-en tabular-nums">64</p>
          <p className="text-xs text-[#526870] mt-1">সারা বাংলাদেশে ডেলিভারি সুবিধা</p>
        </div>
      </div>
    </div>
  </div>
);

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumb items={[{ label: 'যোগাযোগ' }]} />
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-5 bg-[#2b6777] text-white rounded-2xl p-6 sm:p-8 space-y-5">
          <h1 className="text-2xl font-bold">যোগাযোগ করুন</h1>
          <p className="text-sm text-[#c8d8e4] leading-relaxed">
            বই বিষয়ক যেকোনো প্রশ্ন, অর্ডার সহায়তা বা প্রকাশনা সংক্রান্ত পরামর্শের জন্য আমাদের সাথে যোগাযোগ করুন।
          </p>
          <div className="space-y-3 text-sm text-[#c8d8e4]">
            <p className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#52ab98] shrink-0" />
              <span>কাঁটাবন, ঢাকা-১০০০, বাংলাদেশ</span>
            </p>
            <p className="flex items-center gap-2.5 font-en">
              <Phone className="w-4 h-4 text-[#52ab98] shrink-0" />
              <span>01700-000000</span>
            </p>
            <p className="flex items-center gap-2.5 font-en">
              <Mail className="w-4 h-4 text-[#52ab98] shrink-0" />
              <span>hello@boipoka.demo</span>
            </p>
          </div>
        </div>

        <div className="md:col-span-7 bg-white rounded-2xl border border-[#c8d8e4] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#182b32]">বার্তা পাঠান (ডেমো)</h2>
          {submitted ? (
            <div className="mt-5 p-4 rounded-xl bg-[#c8d8e4]/40 border border-[#52ab98] flex items-center gap-2.5 text-sm text-[#182b32]">
              <CheckCircle2 className="w-5 h-5 text-[#52ab98] shrink-0" />
              <span>আপনার বার্তা সফলভাবে গৃহীত হয়েছে (ফ্রন্টএন্ড ডেমো)।</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#2b6777] mb-1">আপনার নাম</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#c8d8e4] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2b6777] mb-1">ইমেইল</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#c8d8e4] text-sm font-en"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2b6777] mb-1">আপনার বার্তা</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-[#c8d8e4] text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#2b6777] hover:bg-[#1e4b57] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                বার্তা পাঠান
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const FaqPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const faqs = [
    {
      q: 'অর্ডার করার কত দিনের মধ্যে বই হাতে পাওয়া যায়?',
      a: 'ঢাকা সিটির ভেতরে সাধারণত ২৪–৪৮ ঘণ্টা এবং ঢাকার বাইরে ২–৪ কর্মদিবসের মধ্যে হোম ডেলিভারি পৌঁছে যায় (ডেমো তথ্য)।',
    },
    {
      q: 'ফ্রি ডেলিভারি সুবিধা কীভাবে পাওয়া যাবে?',
      a: 'মোট ১,২০০৳ বা তার বেশি মূল্যের বই অর্ডার করলে অথবা “ফ্রি ডেলিভারি বই” চিহ্নিত বই কার্টে থাকলে ডেলিভারি চার্জ সম্পূর্ণ ফ্রি।',
    },
    {
      q: 'পেমেন্ট কীভাবে করা যায়?',
      a: 'চেকআউট পেজে ক্যাশ অন ডেলিভারি (COD), bKash, Nagad এবং কার্ড পেমেন্ট ডেমো অপশন রয়েছে। এই ওয়েবসাইটটি ফ্রন্টএন্ড ডেমো হওয়ায় কোনো আসল লেনদেন সম্পন্ন হয় না।',
    },
    {
      q: 'ত্রুটিপূর্ণ বা ভুল বই পেলে পরিবর্তন করা যাবে কি?',
      a: 'হ্যাঁ, বই হাতে পাওয়ার ৭ দিনের মধ্যে আমাদের রিটার্ন নীতিমালা অনুযায়ী বই পরিবর্তন বা রিফান্ডের জন্য আবেদন করা যায়।',
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumb items={[{ label: 'সাধারণ জিজ্ঞাসা (FAQ)' }]} />
      <h1 className="text-2xl sm:text-3xl font-bold text-[#182b32] mb-6">সাধারণ জিজ্ঞাসা (FAQ)</h1>
      <div className="space-y-3">
        {faqs.map((item, idx) => {
          const open = openIdx === idx;
          return (
            <div key={item.q} className="bg-white rounded-2xl border border-[#c8d8e4] overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIdx(open ? null : idx)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-[#182b32] cursor-pointer"
              >
                <span className="text-sm sm:text-base">{item.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#2b6777] shrink-0 transition-transform ${
                    open ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {open && (
                <div className="px-5 pb-5 text-sm text-[#526870] leading-relaxed border-t border-[#f2f2f2] pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const PolicyTemplate: React.FC<{ title: string; sections: { heading: string; body: string }[] }> = ({
  title,
  sections,
}) => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
    <Breadcrumb items={[{ label: title }]} />
    <div className="bg-white rounded-2xl border border-[#c8d8e4] p-6 sm:p-10 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-[#182b32] pb-4 border-b border-[#f2f2f2]">
        {title}
      </h1>
      {sections.map((sec) => (
        <div key={sec.heading}>
          <h2 className="text-lg font-bold text-[#2b6777]">{sec.heading}</h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#526870] leading-relaxed">{sec.body}</p>
        </div>
      ))}
    </div>
  </div>
);

export const PrivacyPolicyPage: React.FC = () => (
  <PolicyTemplate
    title="প্রাইভেসি পলিসি (Privacy Policy)"
    sections={[
      {
        heading: 'তথ্য সংরক্ষণ',
        body: 'Boipoka একটি ফ্রন্টএন্ড ডেমোনস্ট্রেশন বুকস্টোর। আপনার কার্ট, উইশলিস্ট ও ডেমো অর্ডারের তথ্য শুধুমাত্র আপনার ব্রাউজারের LocalStorage-এ সংরক্ষিত থাকে।',
      },
      {
        heading: 'তথ্যের ব্যবহার',
        body: 'চেকআউট ফর্মে প্রদত্ত তথ্য কোনো বহিঃস্থ সার্ভারে পাঠানো হয় না; এটি শুধুমাত্র অর্ডার কনফার্মেশন প্রিভিউ ও ডেমো অর্ডার ইতিহাস দেখানোর জন্য ব্যবহৃত হয়।',
      },
    ]}
  />
);

export const TermsPage: React.FC = () => (
  <PolicyTemplate
    title="শর্তাবলি (Terms & Conditions)"
    sections={[
      {
        heading: 'সেবার শর্ত',
        body: 'এই ওয়েবসাইটে প্রদর্শিত সকল বই, মূল্য, রিভিউ এবং স্টক তথ্য নমুনা ডেমোনস্ট্রেশন কন্টেন্ট হিসেবে উপস্থাপন করা হয়েছে।',
      },
      {
        heading: 'অর্ডার ও পেমেন্ট',
        body: 'চেকআউটে প্রদর্শিত Cash on Delivery, bKash, Nagad এবং Card Payment শুধুমাত্র ইউজার ইন্টারফেস ডেমোনস্ট্রেশন।',
      },
    ]}
  />
);

export const ShippingPolicyPage: React.FC = () => (
  <PolicyTemplate
    title="ডেলিভারি ও শিপিং নীতিমালা"
    sections={[
      {
        heading: 'ডেলিভারি চার্জ ও সময়সীমা',
        body: 'ঢাকা সিটির ভেতরে ডেলিভারি চার্জ ৫০৳ এবং ঢাকার বাইরে ৯০৳। ১,২০০৳ বা তার বেশি অর্ডারে কিংবা ফ্রি-ডেলিভারি চিহ্নিত বই অর্ডারে ডেলিভারি চার্জ সম্পূর্ণ ফ্রি।',
      },
      {
        heading: 'সারা বাংলাদেশে হোম ডেলিভারি',
        body: 'দেশের ৮টি বিভাগের ৬৪টি জেলায় কুরিয়ার ও হোম ডেলিভারি নেটওয়ার্কের মাধ্যমে দ্রুত বই পৌঁছে দেওয়া হয়।',
      },
    ]}
  />
);

export const ReturnPolicyPage: React.FC = () => (
  <PolicyTemplate
    title="রিটার্ন ও রিফান্ড নীতিমালা"
    sections={[
      {
        heading: '৭ দিনের রিটার্ন সুবিধা',
        body: 'কোনো বইয়ের পৃষ্ঠা ছাপা না থাকলে, বাঁধাই ত্রুটিপূর্ণ হলে বা ভুল বই ডেলিভারি হলে ডেলিভারির ৭ দিনের মধ্যে বইটি পরিবর্তনের অনুরোধ করা যাবে।',
      },
      {
        heading: 'রিফান্ড প্রক্রিয়া',
        body: 'বই ফেরত পাওয়ার পর যাচাই সাপেক্ষে দ্রুততম সময়ে রিফান্ড বা নতুন কপি পাঠানোর ব্যবস্থা করা হয় (ডেমো নীতিমালা)।',
      },
    ]}
  />
);
