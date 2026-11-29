import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, Phone, MapPin, CreditCard, Banknote, Smartphone } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2b6777] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Column 1: Brand & Contact */}
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5">
            <span className="text-2xl font-bold tracking-tight text-white font-en">Boipoka</span>
          </Link>
          <p className="mt-3 text-sm text-[#c8d8e4] leading-relaxed">
            বাংলাদেশের পাঠকদের জন্য মানসম্মত বাংলা ও ইংরেজি বইয়ের নির্ভরযোগ্য অনলাইন বুকস্টোর। ঘরে বসেই সংগ্রহ করুন আপনার পছন্দের সব বই।
          </p>
          <div className="mt-4 space-y-2 text-xs text-[#c8d8e4]">
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#52ab98] shrink-0" />
              <span>কাঁটাবন ও বাংলাবাজার বুক হাব, ঢাকা-১০০০</span>
            </p>
            <p className="flex items-center gap-2 font-en">
              <Phone className="w-4 h-4 text-[#52ab98] shrink-0" />
              <span>01700-000000 (Demo Support)</span>
            </p>
            <p className="flex items-center gap-2 font-en">
              <Mail className="w-4 h-4 text-[#52ab98] shrink-0" />
              <span>hello@boipoka.demo</span>
            </p>
          </div>
        </div>

        {/* Column 2: Important Links */}
        <div>
          <h3 className="text-base font-bold text-white mb-4">গুরুত্বপূর্ণ লিংক</h3>
          <ul className="space-y-2.5 text-sm text-[#c8d8e4]">
            <li>
              <Link to="/about" className="hover:text-white transition-colors">
                আমাদের সম্পর্কে
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">
                যোগাযোগ করুন
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-white transition-colors">
                সাধারণ জিজ্ঞাসা (FAQ)
              </Link>
            </li>
            <li>
              <Link to="/authors" className="hover:text-white transition-colors">
                জনপ্রিয় লেখকবৃন্দ
              </Link>
            </li>
            <li>
              <Link to="/publishers" className="hover:text-white transition-colors">
                প্রকাশনী তালিকা
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Book Categories */}
        <div>
          <h3 className="text-base font-bold text-white mb-4">বইয়ের কালেকশন</h3>
          <ul className="space-y-2.5 text-sm text-[#c8d8e4]">
            <li>
              <Link to="/books" className="hover:text-white transition-colors">
                সকল বই
              </Link>
            </li>
            <li>
              <Link to="/categories" className="hover:text-white transition-colors">
                সব ক্যাটাগরি (২০টি)
              </Link>
            </li>
            <li>
              <Link to="/new-arrivals" className="hover:text-white transition-colors">
                নতুন প্রকাশিত বই
              </Link>
            </li>
            <li>
              <Link to="/best-sellers" className="hover:text-white transition-colors">
                বেস্ট সেলার বই
              </Link>
            </li>
            <li>
              <Link to="/flash-sale" className="hover:text-white transition-colors">
                ফ্ল্যাশ সেল ও অফার
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Customer Support & Policies */}
        <div>
          <h3 className="text-base font-bold text-white mb-4">গ্রাহক সেবা ও নীতিমালা</h3>
          <ul className="space-y-2.5 text-sm text-[#c8d8e4]">
            <li>
              <Link to="/shipping-policy" className="hover:text-white transition-colors">
                ডেলিভারি ও শিপিং নীতিমালা
              </Link>
            </li>
            <li>
              <Link to="/return-policy" className="hover:text-white transition-colors">
                রিটার্ন ও রিফান্ড নীতিমালা
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                প্রাইভেসি পলিসি
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-white transition-colors">
                শর্তাবলি (Terms & Conditions)
              </Link>
            </li>
            <li>
              <Link to="/orders" className="hover:text-white transition-colors">
                অর্ডার ইতিহাস
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Payment Methods & Back to Top Bar */}
      <div className="border-t border-white/15 bg-[#1e4b57]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#c8d8e4]">
            <span className="font-medium text-white">পেমেন্ট মাধ্যম (ডেমো):</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10">
              <Banknote className="w-3.5 h-3.5 text-[#52ab98]" />
              Cash on Delivery
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 font-en">
              <Smartphone className="w-3.5 h-3.5 text-[#52ab98]" />
              bKash
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 font-en">
              <Smartphone className="w-3.5 h-3.5 text-[#52ab98]" />
              Nagad
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 font-en">
              <CreditCard className="w-3.5 h-3.5 text-[#52ab98]" />
              Visa / Mastercard
            </span>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-xs text-[#c8d8e4]">
              © ২০২৬ <span className="font-en font-semibold text-white">Boipoka</span> — সর্বস্বত্ব সংরক্ষিত (Frontend Demo)
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="উপরে যান"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#52ab98] hover:bg-white hover:text-[#2b6777] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>উপরে</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
