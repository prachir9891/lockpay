import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import Tilt3DCard from '../../components/Tilt3DCard';
import { SITE_INFO } from '../../data/platformData';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    role: 'Distributor',
    city: '',
    monthlyVolume: '50–250 Devices/mo',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="relative overflow-x-clip py-14 lg:py-20">
      <div className="pointer-events-none absolute -top-28 left-1/3 h-96 w-96 rounded-full bg-indigo-600/20 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-300">
            <MessageSquare className="h-3.5 w-3.5" />
            Partner &amp; Support Desk
          </span>
          <h1 className="font-display text-4xl font-extrabold text-white sm:text-5xl">
            Connect With LockPay
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Reach our Bengaluru headquarters for distributor bulk key pricing, retail store onboarding, NBFC API documentation, or customer assistance.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <Tilt3DCard className="p-6 sm:p-7 space-y-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-indigo-300">
                  Corporate Headquarters
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">
                  {SITE_INFO.hq.city}
                </h2>
              </div>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-indigo-400" />
                  <div>
                    <p className="font-semibold text-white">Office Address</p>
                    <p className="text-slate-400">
                      {SITE_INFO.hq.addressLine1}
                      <br />
                      {SITE_INFO.hq.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-emerald-400" />
                  <div>
                    <p className="font-semibold text-white">Partner Desk &amp; WhatsApp</p>
                    <p className="text-slate-400">
                      Desk:{' '}
                      <a
                        href={`tel:${SITE_INFO.hq.phone.replace(/\s+/g, '')}`}
                        className="text-slate-200 hover:text-white underline-offset-2 hover:underline"
                      >
                        {SITE_INFO.hq.phone}
                      </a>
                      <br />
                      WhatsApp:{' '}
                      <a
                        href={`https://wa.me/${SITE_INFO.hq.whatsapp.replace(/[^\d]/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-300 hover:text-emerald-200 underline-offset-2 hover:underline"
                      >
                        {SITE_INFO.hq.whatsapp}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-blue-400" />
                  <div className="min-w-0">
                    <p className="font-semibold text-white">Official Email</p>
                    <p className="text-slate-400 break-all">
                      Partners:{' '}
                      <a
                        href={`mailto:${SITE_INFO.hq.email}`}
                        className="text-slate-200 hover:text-white underline-offset-2 hover:underline"
                      >
                        {SITE_INFO.hq.email}
                      </a>
                      <br />
                      Support:{' '}
                      <a
                        href={`mailto:${SITE_INFO.hq.supportEmail}`}
                        className="text-slate-200 hover:text-white underline-offset-2 hover:underline"
                      >
                        {SITE_INFO.hq.supportEmail}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-amber-400" />
                  <div>
                    <p className="font-semibold text-white">Support Hours</p>
                    <p className="text-slate-400">{SITE_INFO.hq.hours}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#050914] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-indigo-300 truncate">BLR · WHITEFIELD · DINNUR MAIN RD</span>
                  <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                    Open Today
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Walk-in partner briefings &amp; live LockPay hardware demos available by appointment.
                </p>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href={`tel:${SITE_INFO.hq.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2 text-xs font-semibold text-white hover:bg-white/[0.1] transition"
                  >
                    <Phone className="h-3.5 w-3.5 text-indigo-300" />
                    Call Desk
                  </a>
                  <a
                    href={`https://wa.me/${SITE_INFO.hq.whatsapp.replace(/[^\d]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/30 px-3 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/30 transition"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-emerald-300" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </Tilt3DCard>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl glass-panel p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Inquiry Received by Our Bengaluru Desk
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-slate-300">
                    Thank you, <strong className="text-white">{form.name}</strong>. Our{' '}
                    <span className="text-indigo-300 font-semibold">{form.role}</span> onboarding specialist will reach out on{' '}
                    <span className="font-mono text-white">{form.phone}</span> within 2 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        phone: '',
                        email: '',
                        role: 'Distributor',
                        city: '',
                        monthlyVolume: '50–250 Devices/mo',
                        message: '',
                      });
                    }}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/[0.12] cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-white">
                      Request Partner Onboarding or Demo
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Select your role so we route your request to the right Bengaluru specialist.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-2">I am a:</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {['Distributor', 'Mobile Retailer', 'Lender / NBFC', 'End Customer'].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setForm({ ...form, role: r })}
                          className={`rounded-xl py-2.5 px-3 text-xs font-semibold border transition cursor-pointer ${
                            form.role === r
                              ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg'
                              : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g., Rajesh Sharma"
                        className="w-full rounded-xl border border-white/15 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Mobile / WhatsApp Number *
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-white/15 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Business Email
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.in"
                        className="w-full rounded-xl border border-white/15 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        City &amp; State *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="e.g., Bengaluru, Karnataka"
                        className="w-full rounded-xl border border-white/15 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Estimated Monthly EMI Smartphone Volume
                    </label>
                    <select
                      value={form.monthlyVolume}
                      onChange={(e) => setForm({ ...form, monthlyVolume: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white focus:border-indigo-400 focus:outline-none"
                    >
                      <option>Under 50 Devices/mo</option>
                      <option>50–250 Devices/mo</option>
                      <option>250–1,000 Devices/mo</option>
                      <option>1,000+ Devices/mo (Enterprise / NBFC)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      How can we help?
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your retail stores, distributor network, or EMI recovery requirements..."
                      className="w-full rounded-xl border border-white/15 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(59,130,246,0.4)] hover:brightness-110 transition cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Submit Partner Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
