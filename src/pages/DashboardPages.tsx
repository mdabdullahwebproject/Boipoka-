import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  User,
  Package,
  MapPin,
  Heart,
  Settings,
  LogOut,
  Plus,
  Trash2,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatBDT } from '../utils/formatters';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { getBookById } from '../data/books';
import { BookCover } from '../components/Common/BookCover';

export const UserDashboardPage: React.FC = () => {
  const {
    user,
    loginDemo,
    logoutDemo,
    orders,
    wishlist,
    updateProfile,
    addSavedAddress,
    removeSavedAddress,
  } = useStore();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'overview' | 'profile' | 'addresses' | 'settings'>('overview');
  const [nameInput, setNameInput] = useState(user?.name ?? '');
  const [phoneInput, setPhoneInput] = useState(user?.phone ?? '');

  const [addrLabel, setAddrLabel] = useState('বাসা');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrArea, setAddrArea] = useState('ধানমন্ডি');

  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-12 text-center">
        <div className="bg-white rounded-2xl border border-[#c8d8e4] p-8">
          <User className="w-12 h-12 text-[#2b6777] mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-[#182b32]">ড্যাশবোর্ড দেখতে লগইন করুন</h1>
          <p className="mt-2 text-sm text-[#526870]">
            আপনার অর্ডার ইতিহাস, সংরক্ষিত ঠিকানা ও প্রোফাইল দেখতে ডেমো অ্যাকাউন্টে প্রবেশ করুন।
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => loginDemo('reader@boipoka.demo', 'তানভীর হাসান')}
              className="px-5 py-2.5 rounded-xl bg-[#2b6777] text-white text-sm font-bold cursor-pointer"
            >
              ডেমো হিসেবে প্রবেশ করুন
            </button>
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-xl border border-[#c8d8e4] text-[#2b6777] text-sm font-semibold"
            >
              লগইন পেজ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const savedBooks = wishlist
    .map((id) => getBookById(id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b))
    .slice(0, 3);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: nameInput.trim() || user.name, phone: phoneInput.trim() || user.phone });
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrStreet.trim()) return;
    addSavedAddress({
      label: addrLabel,
      fullName: user.name,
      phone: user.phone,
      division: 'ঢাকা',
      district: 'ঢাকা',
      area: addrArea,
      streetAddress: addrStreet.trim(),
    });
    setAddrStreet('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumb items={[{ label: 'ইউজার ড্যাশবোর্ড' }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-[#c8d8e4] p-5 space-y-4">
            <div className="pb-4 border-b border-[#f2f2f2]">
              <p className="text-xs text-[#52ab98] font-semibold">ডেমো সদস্য</p>
              <h2 className="text-lg font-bold text-[#182b32] truncate">{user.name}</h2>
              <p className="text-xs text-[#526870] font-en truncate">{user.email}</p>
            </div>

            <nav className="space-y-1">
              {[
                { key: 'overview', label: 'ড্যাশবোর্ড ওভারভিউ', icon: User },
                { key: 'profile', label: 'ব্যক্তিগত তথ্য', icon: Settings },
                { key: 'addresses', label: 'সংরক্ষিত ঠিকানা', icon: MapPin },
                { key: 'settings', label: 'অ্যাকাউন্ট সেটিংস', icon: Settings },
              ].map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveTab(item.key as typeof activeTab)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      active ? 'bg-[#2b6777] text-white' : 'text-[#182b32] hover:bg-[#f2f2f2]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              <Link
                to="/orders"
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-[#182b32] hover:bg-[#f2f2f2]"
              >
                <Package className="w-4 h-4 text-[#2b6777]" />
                <span>অর্ডার ইতিহাস ({orders.length})</span>
              </Link>

              <Link
                to="/wishlist"
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-[#182b32] hover:bg-[#f2f2f2]"
              >
                <Heart className="w-4 h-4 text-[#2b6777]" />
                <span>উইশলিস্ট ({wishlist.length})</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  logoutDemo();
                  navigate('/');
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-[#2b6777] hover:bg-[#c8d8e4]/40 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>লগআউট</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 space-y-6">
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-[#c8d8e4] p-5">
                  <p className="text-xs text-[#526870]">মোট ডেমো অর্ডার</p>
                  <p className="mt-1 text-2xl font-bold text-[#2b6777] font-en tabular-nums">
                    {orders.length}
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-[#c8d8e4] p-5">
                  <p className="text-xs text-[#526870]">সংরক্ষিত উইশলিস্ট</p>
                  <p className="mt-1 text-2xl font-bold text-[#2b6777] font-en tabular-nums">
                    {wishlist.length}
                  </p>
                </div>
                <div className="bg-white rounded-2xl border border-[#c8d8e4] p-5">
                  <p className="text-xs text-[#526870]">সংরক্ষিত ঠিকানা</p>
                  <p className="mt-1 text-2xl font-bold text-[#2b6777] font-en tabular-nums">
                    {user.addresses.length}
                  </p>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-2xl border border-[#c8d8e4] p-6">
                <div className="flex items-center justify-between pb-3 border-b border-[#f2f2f2]">
                  <h2 className="text-lg font-bold text-[#182b32]">সাম্প্রতিক অর্ডারসমূহ</h2>
                  <Link to="/orders" className="text-xs font-semibold text-[#2b6777] hover:underline">
                    সব অর্ডার দেখুন
                  </Link>
                </div>
                <div className="mt-4 space-y-3">
                  {orders.slice(0, 3).map((ord) => (
                    <div
                      key={ord.id}
                      className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#f2f2f2]/70"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#2b6777] font-en">{ord.orderNumber}</p>
                        <p className="text-xs text-[#526870]">{ord.createdAt}</p>
                      </div>
                      <span className="text-xs font-semibold text-[#52ab98]">{ord.status}</span>
                      <span className="text-sm font-bold font-en tabular-nums">
                        {formatBDT(ord.grandTotal)}
                      </span>
                      <Link
                        to={`/orders/${ord.id}`}
                        className="text-xs font-semibold text-[#2b6777] hover:underline inline-flex items-center gap-1"
                      >
                        <span>বিস্তারিত</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Wishlist Preview */}
              {savedBooks.length > 0 && (
                <div className="bg-white rounded-2xl border border-[#c8d8e4] p-6">
                  <div className="flex items-center justify-between pb-3 border-b border-[#f2f2f2]">
                    <h2 className="text-lg font-bold text-[#182b32]">উইশলিস্টের বই</h2>
                    <Link to="/wishlist" className="text-xs font-semibold text-[#2b6777] hover:underline">
                      সব দেখুন
                    </Link>
                  </div>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {savedBooks.map((book) => (
                      <Link
                        key={book.id}
                        to={`/books/${book.id}`}
                        className="flex items-center gap-3 p-3 rounded-xl border border-[#f2f2f2] hover:border-[#2b6777]"
                      >
                        <div className="w-12 shrink-0">
                          <BookCover book={book} size="sm" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#182b32] truncate">{book.title}</p>
                          <p className="text-xs font-bold text-[#2b6777] font-en tabular-nums">
                            {formatBDT(book.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'profile' && (
            <div className="bg-white rounded-2xl border border-[#c8d8e4] p-6">
              <h2 className="text-lg font-bold text-[#182b32] pb-3 border-b border-[#f2f2f2]">
                ব্যক্তিগত তথ্য হালনাগাদ
              </h2>
              <form onSubmit={handleProfileSave} className="mt-4 space-y-4 max-w-md">
                <div>
                  <label className="block text-xs font-semibold text-[#2b6777] mb-1">নাম</label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#c8d8e4] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2b6777] mb-1">মোবাইল</label>
                  <input
                    type="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#c8d8e4] text-sm font-en"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#2b6777] text-white text-sm font-semibold cursor-pointer"
                >
                  তথ্য সংরক্ষণ করুন
                </button>
              </form>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="bg-white rounded-2xl border border-[#c8d8e4] p-6 space-y-6">
              <h2 className="text-lg font-bold text-[#182b32] pb-3 border-b border-[#f2f2f2]">
                সংরক্ষিত ডেলিভারি ঠিকানা
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user.addresses.map((addr) => (
                  <div key={addr.id} className="p-4 rounded-xl border border-[#c8d8e4] bg-[#f2f2f2]/45">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#2b6777]">{addr.label}</span>
                      <button
                        type="button"
                        onClick={() => removeSavedAddress(addr.id)}
                        className="text-[#526870] hover:text-[#2b6777] cursor-pointer"
                        aria-label="ঠিকানা মুছুন"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#182b32]">{addr.streetAddress}</p>
                    <p className="text-xs text-[#526870]">
                      {addr.area}, {addr.district}, {addr.division}
                    </p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddAddress} className="pt-4 border-t border-[#f2f2f2] space-y-3 max-w-lg">
                <h3 className="text-sm font-bold text-[#182b32] flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-[#52ab98]" />
                  <span>নতুন ঠিকানা যোগ করুন</span>
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={addrLabel}
                    onChange={(e) => setAddrLabel(e.target.value)}
                    placeholder="লেবেল (যেমন: অফিস)"
                    className="h-10 px-3 rounded-lg border border-[#c8d8e4] text-sm"
                  />
                  <input
                    type="text"
                    value={addrArea}
                    onChange={(e) => setAddrArea(e.target.value)}
                    placeholder="এলাকা"
                    className="h-10 px-3 rounded-lg border border-[#c8d8e4] text-sm"
                  />
                </div>
                <input
                  type="text"
                  value={addrStreet}
                  onChange={(e) => setAddrStreet(e.target.value)}
                  placeholder="বিস্তারিত ঠিকানা"
                  className="w-full h-10 px-3 rounded-lg border border-[#c8d8e4] text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#2b6777] text-white text-xs font-semibold cursor-pointer"
                >
                  ঠিকানা সংরক্ষণ করুন
                </button>
              </form>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="bg-white rounded-2xl border border-[#c8d8e4] p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#182b32] pb-3 border-b border-[#f2f2f2]">
                অ্যাকাউন্ট সেটিংস (ডেমো)
              </h2>
              <p className="text-sm text-[#526870]">
                এই ড্যাশবোর্ডের সমস্ত তথ্য শুধুমাত্র আপনার ব্রাউজারের LocalStorage-এ প্রদর্শনের জন্য সংরক্ষিত রয়েছে।
              </p>
              <button
                type="button"
                onClick={() => {
                  logoutDemo();
                  navigate('/');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#2b6777] text-white text-sm font-semibold cursor-pointer"
              >
                অ্যাকাউন্ট থেকে লগআউট করুন
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const OrderHistoryPage: React.FC = () => {
  const { orders } = useStore();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumb items={[{ label: 'ড্যাশবোর্ড', to: '/dashboard' }, { label: 'অর্ডার ইতিহাস' }]} />
      <h1 className="text-2xl sm:text-3xl font-bold text-[#182b32] mb-6">অর্ডার ইতিহাস (ডেমো)</h1>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#c8d8e4] p-10 text-center">
          <p className="text-sm text-[#526870]">এখনো কোনো ডেমো অর্ডার করা হয়নি।</p>
          <Link to="/books" className="mt-4 inline-block px-5 py-2.5 rounded-xl bg-[#2b6777] text-white text-sm font-semibold">
            বই কিনুন
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-[#c8d8e4] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <p className="text-base font-bold text-[#2b6777] font-en">{order.orderNumber}</p>
                <p className="text-xs text-[#526870] mt-0.5">{order.createdAt}</p>
                <p className="text-xs text-[#182b32] mt-1">
                  আইটেম: {order.items.length}টি · পেমেন্ট: <span className="font-en">{order.paymentMethod}</span>
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs font-semibold text-[#52ab98]">{order.status}</span>
                <span className="text-base font-bold text-[#182b32] font-en tabular-nums">
                  {formatBDT(order.grandTotal)}
                </span>
                <Link
                  to={`/orders/${order.id}`}
                  className="px-4 py-2 rounded-xl bg-[#2b6777] text-white text-xs font-semibold hover:bg-[#1e4b57]"
                >
                  বিস্তারিত
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const OrderDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { orders } = useStore();
  const order = orders.find((o) => o.id === id || o.orderNumber === id);

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-[#182b32]">অর্ডার পাওয়া যায়নি</h1>
        <Link to="/orders" className="mt-4 inline-block px-5 py-2.5 rounded-xl bg-[#2b6777] text-white text-sm font-semibold">
          অর্ডার ইতিহাসে ফিরুন
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumb
        items={[
          { label: 'অর্ডার ইতিহাস', to: '/orders' },
          { label: order.orderNumber },
        ]}
      />

      <div className="bg-white rounded-2xl border border-[#c8d8e4] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#f2f2f2]">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#182b32] font-en">
              অর্ডার #{order.orderNumber}
            </h1>
            <p className="text-xs text-[#526870] mt-1">তারিখ: {order.createdAt}</p>
          </div>
          <span className="px-3.5 py-1.5 rounded-xl bg-[#c8d8e4]/45 text-xs font-bold text-[#2b6777]">
            {order.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#f2f2f2] p-4 rounded-xl">
          <div>
            <p className="text-xs font-bold text-[#2b6777] mb-1">গ্রাহক ও ডেলিভারি তথ্য</p>
            <p className="font-semibold">{order.customerName}</p>
            <p className="text-xs text-[#526870] font-en">{order.phone} · {order.email}</p>
            <p className="text-xs text-[#182b32] mt-1">
              {order.streetAddress}, {order.area}, {order.district}, {order.division}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-[#2b6777] mb-1">পেমেন্ট তথ্য</p>
            <p className="font-semibold font-en">{order.paymentMethod}</p>
            <p className="text-xs text-[#526870] mt-1">ফ্রন্টএন্ড ডেমো অর্ডার কনফার্মেশন</p>
          </div>
        </div>

        <div>
          <h2 className="text-base font-bold text-[#182b32] mb-3">অর্ডারকৃত বইসমূহ</h2>
          <div className="divide-y divide-[#f2f2f2] border border-[#f2f2f2] rounded-xl">
            {order.items.map((item) => (
              <div key={item.bookId} className="p-3.5 flex items-center justify-between gap-4 text-sm">
                <div>
                  <Link to={`/books/${item.bookId}`} className="font-semibold text-[#182b32] hover:text-[#2b6777]">
                    {item.title}
                  </Link>
                  <p className="text-xs text-[#526870]">
                    {item.authorName} · পরিমাণ: {item.quantity}
                  </p>
                </div>
                <span className="font-bold text-[#2b6777] font-en tabular-nums">
                  {formatBDT(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <dl className="pt-4 border-t border-[#f2f2f2] space-y-2 text-sm max-w-xs ml-auto">
          <div className="flex justify-between">
            <dt className="text-[#526870]">সাবটোটাল</dt>
            <dd className="font-semibold font-en tabular-nums">{formatBDT(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#526870]">ডেলিভারি চার্জ</dt>
            <dd className="font-semibold font-en tabular-nums">
              {order.deliveryCharge === 0 ? 'ফ্রি' : formatBDT(order.deliveryCharge)}
            </dd>
          </div>
          <div className="flex justify-between pt-2 border-t border-[#f2f2f2] text-base font-bold text-[#2b6777]">
            <dt>সর্বমোট</dt>
            <dd className="font-en tabular-nums">{formatBDT(order.grandTotal)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
};
