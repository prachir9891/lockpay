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
import NotFoundPage from './app/not-found/page';

const ROUTE_TITLES = {
  '/': 'LockPay — Lock Your Device • Secure Your EMI',
  '/about': 'About LockPay — Leadership & Retail Relationship Team',
  '/services': 'LockPay Services — Distributors, Retailers & FAQs',
  '/blog': 'LockPay Insights — Retail & EMI Protection Playbooks',
  '/contact': 'Contact LockPay — Bengaluru Partner & Support Desk',
  '/privacy-policy': 'Privacy Policy — LockPay Personal Data Firewall',
};

function ScrollAndTitleManager() {
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    const matchedTitle =
      ROUTE_TITLES[pathname] ||
      (pathname.startsWith('/blog/')
        ? 'LockPay Insights — Partner Guide'
        : 'LockPay — Lock Your Device • Secure Your EMI');
    document.title = matchedTitle;

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, search, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollAndTitleManager />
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
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
