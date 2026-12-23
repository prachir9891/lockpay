import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Phone3DShowcase from './Phone3DShowcase';

export default function HeroSection() {
  return (
    <section className="relative bg-grid-pattern pt-10 pb-20 lg:pt-16 lg:pb-24">
      <div className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-blue-600/20 blur-[140px]" />
      <div className="pointer-events-none absolute top-20 right-1/6 h-[420px] w-[420px] rounded-full bg-indigo-600/15 blur-[140px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold text-indigo-300">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            Built for India’s Financed Smartphone Ecosystem
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
            Sell Smartphones on EMI.{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-300 bg-clip-text text-transparent">
              Eliminate Default Risk.
            </span>
          </h1>

          <p className="max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed">
            <strong className="text-white">LockPay</strong> — <em>Lock Your Device • Secure Your EMI</em> — connects distributors, mobile retailers, and NBFC lenders into one automated device-locking network, accelerating EMI recoveries without manual chasing.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              to="/services?tab=distributors"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_32px_rgba(59,130,246,0.4)] transition-all hover:scale-[1.03]"
            >
              Explore LockPay Services
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services?tab=retailers"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/[0.1]"
            >
              Retailer 45s Activation
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-white/[0.08] max-w-lg">
            <div>
              <p className="text-[11px] sm:text-xs text-slate-400">Activation Speed</p>
              <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-white">&lt; 60 Sec</p>
            </div>
            <div>
              <p className="text-[11px] sm:text-xs text-slate-400">Unlock Latency</p>
              <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-emerald-400">Instant UPI</p>
            </div>
            <div>
              <p className="text-[11px] sm:text-xs text-slate-400">OS Control</p>
              <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-indigo-300">Policy-Level</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-6"
        >
          <Phone3DShowcase />
        </motion.div>
      </div>
    </section>
  );
}
