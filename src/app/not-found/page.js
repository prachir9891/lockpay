import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Layers } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="relative overflow-x-clip py-20 lg:py-28">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <div className="rounded-3xl glass-panel p-8 sm:p-12 space-y-6">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">
            <Compass className="h-7 w-7" />
          </div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-300">
            404 · Page Not Found
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            This LockPay Page Doesn’t Exist
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            The link you followed may have moved. Jump back to our home page or explore our distributor and retailer EMI services.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white hover:bg-white/[0.12]"
            >
              <Layers className="h-4 w-4 text-indigo-300" />
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
