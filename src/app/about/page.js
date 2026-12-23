import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Award, Building, MapPin, Quote, ShieldCheck, Sparkles, Users } from 'lucide-react';
import Tilt3DCard from '../../components/Tilt3DCard';
import { LEADERSHIP_TEAM } from '../../data/platformData';

const DEPARTMENTS = ['All', 'Executive Leadership', 'People & Finance', 'Brand & Digital', 'Retail Relationships'];

export default function AboutPage() {
  const [selectedLeader, setSelectedLeader] = useState(LEADERSHIP_TEAM[0]);
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const spotlightRef = useRef(null);

  const handleSelectLeader = (leader) => {
    setSelectedLeader(leader);
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && spotlightRef.current) {
      spotlightRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const visibleTeam =
    departmentFilter === 'All'
      ? LEADERSHIP_TEAM
      : LEADERSHIP_TEAM.filter((member) => member.department === departmentFilter);

  return (
    <div className="relative overflow-x-clip py-14 lg:py-20">
      <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-violet-600/15 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Mission Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl space-y-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-300">
            <Building className="h-3.5 w-3.5" />
            About LockPay · Headquartered in Bengaluru
          </span>
          <h1 className="font-display text-4xl font-extrabold text-white sm:text-5xl leading-tight">
            Making Smartphone Credit Safe, Predictable, and Fair Across India.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            LockPay builds infrastructure that empowers India’s distributors, neighborhood mobile retailers, and NBFC lending partners to offer smartphone EMIs confidently—replacing manual payment chasing with respectful, policy-grade automation.
          </p>
        </motion.div>

        {/* Core Pillars */}
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: 'Security Without Intrusion',
              desc: 'We strictly enforce payment-schedule device policies via Android Enterprise—never reading personal photos, chats, or contacts.',
            },
            {
              icon: Sparkles,
              title: 'Built for Bharat Networks',
              desc: 'Lightweight sync protocols ensure instant unlock confirmations even over fluctuating 2G/4G connections in tier-3 and tier-4 towns.',
            },
            {
              icon: Award,
              title: 'Partner-First Economics',
              desc: 'Whether you manage 1 store or 1,000 sub-dealers, our transparent key wallets protect working capital and boost EMI approval rates.',
            },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
            >
              <Tilt3DCard className="p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300 border border-indigo-400/20">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>

        {/* Meet the Team Behind LockPay */}
        <section className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-400">
                <Users className="h-3.5 w-3.5" />
                Leadership &amp; Retail Relationship Team
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
                Meet the Team Behind LockPay
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                Click any team member card to view their full role profile in the spotlight.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setDepartmentFilter(dept)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    departmentFilter === dept
                      ? 'bg-indigo-600 text-white shadow-lg'
                      : 'bg-white/[0.05] text-slate-300 border border-white/10 hover:bg-white/[0.1]'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 items-start">
            {/* 8 Team Member 3D Cards */}
            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {visibleTeam.map((leader, idx) => {
                const isSelected = selectedLeader.id === leader.id;
                return (
                  <motion.div
                    key={leader.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: Math.min(idx * 0.05, 0.25) }}
                    onClick={() => handleSelectLeader(leader)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectLeader(leader);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <Tilt3DCard
                      maxTilt={8}
                      className={`p-5 transition-all flex flex-col justify-between ${
                        isSelected ? 'ring-2 ring-indigo-400 border-indigo-400/60' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br ${leader.gradient} p-0.5 shadow-lg`}
                          >
                            <img
                              src={leader.image}
                              alt={leader.name}
                              className="h-full w-full rounded-[14px] object-cover object-top bg-slate-900"
                            />
                          </div>
                          <div className="min-w-0">
                            <span className="inline-block rounded-md bg-indigo-500/15 px-2 py-0.5 text-[10px] font-semibold text-indigo-300 mb-1">
                              {leader.department}
                            </span>
                            <h3 className="font-display text-base font-bold text-white truncate">
                              {leader.name}
                            </h3>
                            <p className="text-xs font-medium text-slate-300 leading-snug">
                              {leader.role}
                            </p>
                          </div>
                        </div>

                        <p className="mt-3.5 text-xs text-slate-400 leading-relaxed line-clamp-3">
                          {leader.quote}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-indigo-400" />
                          {leader.location}
                        </span>
                        <span className="font-semibold text-indigo-300">
                          {isSelected ? 'Viewing Profile' : 'View Profile →'}
                        </span>
                      </div>
                    </Tilt3DCard>
                  </motion.div>
                );
              })}
            </div>

            {/* Interactive 3D Spotlight Drawer */}
            <div ref={spotlightRef} className="lg:col-span-5 lg:sticky lg:top-24 scroll-mt-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedLeader.id}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-3xl glass-panel p-6 sm:p-8 space-y-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div
                      className={`h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br ${selectedLeader.gradient} p-0.5 shadow-xl`}
                    >
                      <img
                        src={selectedLeader.image}
                        alt={selectedLeader.name}
                        className="h-full w-full rounded-[14px] object-cover object-top bg-slate-900"
                      />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-300">
                        {selectedLeader.department}
                      </span>
                      <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                        {selectedLeader.name}
                      </h3>
                      <p className="text-sm font-semibold text-indigo-300">{selectedLeader.role}</p>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                        {selectedLeader.location}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-indigo-500/10 border border-indigo-400/20 p-4">
                    <Quote className="h-4 w-4 text-indigo-300 mb-1.5" />
                    <p className="text-sm italic text-slate-200 leading-relaxed">
                      “{selectedLeader.quote}”
                    </p>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">{selectedLeader.bio}</p>

                  <div className="pt-2 border-t border-white/10">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      Core Focus Areas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedLeader.specialties.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-xs font-medium text-white"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Partner CTA */}
        <section className="rounded-3xl border border-indigo-400/25 bg-gradient-to-r from-blue-600/20 via-indigo-600/20 to-violet-600/20 p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Ready to Work With Our Bengaluru Partner Team?
            </h2>
            <p className="text-sm text-slate-300">
              Connect with our distributor, retail relationship, or operations specialists for fast store onboarding.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-lg hover:scale-[1.02] transition"
            >
              Contact Partner Desk
              <ArrowRight className="h-4 w-4 text-indigo-600" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white hover:bg-white/[0.12] transition"
            >
              Explore Services
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
