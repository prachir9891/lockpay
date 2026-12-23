import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BellRing,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  KeyRound,
  Layers,
  Map,
  QrCode,
  RefreshCw,
  Search,
  Send,
  Shield,
  Smartphone,
  Store,
  Unlock,
} from 'lucide-react';
import Tilt3DCard from '../../components/Tilt3DCard';
import Workflow3DTimeline from '../../components/Workflow3DTimeline';
import { FAQ_ITEMS } from '../../data/platformData';

const SERVICE_TABS = [
  { id: 'overview', label: 'Complete Workflow' },
  { id: 'distributors', label: 'For Distributors' },
  { id: 'retailers', label: 'For Retailers' },
  { id: 'faq', label: 'FAQs & Compliance' },
];

const INITIAL_LEDGER = [
  { store: 'Sri Balaji Mobiles · Bengaluru', keys: 250, active: 218 },
  { store: 'Deccan Digital Hub · Mysuru', keys: 150, active: 132 },
  { store: 'Kaveri Telecom · Hubballi', keys: 100, active: 89 },
];

const ACTIVATION_STEPS = [
  {
    step: '1',
    title: 'Scan Store QR at Boot',
    time: '00:12 sec',
    detail: 'Tap 6 times on the welcome screen or open the LockPay Retailer App and scan the store’s Zero-Touch QR.',
  },
  {
    step: '2',
    title: 'Bind IMEI & EMI Plan',
    time: '00:28 sec',
    detail: 'Verify auto-fetched IMEI, enter customer mobile number, down payment, and monthly EMI date.',
  },
  {
    step: '3',
    title: 'Handover Protected Device',
    time: '00:45 sec',
    detail: 'LockPay policy activates silently. Automated alerts and lock/unlock rules run on autopilot.',
  },
];

