import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, CheckCircle2, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Breadcrumb } from '../components/Common/Breadcrumb';

export const LoginPage: React.FC = () => {
  const { loginDemo } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('reader@boipoka.demo');
  const [password, setPassword] = useState('demo1234');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('ইমেইল এবং পাসওয়ার্ড দিন।');
      return;
    }
    loginDemo(email.trim());
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <Breadcrumb items={[{ label: 'লগইন' }]} />
      <div className="bg-white rounded-2xl border border-[#c8d8e4] p-6 sm:p-8 shadow-xs">
        <h1 className="text-2xl font-bold text-[#182b32]">অ্যাকাউন্টে লগইন করুন</h1>
        <p className="mt-1 text-xs text-[#526870] flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-[#52ab98] shrink-0" />
          <span>এটি একটি ফ্রন্টএন্ড ডেমো লগইন—তথ্য আপনার ব্রাউজারে সংরক্ষিত থাকবে।</span>
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#2b6777] mb-1">ইমেইল</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#526870] absolute left-3.5 top-3.5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#c8d8e4] text-sm font-en focus:outline-none focus:border-[#2b6777]"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-[#2b6777]">পাসওয়ার্ড</label>
              <Link to="/forgot-password" className="text-xs text-[#52ab98] hover:underline">
                পাসওয়ার্ড ভুলে গেছেন?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#526870] absolute left-3.5 top-3.5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#c8d8e4] text-sm font-en focus:outline-none focus:border-[#2b6777]"
              />
            </div>
          </div>

          {error && <p className="text-xs text-[#2b6777] font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#2b6777] hover:bg-[#1e4b57] text-white text-sm font-bold transition-colors cursor-pointer"
          >
            লগইন করুন (ডেমো)
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-[#526870]">
          নতুন পাঠক?{' '}
          <Link to="/register" className="font-bold text-[#2b6777] hover:underline">
            অ্যাকাউন্ট তৈরি করুন
          </Link>
        </p>
      </div>
    </div>
  );
};

export const RegisterPage: React.FC = () => {
  const { registerDemo } = useStore();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || password.length < 6) {
      setError('সকল তথ্য সঠিকভাবে পূরণ করুন (পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে)।');
      return;
    }
    registerDemo(name.trim(), email.trim(), phone.trim());
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <Breadcrumb items={[{ label: 'নিবন্ধন' }]} />
      <div className="bg-white rounded-2xl border border-[#c8d8e4] p-6 sm:p-8 shadow-xs">
        <h1 className="text-2xl font-bold text-[#182b32]">নতুন অ্যাকাউন্ট খুলুন</h1>
        <p className="mt-1 text-xs text-[#526870]">
          ফ্রন্টএন্ড ডেমো রেজিস্ট্রেশন — অর্ডার ট্র্যাক ও উইশলিস্ট সংরক্ষণ করুন।
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#2b6777] mb-1">পূর্ণ নাম</label>
            <div className="relative">
              <User className="w-4 h-4 text-[#526870] absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="আপনার নাম"
                className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#c8d8e4] text-sm focus:outline-none focus:border-[#2b6777]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2b6777] mb-1">মোবাইল নম্বর</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#526870] absolute left-3.5 top-3.5" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01711000000"
                className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#c8d8e4] text-sm font-en focus:outline-none focus:border-[#2b6777]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2b6777] mb-1">ইমেইল</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#526870] absolute left-3.5 top-3.5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#c8d8e4] text-sm font-en focus:outline-none focus:border-[#2b6777]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2b6777] mb-1">পাসওয়ার্ড</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#526870] absolute left-3.5 top-3.5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="কমপক্ষে ৬ অক্ষর"
                className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#c8d8e4] text-sm focus:outline-none focus:border-[#2b6777]"
              />
            </div>
          </div>

          {error && <p className="text-xs text-[#2b6777] font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-[#2b6777] hover:bg-[#1e4b57] text-white text-sm font-bold transition-colors cursor-pointer"
          >
            নিবন্ধন সম্পন্ন করুন (ডেমো)
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-[#526870]">
          ইতিমধ্যে অ্যাকাউন্ট আছে?{' '}
          <Link to="/login" className="font-bold text-[#2b6777] hover:underline">
            লগইন করুন
          </Link>
        </p>
      </div>
    </div>
  );
};

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <Breadcrumb items={[{ label: 'লগইন', to: '/login' }, { label: 'পাসওয়ার্ড পুনরুদ্ধার' }]} />
      <div className="bg-white rounded-2xl border border-[#c8d8e4] p-6 sm:p-8 shadow-xs">
        <h1 className="text-2xl font-bold text-[#182b32]">পাসওয়ার্ড রিসেট করুন</h1>
        <p className="mt-1 text-sm text-[#526870]">
          আপনার নিবন্ধিত ইমেইল ঠিকানা দিলে পাসওয়ার্ড রিসেট নির্দেশনা দেখানো হবে (ডেমো)।
        </p>

        {sent ? (
          <div className="mt-6 p-4 rounded-xl bg-[#c8d8e4]/40 border border-[#52ab98] text-sm text-[#182b32] space-y-2">
            <div className="flex items-center gap-2 font-bold text-[#2b6777]">
              <CheckCircle2 className="w-5 h-5 text-[#52ab98]" />
              <span>রিসেট লিংক পাঠানো হয়েছে (ডেমো)</span>
            </div>
            <p className="text-xs text-[#526870]">
              “{email}” ঠিকানায় একটি ডেমো রিসেট বার্তা প্রেরণ করা হয়েছে।
            </p>
            <Link to="/login" className="inline-block text-xs font-bold text-[#2b6777] hover:underline pt-1">
              লগইন পেজে ফিরে যান
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#2b6777] mb-1">ইমেইল ঠিকানা</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-11 px-3.5 rounded-xl border border-[#c8d8e4] text-sm font-en focus:outline-none focus:border-[#2b6777]"
              />
            </div>
            <button
              type="submit"
              className="w-full h-11 rounded-xl bg-[#2b6777] hover:bg-[#1e4b57] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              রিসেট লিংক পাঠান
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
