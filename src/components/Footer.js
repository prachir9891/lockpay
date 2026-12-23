import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import LockPayLogo from './LockPayLogo';
import { SITE_INFO } from '../data/platformData';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#040711] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="inline-block transition-transform duration-300 hover:scale-[1.02]">
              <LockPayLogo size="lg" showTagline />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Powering India’s financed smartphone ecosystem with automated EMI reminders, policy-level locking, and instant payment-triggered unlocks.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300">
                Android Enterprise Ready
              </span>
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300">
                Zero-Touch Provisioning
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-white">Navigation</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Us &amp; Leadership
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-white transition-colors">
                  Services (Distributors &amp; Retailers)
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-slate-400 hover:text-white transition-colors">
                  Blog &amp; Knowledge Hub
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/services?tab=distributors" className="text-slate-400 hover:text-white transition-colors">
                  Bulk Key Allocation
                </Link>
              </li>
              <li>
                <Link to="/services?tab=retailers" className="text-slate-400 hover:text-white transition-colors">
                  45s Store Activation
                </Link>
              </li>
              <li>
                <Link to="/services?tab=faq" className="text-slate-400 hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Partner Onboarding Desk
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-slate-400 hover:text-white transition-colors">
                  Privacy Policy &amp; Data Trust
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-white">Bengaluru Headquarters</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <span>
                  {SITE_INFO.hq.addressLine1}
                  <br />
                  {SITE_INFO.hq.addressLine2}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <div className="flex flex-col space-y-1">
                  <a
                    href={`tel:${SITE_INFO.hq.phone.replace(/\s+/g, '')}`}
                    className="hover:text-white transition-colors"
                  >
                    {SITE_INFO.hq.phone}
                  </a>
                  <a
                    href={`tel:${SITE_INFO.hq.secondaryPhone.replace(/\s+/g, '')}`}
                    className="hover:text-white transition-colors"
                  >
                    {SITE_INFO.hq.secondaryPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-indigo-400" />
                <a
                  href={`mailto:${SITE_INFO.hq.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_INFO.hq.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} LockPay. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="text-slate-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>LockPay · Bengaluru, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
