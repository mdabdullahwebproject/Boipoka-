import React from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronRight, User, Heart, ShoppingBag, Phone } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const mobileLinks = [
  { label: 'হোম', to: '/' },
  { label: 'সকল বই', to: '/books' },
  { label: 'সব ক্যাটাগরি (২০টি)', to: '/categories' },
  { label: 'ইসলামিক বই', to: '/categories/islamic-books' },
  { label: 'উপন্যাস', to: '/categories/novels' },
  { label: 'একাডেমিক বই', to: '/categories/academic-books' },
  { label: 'শিশু-কিশোর বই', to: '/categories/childrens-books' },
  { label: 'লেখকবৃন্দ', to: '/authors' },
  { label: 'প্রকাশনী', to: '/publishers' },
  { label: 'নতুন প্রকাশিত বই', to: '/new-arrivals' },
  { label: 'বেস্ট সেলার', to: '/best-sellers' },
  { label: 'ফ্ল্যাশ সেল ও অফার', to: '/flash-sale' },
  { label: 'যোগাযোগ', to: '/contact' },
];

export const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, onClose }) => {
  const { user, cartCount, wishlist } = useStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      <div
        className="fixed inset-0 bg-[#182b32]/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 w-[84%] max-w-xs bg-white h-full flex flex-col shadow-2xl overflow-y-auto">
        <div className="flex items-center justify-between px-4 py-4 border-b border-[#c8d8e4]">
          <Link to="/" onClick={onClose} className="text-xl font-bold text-[#2b6777] font-en tracking-tight">
            Boipoka
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="মেনু বন্ধ করুন"
            className="p-2 rounded-lg text-[#182b32] hover:bg-[#f2f2f2] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick User Shortcuts */}
        <div className="grid grid-cols-3 gap-2 p-3 bg-[#f2f2f2] border-b border-[#c8d8e4]/60">
          <Link
            to={user ? '/dashboard' : '/login'}
            onClick={onClose}
            className="flex flex-col items-center gap-1 py-2 px-1 rounded-lg bg-white text-xs font-medium text-[#182b32]"
          >
            <User className="w-4 h-4 text-[#2b6777]" />
            <span>{user ? 'অ্যাকাউন্ট' : 'লগইন'}</span>
          </Link>
          <Link
            to="/wishlist"
            onClick={onClose}
            className="flex flex-col items-center gap-1 py-2 px-1 rounded-lg bg-white text-xs font-medium text-[#182b32]"
          >
            <Heart className="w-4 h-4 text-[#2b6777]" />
            <span className="tabular-nums">উইশলিস্ট ({wishlist.length})</span>
          </Link>
          <Link
            to="/cart"
            onClick={onClose}
            className="flex flex-col items-center gap-1 py-2 px-1 rounded-lg bg-white text-xs font-medium text-[#182b32]"
          >
            <ShoppingBag className="w-4 h-4 text-[#2b6777]" />
            <span className="tabular-nums">কার্ট ({cartCount})</span>
          </Link>
        </div>

        <nav className="flex-1 py-2 divide-y divide-[#f2f2f2]">
          {mobileLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={onClose}
              className="flex items-center justify-between px-4 py-3 text-sm font-medium text-[#182b32] hover:bg-[#c8d8e4]/25 hover:text-[#2b6777]"
            >
              <span>{item.label}</span>
              <ChevronRight className="w-4 h-4 text-[#526870]" />
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-[#c8d8e4] bg-[#f2f2f2] text-xs text-[#526870] space-y-1">
          <p className="font-semibold text-[#2b6777] flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5" />
            <span>সাপোর্ট: ০১৭০০-০০০০০০ (ডেমো)</span>
          </p>
          <p>সারা বাংলাদেশে হোম ডেলিভারি সুবিধা</p>
        </div>
      </aside>
    </div>
  );
};
