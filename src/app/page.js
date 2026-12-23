import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Landmark,
  ShieldCheck,
  Smartphone,
  Store,
  TrendingUp,
  Users,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import Tilt3DCard from '../components/Tilt3DCard';
import AnimatedCounter from '../components/AnimatedCounter';
import Workflow3DTimeline from '../components/Workflow3DTimeline';
import BlogCard from '../components/BlogCard';
import { AUDIENCES, BLOG_POSTS, HERO_METRICS } from '../data/platformData';

const AUDIENCE_ICONS = {
  distributors: Building2,
  retailers: Store,
  lenders: Landmark,
  customers: Users,
};

export default function HomePage() {
  const [devicesPerMonth, setDevicesPerMonth] = useState(120);
  const [avgDevicePrice, setAvgDevicePrice] = useState(16000);

  const annualFinancedVolume = devicesPerMonth * 12 * avgDevicePrice;
  const riskProtected = Math.round(annualFinancedVolume * 0.085);
  const hoursSavedMonthly = Math.round(devicesPerMonth * 0.65);

  return (
    <div className="relative overflow-x-clip">
      <HeroSection />

      {/* METRICS BAR */}
      <section className="border-y border-white/[0.08] bg-[#070D1D]/80 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {HERO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 sm:p-5"
            >
              <p className="font-display text-2xl sm:text-4xl font-extrabold text-white">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </p>
              <p className="mt-1.5 text-sm font-semibold text-indigo-300">{metric.label}</p>
              <p className="mt-0.5 text-xs text-slate-400">{metric.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4 AUDIENCES IN 3D CARDS */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400">
              Connected Ecosystem
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
              Built for Every Stakeholder in Smartphone Financing
            </h2>
            <p className="mt-3 text-slate-400">
              From bulk key distribution to transparent buyer reminders, LockPay aligns incentives across the entire credit chain.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {AUDIENCES.map((item, idx) => {
              const Icon = AUDIENCE_ICONS[item.id];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Tilt3DCard className="p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-lg`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-semibold text-slate-300">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm font-medium text-indigo-300">{item.subtitle}</p>
                      <p className="mt-3 text-sm text-slate-300 leading-relaxed">{item.description}</p>

                      <ul className="mt-5 space-y-2.5">
                        {item.highlights.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-white/[0.08]">
                      <Link
                        to={item.ctaPath}
                        className="inline-flex items-center gap-2 text-sm font-bold text-indigo-300 hover:text-white transition-colors"
                      >
                        {item.ctaLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPLETE 5-STEP WORKFLOW */}
      <section className="border-y border-white/[0.08] bg-[#070D1D]/60 py-20 lg:py-24 bg-dot-pattern">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              End-to-End Recovery Flow
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
              From Bulk Key Allocation to Instant Payment Unlock
            </h2>
            <p className="mt-3 text-slate-400">
              Select any stage below to inspect how LockPay turns complex device-locking into an effortless 5-step workflow.
            </p>
          </div>

          <Workflow3DTimeline />
        </div>
      </section>

      {/* INTERACTIVE EMI RECOVERY IMPACT SIMULATOR */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl glass-panel p-6 sm:p-10 lg:p-12 relative overflow-hidden">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 border border-emerald-400/25">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Interactive Portfolio Impact Estimator
                </span>
                <h2 className="font-display text-3xl font-extrabold text-white">
                  Calculate Your Protected EMI Revenue
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Adjust your monthly financed smartphone volume and average selling price to estimate the capital LockPay safeguards across your territory or retail chain.
                </p>

                <div className="space-y-5 pt-2">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-300 font-medium">Financed Smartphones / Month</span>
                      <span className="font-mono font-bold text-indigo-300">{devicesPerMonth} devices</span>
                    </div>
                    <input
                      type="range"
                      aria-label="Financed Smartphones per Month"
                      min={20}
                      max={1000}
                      step={10}
                      value={devicesPerMonth}
                      onChange={(e) => setDevicesPerMonth(Number(e.target.value))}
                      className="w-full accent-indigo-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-300 font-medium">Average Smartphone Price</span>
                      <span className="font-mono font-bold text-indigo-300">
                        ₹{avgDevicePrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <input
                      type="range"
                      aria-label="Average Smartphone Price in Rupees"
                      min={8000}
                      max={45000}
                      step={1000}
                      value={avgDevicePrice}
                      onChange={(e) => setAvgDevicePrice(Number(e.target.value))}
                      className="w-full accent-indigo-500 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
                <Tilt3DCard maxTilt={7} className="p-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Annual Financed Volume
                  </p>
                  <p className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white">
                    ₹{(annualFinancedVolume / 100000).toFixed(1)}L
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Covered by LockPay EMI policies</p>
                </Tilt3DCard>

                <Tilt3DCard maxTilt={7} glowColor="rgba(16,185,129,0.22)" className="p-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-emerald-300">
                    Est. Default Exposure Saved
                  </p>
                  <p className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-emerald-400">
                    ₹{(riskProtected / 100000).toFixed(1)}L
                  </p>
                  <p className="mt-1 text-xs text-slate-400">~8.5% high-risk EMI slippage prevented</p>
                </Tilt3DCard>

                <Tilt3DCard maxTilt={7} className="p-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Manual Follow-Up Saved
                  </p>
                  <p className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-indigo-300">
                    {hoursSavedMonthly} hrs/mo
                  </p>
                  <p className="mt-1 text-xs text-slate-400">Automated reminders &amp; lock triggers</p>
                </Tilt3DCard>

                <Tilt3DCard maxTilt={7} className="p-6 flex flex-col justify-between bg-gradient-to-br from-indigo-600/20 to-blue-600/10">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-indigo-200">
                      Ready to Scale Safely?
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Onboard your store or distributor network today.
                    </p>
                  </div>
                  <Link
                    to="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-indigo-200"
                  >
                    Request Custom Pricing <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Tilt3DCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED KNOWLEDGE GUIDES */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400">
                Knowledge &amp; Support Hub
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
                Latest Guides for Partners
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-300 hover:text-white"
            >
              View All Articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {BLOG_POSTS.slice(0, 2).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-blue-600/25 via-indigo-600/25 to-violet-600/25 border border-indigo-400/25 p-8 sm:p-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 mb-4">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
              Transform EMI Recovery From Manual Chasing to Predictable Automation
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-slate-300">
              Speak with our Bengaluru partner desk for bulk distributor key bundles, retail store activation kits, or NBFC API integration.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl transition hover:scale-[1.03]"
              >
                <Smartphone className="h-4 w-4 text-indigo-600" />
                Book a Live Demo
              </Link>
              <Link
                to="/services?tab=faq"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/[0.12]"
              >
                Browse FAQs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
