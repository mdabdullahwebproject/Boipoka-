import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '../components/Header/Header';
import { Footer } from '../components/Footer/Footer';
import { QuickViewModal } from '../components/Modal/QuickViewModal';
import { ToastContainer } from '../components/Common/ToastContainer';

export const MainLayout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f2f2f2] text-[#182b32]">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <QuickViewModal />
      <ToastContainer />
    </div>
  );
};
