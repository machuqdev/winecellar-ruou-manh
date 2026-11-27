import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWidgets } from './components/FloatingWidgets';
import { ModalsAndDrawers } from './components/ModalsAndDrawers';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { AdminPage } from './pages/AdminPage';
import {
  ContactPage,
  CorporateGiftsPage,
  KnowledgePage,
  ProducersPage,
} from './pages/InfoPages';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white text-[#2d2b2b]">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/ruou-manh-cao-cap" element={<CatalogPage />} />
              <Route path="/san-pham/:slug" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/nha-san-xuat" element={<ProducersPage />} />
              <Route path="/qua-tang-doanh-nghiep" element={<CorporateGiftsPage />} />
              <Route path="/kien-thuc" element={<KnowledgePage />} />
              <Route path="/lien-he" element={<ContactPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/ruou-manh-cao-cap" replace />} />
            </Routes>
          </div>
          <Footer />
          <FloatingWidgets />
          <ModalsAndDrawers />
        </div>
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
