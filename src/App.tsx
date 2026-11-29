/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { AllBooksPage } from './pages/AllBooksPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryDetailsPage } from './pages/CategoryDetailsPage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { BookDetailsPage } from './pages/BookDetailsPage';
import { AuthorListingPage, AuthorDetailsPage } from './pages/AuthorsPages';
import { PublisherListingPage, PublisherDetailsPage } from './pages/PublishersPages';
import { CartPage } from './pages/CartPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LoginPage, RegisterPage, ForgotPasswordPage } from './pages/AuthPages';
import { UserDashboardPage, OrderHistoryPage, OrderDetailsPage } from './pages/DashboardPages';
import {
  AboutPage,
  ContactPage,
  FaqPage,
  PrivacyPolicyPage,
  TermsPage,
  ShippingPolicyPage,
  ReturnPolicyPage,
} from './pages/InfoPolicyPages';
import { FlashSalePage, NewArrivalsPage, BestSellersPage } from './pages/CollectionPages';

function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <p className="text-5xl font-bold text-[#2b6777] font-en">404</p>
      <h1 className="mt-3 text-2xl font-bold text-[#182b32]">পৃষ্ঠাটি পাওয়া যায়নি</h1>
      <p className="mt-2 text-sm text-[#526870]">
        আপনি যে লিংকে প্রবেশ করেছেন তা বর্তমানে উপলব্ধ নয়।
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          to="/"
          className="px-5 py-2.5 rounded-xl bg-[#2b6777] text-white text-sm font-semibold hover:bg-[#1e4b57]"
        >
          হোমপেজে ফিরুন
        </Link>
        <Link
          to="/books"
          className="px-5 py-2.5 rounded-xl border border-[#c8d8e4] text-[#2b6777] text-sm font-semibold hover:bg-white"
        >
          সকল বই দেখুন
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/books" element={<AllBooksPage />} />
            <Route path="/books/:id" element={<BookDetailsPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/categories/:slug" element={<CategoryDetailsPage />} />
            <Route path="/search" element={<SearchResultsPage />} />
            <Route path="/authors" element={<AuthorListingPage />} />
            <Route path="/authors/:id" element={<AuthorDetailsPage />} />
            <Route path="/publishers" element={<PublisherListingPage />} />
            <Route path="/publishers/:id" element={<PublisherDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/dashboard" element={<UserDashboardPage />} />
            <Route path="/orders" element={<OrderHistoryPage />} />
            <Route path="/orders/:id" element={<OrderDetailsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
            <Route path="/return-policy" element={<ReturnPolicyPage />} />
            <Route path="/flash-sale" element={<FlashSalePage />} />
            <Route path="/new-arrivals" element={<NewArrivalsPage />} />
            <Route path="/best-sellers" element={<BestSellersPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}
