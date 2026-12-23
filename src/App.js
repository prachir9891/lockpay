import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './app/page';
import AboutPage from './app/about/page';
import ServicesPage from './app/services/page';
import BlogListPage from './app/blog/page';
import BlogDetailPage from './app/blog/[slug]/page';
import ContactPage from './app/contact/page';
import PrivacyPolicyPage from './app/privacy-policy/page';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, search]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#050914] text-slate-100">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

            {/* Clean aliases for direct navigation */}
            <Route path="/distributors" element={<Navigate to="/services?tab=distributors" replace />} />
            <Route path="/retailers" element={<Navigate to="/services?tab=retailers" replace />} />
            <Route path="/faq" element={<Navigate to="/services?tab=faq" replace />} />
            <Route path="/blogs" element={<Navigate to="/blog" replace />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
