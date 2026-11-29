import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Banknote, Smartphone, CreditCard, ShieldAlert, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getBookById } from '../data/books';
import { authors } from '../data/authors';
import { bangladeshLocations } from '../data/locations';
import { calculateDeliveryCharge, formatBDT } from '../utils/formatters';
import { Breadcrumb } from '../components/Common/Breadcrumb';
import { Order } from '../types';

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal, cartSavings, user, placeDemoOrder } = useStore();

  const divisions = Object.keys(bangladeshLocations);
  const defaultDivision = 'ঢাকা';
  const defaultDistrict = Object.keys(bangladeshLocations[defaultDivision])[0];
  const defaultArea = bangladeshLocations[defaultDivision][defaultDistrict][0];

  const [fullName, setFullName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [division, setDivision] = useState(defaultDivision);
  const [district, setDistrict] = useState(defaultDistrict);
  const [area, setArea] = useState(defaultArea);
  const [streetAddress, setStreetAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'bKash' | 'Nagad' | 'Card Payment'>(
    'Cash on Delivery'
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const cartDetails = cart
    .map((item) => {
      const book = getBookById(item.bookId);
      if (!book) return null;
      const author = authors.find((a) => a.id === book.authorId);
      return { item, book, author };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const hasFreeDeliveryBook = cartDetails.some((d) => d.book.collections.includes('freeDelivery'));
  const deliveryCharge = calculateDeliveryCharge(cartSubtotal, hasFreeDeliveryBook, division);
  const grandTotal = cartSubtotal + deliveryCharge;

  const districtsForDivision = Object.keys(bangladeshLocations[division] || {});
  const areasForDistrict = bangladeshLocations[division]?.[district] || [];

  const handleDivisionChange = (newDiv: string) => {
    setDivision(newDiv);
    const firstDist = Object.keys(bangladeshLocations[newDiv])[0];
    setDistrict(firstDist);
    setArea(bangladeshLocations[newDiv][firstDist][0]);
  };

  const handleDistrictChange = (newDist: string) => {
    setDistrict(newDist);
    setArea(bangladeshLocations[division][newDist][0]);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'পূর্ণ নাম লিখুন।';
    if (!/^01[3-9]\d{8}$/.test(phone.trim())) {
      newErrors.phone = 'সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01711000000)।';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'সঠিক ইমেইল ঠিকানা লিখুন।';
    }
    if (!streetAddress.trim() || streetAddress.trim().length < 8) {
      newErrors.streetAddress = 'বিস্তারিত বাসা/রোড ঠিকানা লিখুন।';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || cartDetails.length === 0) return;

    const order = placeDemoOrder({
      customerName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      division,
      district,
      area,
      streetAddress: streetAddress.trim(),
      paymentMethod,
      items: cartDetails.map(({ item, book, author }) => ({
        bookId: book.id,
        title: book.title,
        authorName: author?.name ?? '',
        coverImage: book.coverImage,
        price: book.price,
        quantity: item.quantity,
      })),
      subtotal: cartSubtotal,
      discountTotal: cartSavings,
      deliveryCharge,
      grandTotal,
    });
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-white rounded-2xl border border-[#52ab98] p-6 sm:p-10 shadow-sm">
          <div className="text-center">
            <CheckCircle2 className="w-16 h-16 text-[#52ab98] mx-auto" />
            <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-[#182b32]">
              অর্ডার সফলভাবে সম্পন্ন হয়েছে! (ডেমো)
            </h1>
            <p className="mt-2 text-sm text-[#526870]">
              অর্ডার নম্বর:{' '}
              <strong className="font-en text-[#2b6777]">{confirmedOrder.orderNumber}</strong>
            </p>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-[#f2f2f2] border border-[#c8d8e4] text-xs sm:text-sm space-y-1.5">
            <p>
              <strong>গ্রাহক:</strong> {confirmedOrder.customerName} ({confirmedOrder.phone})
            </p>
            <p>
              <strong>ডেলিভারি ঠিকানা:</strong> {confirmedOrder.streetAddress}, {confirmedOrder.area},{' '}
              {confirmedOrder.district}, {confirmedOrder.division}
            </p>
            <p>
              <strong>পেমেন্ট মাধ্যম (ডেমো):</strong>{' '}
              <span className="font-en">{confirmedOrder.paymentMethod}</span>
            </p>
            <p>
              <strong>সর্বমোট বিল:</strong>{' '}
              <span className="font-en font-bold text-[#2b6777]">
                {formatBDT(confirmedOrder.grandTotal)}
              </span>
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to={`/orders/${confirmedOrder.id}`}
              className="px-5 py-2.5 rounded-xl bg-[#2b6777] text-white text-sm font-semibold hover:bg-[#1e4b57]"
            >
              অর্ডার বিবরণ দেখুন
            </Link>
            <Link
              to="/books"
              className="px-5 py-2.5 rounded-xl border border-[#c8d8e4] text-[#2b6777] text-sm font-semibold hover:bg-[#f2f2f2]"
            >
              আরও বই দেখুন
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Breadcrumb items={[{ label: 'কার্ট', to: '/cart' }, { label: 'চেকআউট' }]} />

      <h1 className="text-2xl sm:text-3xl font-bold text-[#182b32] mb-6">অর্ডার চেকআউট</h1>

      {cartDetails.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#c8d8e4] p-10 text-center">
          <p className="text-base text-[#526870]">চেকআউট করার জন্য কার্টে কমপক্ষে একটি বই যোগ করুন।</p>
          <Link
            to="/books"
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2b6777] text-white text-sm font-semibold"
          >
            <span>সকল বই দেখুন</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Customer Information */}
            <div className="bg-white rounded-2xl border border-[#c8d8e4]/80 p-6">
              <h2 className="text-lg font-bold text-[#182b32] pb-3 border-b border-[#f2f2f2]">
                ১. গ্রাহকের তথ্য
              </h2>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#2b6777] mb-1">পূর্ণ নাম *</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="আপনার নাম লিখুন"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#c8d8e4] text-sm focus:outline-none focus:border-[#2b6777]"
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-[#2b6777]">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2b6777] mb-1">
                    মোবাইল নম্বর *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01711000000"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#c8d8e4] text-sm font-en focus:outline-none focus:border-[#2b6777]"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-[#2b6777]">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2b6777] mb-1">ইমেইল *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#c8d8e4] text-sm font-en focus:outline-none focus:border-[#2b6777]"
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#2b6777]">{errors.email}</p>}
                </div>
              </div>
            </div>

            {/* Delivery Information */}
            <div className="bg-white rounded-2xl border border-[#c8d8e4]/80 p-6">
              <h2 className="text-lg font-bold text-[#182b32] pb-3 border-b border-[#f2f2f2]">
                ২. ডেলিভারি ঠিকানা
              </h2>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2b6777] mb-1">বিভাগ</label>
                  <select
                    value={division}
                    onChange={(e) => handleDivisionChange(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-[#c8d8e4] bg-white text-sm focus:outline-none focus:border-[#2b6777]"
                  >
                    {divisions.map((div) => (
                      <option key={div} value={div}>
                        {div}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2b6777] mb-1">জেলা</label>
                  <select
                    value={district}
                    onChange={(e) => handleDistrictChange(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-[#c8d8e4] bg-white text-sm focus:outline-none focus:border-[#2b6777]"
                  >
                    {districtsForDivision.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2b6777] mb-1">এলাকা / থানা</label>
                  <select
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-[#c8d8e4] bg-white text-sm focus:outline-none focus:border-[#2b6777]"
                  >
                    {areasForDistrict.map((ar) => (
                      <option key={ar} value={ar}>
                        {ar}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-[#2b6777] mb-1">
                    বিস্তারিত ঠিকানা (বাসা, রোড, ফ্ল্যাট নম্বর) *
                  </label>
                  <textarea
                    rows={2}
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="উদাহরণ: বাসা ১২, রোড ৪, ব্লক বি..."
                    className="w-full p-3 rounded-xl border border-[#c8d8e4] text-sm focus:outline-none focus:border-[#2b6777]"
                  />
                  {errors.streetAddress && (
                    <p className="mt-1 text-xs text-[#2b6777]">{errors.streetAddress}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Method UI (Frontend Demo Only) */}
            <div className="bg-white rounded-2xl border border-[#c8d8e4]/80 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#f2f2f2]">
                <h2 className="text-lg font-bold text-[#182b32]">৩. পেমেন্ট মাধ্যম (ডেমো অপশন)</h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#526870]">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#52ab98]" />
                  <span>কোনো আসল লেনদেন হবে না</span>
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'Cash on Delivery', label: 'ক্যাশ অন ডেলিভারি (COD)', icon: Banknote },
                  { id: 'bKash', label: 'বিকাশ (bKash Demo)', icon: Smartphone },
                  { id: 'Nagad', label: 'নগদ (Nagad Demo)', icon: Smartphone },
                  { id: 'Card Payment', label: 'কার্ড পেমেন্ট (Visa/Mastercard Demo)', icon: CreditCard },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#c8d8e4]/35 border-[#2b6777] text-[#182b32]'
                          : 'bg-white border-[#c8d8e4] text-[#526870] hover:border-[#2b6777]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={active}
                        onChange={() =>
                          setPaymentMethod(
                            opt.id as 'Cash on Delivery' | 'bKash' | 'Nagad' | 'Card Payment'
                          )
                        }
                        className="accent-[#2b6777]"
                      />
                      <Icon className="w-4 h-4 text-[#2b6777] shrink-0" />
                      <span className="text-xs sm:text-sm font-semibold">{opt.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-[#c8d8e4] p-6 sticky top-28">
              <h2 className="text-lg font-bold text-[#182b32] pb-3 border-b border-[#f2f2f2]">
                অর্ডার সামারি ({cartDetails.length}টি আইটেম)
              </h2>

              <ul className="mt-4 divide-y divide-[#f2f2f2] max-h-72 overflow-y-auto pr-1">
                {cartDetails.map(({ item, book }) => (
                  <li key={book.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-semibold text-[#182b32] truncate">{book.title}</p>
                      <p className="text-xs text-[#526870] font-en tabular-nums">
                        {item.quantity} × {formatBDT(book.price)}
                      </p>
                    </div>
                    <span className="font-bold text-[#2b6777] font-en tabular-nums shrink-0">
                      {formatBDT(book.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="mt-4 pt-4 border-t border-[#f2f2f2] space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#526870]">সাবটোটাল</dt>
                  <dd className="font-semibold font-en tabular-nums">{formatBDT(cartSubtotal)}</dd>
                </div>
                {cartSavings > 0 && (
                  <div className="flex justify-between text-[#52ab98]">
                    <dt>সাশ্রয়</dt>
                    <dd className="font-semibold font-en tabular-nums">-{formatBDT(cartSavings)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#526870]">ডেলিভারি চার্জ ({division})</dt>
                  <dd className="font-semibold font-en tabular-nums">
                    {deliveryCharge === 0 ? 'ফ্রি' : formatBDT(deliveryCharge)}
                  </dd>
                </div>
                <div className="pt-3 border-t border-[#f2f2f2] flex justify-between items-baseline">
                  <dt className="text-base font-bold text-[#182b32]">সর্বমোট</dt>
                  <dd className="text-xl font-bold text-[#2b6777] font-en tabular-nums">
                    {formatBDT(grandTotal)}
                  </dd>
                </div>
              </dl>

              <button
                type="submit"
                className="mt-6 w-full py-3.5 px-5 rounded-xl bg-[#2b6777] hover:bg-[#1e4b57] text-white text-sm sm:text-base font-bold transition-colors cursor-pointer"
              >
                অর্ডার নিশ্চিত করুন (ডেমো)
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
