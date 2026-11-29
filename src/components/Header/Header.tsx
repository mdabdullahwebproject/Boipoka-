import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  User,
  Menu,
  ChevronDown,
  Phone,
  Truck,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { SearchBar } from '../Search/SearchBar';
import { MegaMenu } from '../Navigation/MegaMenu';
import { MobileDrawer } from '../Navigation/MobileDrawer';

const navItems = [
  { label: 'হোম', to: '/' },
  { label: 'সকল বই', to: '/books', hasMega: true },
  { label: 'ইসলামিক বই', to: '/categories/islamic-books' },
  { label: 'উপন্যাস', to: '/categories/novels' },
  { label: 'একাডেমিক বই', to: '/categories/academic-books' },
  { label: 'শিশু-কিশোর', to: '/categories/childrens-books' },
  { label: 'লেখক', to: '/authors' },
  { label: 'প্রকাশনী', to: '/publishers' },
  { label: 'নতুন বই', to: '/new-arrivals' },
  { label: 'বেস্ট সেলার', to: '/best-sellers' },
  { label: 'অফার', to: '/flash-sale' },
  { label: 'যোগাযোগ', to: '/contact' },
];

export const Header: React.FC = () => {
  const { cartCount, wishlist, user } = useStore();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* A. Top Announcement Bar (scrolls naturally, non-sticky) */}
      <div className="bg-[#2b6777] text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#c8d8e4] shrink-0" />
              <span>১,২০০৳+ অর্ডারে সারা বাংলাদেশে ফ্রি ডেলিভারি</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-[#c8d8e4]">
              <Sparkles className="w-3.5 h-3.5 text-[#52ab98] shrink-0" />
              <span>বইমেলা বিশেষ ছাড় — নির্বাচিত বইয়ে ২৫% পর্যন্ত মূল্যছাড়</span>
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-[#c8d8e4]">
            <Link to="/shipping-policy" className="hover:text-white transition-colors">
              ডেলিভারি তথ্য
            </Link>
            <span className="inline-flex items-center gap-1 font-en">
              <Phone className="w-3 h-3" />
              <span>01700-000000</span>
            </span>
          </div>
        </div>
      </div>

      {/* B & C. Sticky Main Header + Navigation Menu */}
      <header
        className="sticky top-0 z-40 bg-white border-b border-[#c8d8e4]/80 shadow-xs"
        onMouseLeave={() => setMegaOpen(false)}
      >
        {/* Main Header Row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3 sm:gap-6">
          {/* Left: Mobile Trigger + Boipoka Wordmark & Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="মেনু খুলুন"
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#2b6777] hover:bg-[#f2f2f2] cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>

            <Link to="/" className="flex items-center gap-2.5 group whitespace-nowrap shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 40 40"
                className="w-8 h-8 sm:w-9 sm:h-9 shrink-0"
                aria-hidden="true"
              >
                <rect width="40" height="40" rx="10" fill="#2b6777" />
                <path d="M10 11C10 9.89543 10.8954 9 12 9H19.5V31H12C10.8954 31 10 30.1046 10 29V11Z" fill="#ffffff" />
                <path d="M20.5 9H28C29.1046 9 30 9.89543 30 11V29C30 30.1046 29.1046 31 28 31H20.5V9Z" fill="#c8d8e4" />
                <path d="M24 9V18L26.2 16.3L28.4 18V9H24Z" fill="#52ab98" />
              </svg>
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#2b6777] font-en">
                Boipoka
              </span>
            </Link>
          </div>

          {/* Center: Desktop Search Bar */}
          <div className="hidden md:block flex-1 max-w-2xl">
            <SearchBar />
          </div>

          {/* Right: Account, Wishlist, Cart */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <Link
              to={user ? '/dashboard' : '/login'}
              className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-2 rounded-xl text-sm font-medium text-[#182b32] hover:bg-[#f2f2f2] hover:text-[#2b6777] transition-colors whitespace-nowrap"
            >
              <User className="w-5 h-5 text-[#2b6777]" />
              <span className="hidden sm:inline">{user ? user.name.split(' ')[0] : 'লগইন'}</span>
            </Link>

            <Link
              to="/wishlist"
              aria-label="উইশলিস্ট"
              className="relative inline-flex items-center justify-center p-2 sm:px-3 sm:py-2 rounded-xl text-[#182b32] hover:bg-[#f2f2f2] hover:text-[#2b6777] transition-colors"
            >
              <Heart className="w-5 h-5 text-[#2b6777]" />
              {wishlist.length > 0 && (
                <span className="ml-1 text-xs font-bold text-[#2b6777] tabular-nums font-en">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label="শপিং কার্ট"
              className="relative inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#2b6777] hover:bg-[#1e4b57] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">কার্ট</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md bg-[#52ab98] text-white text-xs font-bold tabular-nums font-en">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar Row */}
        <div className="md:hidden px-4 pb-3">
          <SearchBar />
        </div>

        {/* Desktop Navigation Bar */}
        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden lg:block border-t border-[#f2f2f2] bg-white"
        >
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
            {navItems.map((item) => {
              if (item.hasMega) {
                return (
                  <div
                    key={item.to}
                    onMouseEnter={() => setMegaOpen(true)}
                    className="relative"
                  >
                    <NavLink
                      to={item.to}
                      onClick={() => setMegaOpen(false)}
                      className={({ isActive }) =>
                        `inline-flex items-center gap-1 py-2.5 px-2.5 text-[13px] font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                          isActive
                            ? 'border-[#2b6777] text-[#2b6777]'
                            : 'border-transparent text-[#182b32] hover:text-[#2b6777]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </NavLink>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onMouseEnter={() => setMegaOpen(false)}
                  className={({ isActive }) =>
                    `inline-flex items-center py-2.5 px-2.5 text-[13px] font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                      isActive
                        ? 'border-[#2b6777] text-[#2b6777]'
                        : 'border-transparent text-[#182b32] hover:text-[#2b6777]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* Mega Menu Dropdown */}
        {megaOpen && <MegaMenu onClose={() => setMegaOpen(false)} />}
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileDrawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};