const FAQ_CATS = ['All', 'Distributors', 'Mobile Retailers', 'Lenders & NBFCs', 'End Customers'];

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'overview';
  const [activeTab, setActiveTab] = useState(
    SERVICE_TABS.some((t) => t.id === initialTab) ? initialTab : 'overview'
  );

  useEffect(() => {
    const t = searchParams.get('tab');
    if (t && SERVICE_TABS.some((item) => item.id === t)) {
      setActiveTab(t);
    }
  }, [searchParams]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchParams(tabId === 'overview' ? {} : { tab: tabId });
  };

  // Distributor Simulator State
  const [walletBalance, setWalletBalance] = useState(2500);
  const [targetStore, setTargetStore] = useState(INITIAL_LEDGER[0].store);
  const [packSize, setPackSize] = useState(100);
  const [ledger, setLedger] = useState(INITIAL_LEDGER);
  const [toast, setToast] = useState('');

  const handleAllocate = () => {
    if (walletBalance < packSize) {
      setToast('Insufficient master wallet keys for this simulation.');
      return;
    }
    setWalletBalance((prev) => prev - packSize);
    setLedger((prev) =>
      prev.map((row) => (row.store === targetStore ? { ...row, keys: row.keys + packSize } : row))
    );
    setToast(`Transferred ${packSize} LockPay keys to ${targetStore} in 0.4s!`);
  };

  // Retailer Walkthrough State
  const [activeStage, setActiveStage] = useState(0);

  // FAQ State
  const [faqCategory, setFaqCategory] = useState('All');
  const [faqSearch, setFaqSearch] = useState('');
  const [openIndex, setOpenIndex] = useState(0);

  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchCat = faqCategory === 'All' || item.category === faqCategory;
      const q = faqSearch.trim().toLowerCase();
      const matchText =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchText;
    });
  }, [faqCategory, faqSearch]);

  return (
    <div className="relative overflow-x-clip py-14 lg:py-20">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header + Interactive Service Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-300">
              <Layers className="h-3.5 w-3.5" />
              LockPay Platform Services
            </span>
            <h1 className="font-display text-4xl font-extrabold text-white sm:text-5xl">
              Complete EMI Protection Suite
            </h1>
            <p className="text-sm sm:text-base text-slate-300">
              Switch between our core workflow, Distributor Bulk Key Console, Retailer 45-Second Activation, and Partner/Customer FAQs.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 sm:gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5">
            {SERVICE_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative rounded-xl px-3 sm:px-4 py-2 text-xs font-semibold transition cursor-pointer text-center ${
                    active ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="services-tab-pill"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: OVERVIEW WORKFLOW */}
        {activeTab === 'overview' && (
          <div className="space-y-16">
            <Workflow3DTimeline />

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: KeyRound,
                  title: 'Bulk Key Allocation',
                  desc: 'Distribute EMI locking keys across retail counters and sub-dealers in seconds with full audit visibility.',
                  action: () => handleTabChange('distributors'),
                  cta: 'Try Distributor Simulator',
                },
                {
                  icon: QrCode,
                  title: 'Fast Device Activation',
                  desc: 'Zero-touch QR & IMEI onboarding secures financed Android smartphones at checkout in under 60 seconds.',
                  action: () => handleTabChange('retailers'),
                  cta: 'View Checkout Walkthrough',
                },
                {
                  icon: HelpCircle,
                  title: 'Transparent Compliance',
                  desc: 'Automated 3-stage alerts, 112 emergency access, and instant UPI unlocks keep lenders and buyers aligned.',
                  action: () => handleTabChange('faq'),
                  cta: 'Browse Partner & Buyer FAQs',
                },
              ].map((card) => (
                <Tilt3DCard key={card.title} className="p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300 border border-indigo-400/20">
                      <card.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">{card.title}</h3>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed">{card.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={card.action}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-300 hover:text-white cursor-pointer"
                  >
                    {card.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: FOR DISTRIBUTORS */}
        {activeTab === 'distributors' && (
          <div className="space-y-16">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-300">
                  <Layers className="h-3.5 w-3.5" />
                  For Distributors &amp; Super-Stockists
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                  Allocate Locking Keys Across Your Entire Retail Network in Seconds.
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Purchase LockPay keys in bulk, transfer instantly to sub-dealers or retail stores, recall unused keys, and monitor territory recovery rates in real time.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg"
                >
                  Request Distributor Margin Sheet
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="lg:col-span-6">
                <Tilt3DCard maxTilt={6} className="p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-blue-300">
                        Distributor Key Wallet Simulator
                      </p>
                      <h3 className="font-display text-lg font-bold text-white">Instant Bulk Key Transfer</h3>
                    </div>
                    <div className="rounded-xl bg-blue-500/15 border border-blue-400/30 px-3.5 py-2 text-right">
                      <p className="text-[10px] uppercase text-blue-200">Master Wallet</p>
                      <p className="font-mono text-lg font-extrabold text-white">
                        {walletBalance.toLocaleString('en-IN')} Keys
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Select Retail Partner
                      </label>
                      <select
                        value={targetStore}
                        onChange={(e) => setTargetStore(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-2.5 text-xs text-white focus:border-indigo-400 focus:outline-none"
                      >
                        {ledger.map((row) => (
                          <option key={row.store} value={row.store}>
                            {row.store}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Bundle Size
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[50, 100, 250].map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setPackSize(size)}
                            className={`rounded-xl py-2 text-xs font-bold border transition cursor-pointer ${
                              packSize === size
                                ? 'bg-indigo-600 border-indigo-400 text-white'
                                : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]'
                            }`}
                          >
                            +{size}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAllocate}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 py-3 text-sm font-bold text-white shadow-lg hover:brightness-110 transition cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Allocate {packSize} Keys Now
                  </button>

                  {toast && (
                    <p className="rounded-xl bg-emerald-500/15 border border-emerald-400/30 px-3.5 py-2 text-xs font-medium text-emerald-300">
                      {toast}
                    </p>
                  )}

                  <div className="space-y-2 pt-1">
                    {ledger.map((row) => (
                      <div
                        key={row.store}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-2.5 text-xs"
                      >
                        <span className="font-medium text-slate-200">{row.store}</span>
                        <div className="flex items-center gap-3 font-mono">
                          <span className="text-indigo-300 font-bold">{row.keys} keys</span>
                          <span className="text-emerald-400">{row.active} active</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Tilt3DCard>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                { icon: KeyRound, title: 'Zero-Leakage Governance', desc: 'Track every issued key from master wallet to IMEI activation with GST-ready logs.' },
                { icon: Map, title: 'Territory Heatmaps', desc: 'Spot high-overdue pincodes early and support retail counters before defaults grow.' },
                { icon: RefreshCw, title: 'Unused Key Recall', desc: 'Reclaim unconsumed keys from inactive counters in one click and re-deploy instantly.' },
                { icon: BarChart3, title: 'Volume Margin Slabs', desc: 'Tiered distributor pricing rewards network expansion with stronger per-key margins.' },
                { icon: Shield, title: 'Multi-Brand Android', desc: 'Supports Samsung, Vivo, Oppo, Xiaomi, Realme, Motorola, and major Android models.' },
                { icon: CheckCircle2, title: 'Dedicated Partner Desk', desc: 'Direct escalation channel with our Bengaluru operations team for rapid onboarding.' },
              ].map((feat) => (
                <Tilt3DCard key={feat.title} className="p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300 border border-blue-400/20">
                    <feat.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{feat.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: FOR RETAILERS */}
        {activeTab === 'retailers' && (
          <div className="space-y-16">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                  <Store className="h-3.5 w-3.5" />
                  For Mobile Retail Stores &amp; Dealers
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                  Close More EMI Sales Without Chasing Late Payments.
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Protect every financed smartphone right at checkout in under a minute. LockPay handles automated alerts, policy locks, and instant UPI unlocks seamlessly.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3 text-sm font-bold text-white shadow-lg"
                >
                  Activate Your Store Today
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="lg:col-span-6">
                <Tilt3DCard maxTilt={7} glowColor="rgba(16, 185, 129, 0.2)" className="p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                        Checkout Activation Walkthrough
                      </p>
                      <h3 className="font-display text-lg font-bold text-white">Under 60 Seconds at Billing</h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 font-mono text-xs font-semibold text-emerald-300 border border-emerald-400/25">
                      <Clock className="h-3.5 w-3.5" />
                      {ACTIVATION_STEPS[activeStage].time}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {ACTIVATION_STEPS.map((item, idx) => {
                      const active = idx === activeStage;
                      return (
                        <button
                          key={item.step}
                          type="button"
                          onClick={() => setActiveStage(idx)}
                          className={`w-full text-left rounded-2xl p-4 border transition cursor-pointer ${
                            active
                              ? 'border-emerald-400/45 bg-emerald-500/15'
                              : 'border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display text-sm font-bold text-white">
                              Step 0{item.step}: {item.title}
                            </span>
                            <span className="font-mono text-[11px] text-emerald-300">{item.time}</span>
                          </div>
                          <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{item.detail}</p>
                        </button>
                      );
                    })}
                  </div>
                </Tilt3DCard>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: QrCode, title: 'Zero-Touch QR Setup', desc: 'Any billing counter staff can enroll a phone in under a minute.' },
                { icon: BellRing, title: 'Zero Awkward Calls', desc: 'Automated on-screen reminders notify buyers politely before due dates.' },
                { icon: Unlock, title: 'Instant UPI Unlock', desc: 'Customers pay via UPI or at your store—access restores in seconds.' },
                { icon: Smartphone, title: 'Higher Monthly Sales', desc: 'Approve local EMI buyers confidently while keeping cashflow protected.' },
              ].map((b) => (
                <Tilt3DCard key={b.title} glowColor="rgba(16,185,129,0.18)" className="p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-400/20">
                    <b.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{b.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{b.desc}</p>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: FAQ */}
        {activeTab === 'faq' && (
          <div className="mx-auto max-w-4xl space-y-8">
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={faqSearch}
                  onChange={(e) => setFaqSearch(e.target.value)}
                  placeholder="Search questions (e.g., unlock, QR activation, emergency calls, bulk keys)..."
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {FAQ_CATS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFaqCategory(cat);
                      setOpenIndex(0);
                    }}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      faqCategory === cat
                        ? 'bg-indigo-600 text-white shadow-lg'
                        : 'bg-white/[0.05] text-slate-300 hover:bg-white/[0.1] border border-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {filteredFaqs.length === 0 ? (
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-8 text-center space-y-3">
                  <p className="font-display text-base font-bold text-white">
                    No matching questions found
                  </p>
                  <p className="text-xs text-slate-400">
                    Try another keyword or clear your category filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFaqSearch('');
                      setFaqCategory('All');
                      setOpenIndex(0);
                    }}
                    className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 cursor-pointer"
                  >
                    Reset FAQ Filters
                  </button>
                </div>
              ) : (
                filteredFaqs.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  return (
                    <div
                      key={item.question}
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.03] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer hover:bg-white/[0.02]"
                      >
                        <div>
                          <span className="inline-block rounded-md bg-indigo-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300 mb-1.5">
                            {item.category}
                          </span>
                          <h3 className="font-display text-base font-bold text-white">{item.question}</h3>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-indigo-400' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-white/[0.06] px-5 py-4 text-sm text-slate-300 leading-relaxed">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
