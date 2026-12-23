import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  Database,
  EyeOff,
  FileCheck2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import Tilt3DCard from '../../components/Tilt3DCard';
import { SITE_INFO } from '../../data/platformData';

const POLICY_SECTIONS = [
  {
    id: 'scope-and-roles',
    number: '01',
    title: 'Scope, Roles & Explicit Checkout Consent',
    audience: 'All',
    body: [
      'This Privacy Policy explains how LockPay ("LockPay", "we", "our") collects, processes, and safeguards information across our website, partner portals, and device-locking platform.',
      'In financed smartphone transactions, the Mobile Retailer, Distributor, or NBFC/Lending Partner acts as the primary Data Fiduciary (determining the loan schedule and financing terms), while LockPay acts as the Technology Processor enforcing those agreed device-management policies.',
      'LockPay is never installed silently. Activation occurs only at checkout after the buyer reviews and accepts the EMI financing terms and device-locking disclosure on-screen.',
    ],
  },
  {
    id: 'data-we-process',
    number: '02',
    title: 'Information We Process (Data Minimization)',
    audience: 'Partners',
    body: [
      'We follow strict data minimization principles aligned with India’s Digital Personal Data Protection (DPDP) Act, 2023. We process only the minimum technical and transactional fields required to administer EMI protection:',
      '• Partner Account Data: Business name, GST/store code, authorized contact name, phone number, email, and territory allocation records for Distributors, Retailers, and NBFC teams.',
      '• Financed Device Identifiers: Device IMEI number(s), brand, model, Android OS version, enrollment timestamp, and LockPay key ID.',
      '• EMI Schedule & Payment Telemetry: Installment due dates, grace period rules, payment confirmation references (UPI/gateway transaction IDs), and current lock/unlock state.',
      '• Website & Portal Logs: Essential session tokens, security audit logs, and inquiry details submitted voluntarily through our Contact Us forms.',
    ],
  },
  {
    id: 'personal-data-firewall',
    number: '03',
    title: 'What LockPay Never Accesses',
    audience: 'Customers',
    body: [
      'Your smartphone remains your personal space. LockPay operates strictly at the Android Enterprise Device Owner policy layer and maintains a hard technical boundary against personal content.',
      'LockPay does NOT read, scan, upload, or monetize your personal photos, videos, WhatsApp or SMS messages, personal contacts, call recordings, social media activity, or banking passwords/PINs.',
    ],
  },
  {
    id: 'how-we-use-data',
    number: '04',
    title: 'How Information Is Used',
    audience: 'All',
    body: [
      'Processed data is used exclusively to deliver reliable EMI lifecycle management:',
      '• Fast Checkout Provisioning: Binding an enrolled IMEI to its EMI schedule in under 60 seconds.',
      '• Proactive Payment Reminders: Delivering clear 3-stage on-screen alerts before and on EMI due dates so buyers avoid accidental overdue locks.',
      '• Automated Lock & Instant Unlock: Enforcing temporary usage restrictions on verified overdue accounts and restoring full device access within seconds once payment clears.',
      '• Fraud & Tamper Prevention: Detecting unauthorized factory resets, SIM-swap tampering attempts (where configured by the lender), or unallocated key misuse.',
    ],
  },
  {
    id: 'emergency-and-permissions',
    number: '05',
    title: 'Device Policy Controls & Emergency Safeguards',
    audience: 'Customers',
    body: [
      'During active financing, LockPay uses sanctioned Android Enterprise policy controls to prevent unauthorized removal of the EMI lock policy prior to loan completion.',
      'Fair-Use Guarantee: Even when a device enters overdue lock mode, access to emergency services (112), designated customer support numbers, and the instant EMI UPI payment interface remains 100% open at all times.',
    ],
  },
  {
    id: 'sharing-and-infrastructure',
    number: '06',
    title: 'Controlled Data Sharing & Indian Cloud Hosting',
    audience: 'Partners',
    body: [
      'LockPay never sells, rents, or trades personal or partner data to advertisers or data brokers.',
      'Operational telemetry is shared strictly with: (a) the specific Distributor, Retailer, or NBFC partner financing your device; (b) integrated UPI/payment reconciliation gateways solely to verify EMI clearance; and (c) encrypted cloud infrastructure providers operating in compliance with Indian data localization and security standards.',
      'We may disclose limited records only when legally compelled by a valid order from a competent Indian court or regulatory authority.',
    ],
  },
  {
    id: 'security-and-retention',
    number: '07',
    title: 'Security Architecture, Encryption & Retention',
    audience: 'All',
    body: [
      'All communication between enrolled devices, partner consoles, and LockPay cloud servers is encrypted in transit using TLS 1.3 and encrypted at rest using AES-256 standards, protected by strict role-based access control (RBAC) and API key signing.',
      'Once the final EMI installment is paid and settled, the LockPay policy is permanently released from the smartphone. Device telemetry is retained only for the minimum statutory audit period required by financial partners, after which it is securely purged or anonymized.',
    ],
  },
  {
    id: 'cookies-and-portal',
    number: '08',
    title: 'Cookies & Web Portal Telemetry',
    audience: 'All',
    body: [
      'Our web platform uses strictly necessary cookies and local storage tokens to keep partner sessions secure, remember interface preferences, and protect forms against automated abuse.',
      'We do not deploy invasive third-party advertising trackers across our portals.',
    ],
  },
  {
    id: 'your-rights',
    number: '09',
    title: 'Your Privacy Rights (DPDP Act, 2023)',
    audience: 'Customers',
    body: [
      'Under applicable Indian data protection laws, smartphone buyers and partner representatives have the right to:',
      '• Request a clear summary of the device and EMI metadata linked to your IMEI or phone number.',
      '• Request immediate correction of inaccurate mobile numbers, IMEI entries, or payment status records.',
      '• Request immediate policy release and de-enrollment once your loan is closed in full.',
      '• Escalate unresolved privacy or lock-release concerns to our dedicated Grievance Officer.',
    ],
  },
  {
    id: 'grievance-officer',
    number: '10',
    title: 'Grievance Redressal & Privacy Contact',
    audience: 'All',
    body: [
      'For any privacy questions, policy-release verification, or data correction requests, please contact our Bengaluru Privacy & Grievance Desk. We acknowledge all written requests within 24 business hours and resolve verified grievances within 15 days.',
    ],
  },
];

const AUDIENCE_FILTERS = [
  { id: 'All', label: 'All Sections' },
  { id: 'Customers', label: 'For End Customers' },
  { id: 'Partners', label: 'For Distributors, Retailers & NBFCs' },
];

export default function PrivacyPolicyPage() {
  const [audienceFilter, setAudienceFilter] = useState('All');

  const visibleSections =
    audienceFilter === 'All'
      ? POLICY_SECTIONS
      : POLICY_SECTIONS.filter((s) => s.audience === 'All' || s.audience === audienceFilter);

  return (
    <div className="relative overflow-x-clip py-14 lg:py-20">
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[460px] rounded-full bg-indigo-600/20 blur-[140px]" />
      <div className="pointer-events-none absolute top-40 right-1/6 h-[360px] w-[360px] rounded-full bg-emerald-500/10 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl space-y-5"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              DPDP Act 2023 &amp; Android Enterprise Aligned
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300">
              Effective: December 23, 2026
            </span>
          </div>

          <h1 className="font-display text-4xl font-extrabold text-white sm:text-5xl leading-tight">
            Privacy Policy &amp;{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-300 bg-clip-text text-transparent">
              Personal Data Firewall
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            At <strong className="text-white">LockPay</strong>, protecting financed smartphones never means invading personal privacy. Here is our plain-English commitment on what LockPay processes, what it never touches, and how your rights stay protected.
          </p>
        </motion.div>

        {/* 3D At-a-Glance Comparison Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          <Tilt3DCard glowColor="rgba(59, 130, 246, 0.22)" className="p-6 space-y-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300 border border-blue-400/25">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-white">What We Process</h2>
              <p className="mt-1 text-xs text-slate-400">Strictly financing &amp; device-policy metadata</p>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
                IMEI, device model &amp; LockPay key ID
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
                EMI due dates &amp; UPI payment status
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
                Partner store &amp; distributor audit logs
              </li>
            </ul>
          </Tilt3DCard>

          <Tilt3DCard glowColor="rgba(244, 63, 94, 0.2)" className="p-6 space-y-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/15 text-rose-300 border border-rose-400/25">
              <EyeOff className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-white">What We NEVER Access</h2>
              <p className="mt-1 text-xs text-slate-400">Zero personal media or private activity</p>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <Ban className="h-4 w-4 shrink-0 text-rose-400" />
                Never reads photos, gallery, or files
              </li>
              <li className="flex items-center gap-2">
                <Ban className="h-4 w-4 shrink-0 text-rose-400" />
                Never accesses WhatsApp, SMS, or contacts
              </li>
              <li className="flex items-center gap-2">
                <Ban className="h-4 w-4 shrink-0 text-rose-400" />
                Never collects banking PINs or passwords
              </li>
            </ul>
          </Tilt3DCard>

          <Tilt3DCard glowColor="rgba(16, 185, 129, 0.22)" className="p-6 space-y-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
              <UserCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-white">Buyer Safeguards</h2>
              <p className="mt-1 text-xs text-slate-400">Fairness &amp; instant release guaranteed</p>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                Emergency call (112) always open
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                Auto-unlocks within seconds of payment
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                Permanent policy removal after final EMI
              </li>
            </ul>
          </Tilt3DCard>
        </div>

        {/* Audience Perspective Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
            <Scale className="h-4 w-4 text-indigo-400 shrink-0" />
            <span>Filter policy clauses by your role in the ecosystem:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {AUDIENCE_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setAudienceFilter(item.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  audienceFilter === item.id
                    ? 'bg-indigo-600 text-white shadow-lg'
                    : 'bg-white/[0.05] text-slate-300 border border-white/10 hover:bg-white/[0.1]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Policy Layout: Sticky TOC + Detailed Sections */}
        <div className="grid gap-8 lg:gap-10 lg:grid-cols-12 items-start">
          {/* Mobile Quick Jump TOC */}
          <div className="lg:hidden rounded-2xl glass-panel p-4 space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-indigo-300">
              Jump to Section
            </p>
            <div className="flex flex-wrap gap-2">
              {visibleSections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-slate-300 hover:bg-white/[0.1] hover:text-white"
                >
                  {sec.number}. {sec.title.split(' ')[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Sticky Table of Contents */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-3xl glass-panel p-6 space-y-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-300">
                Policy Directory
              </p>
              <nav className="space-y-1.5">
                {visibleSections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/[0.06] hover:text-white transition"
                  >
                    <span className="font-mono text-[11px] text-indigo-400">{sec.number}</span>
                    <span className="truncate">{sec.title}</span>
                  </a>
                ))}
              </nav>

              <div className="pt-4 border-t border-white/10 space-y-2 text-xs text-slate-400">
                <div className="flex items-center gap-2 text-emerald-300 font-semibold">
                  <Lock className="h-3.5 w-3.5" />
                  TLS 1.3 · AES-256 Encrypted
                </div>
                <p>Need help releasing a completed EMI device?</p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 font-bold text-indigo-300 hover:text-white"
                >
                  Contact Privacy Support <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Policy Clauses */}
          <div className="lg:col-span-8 space-y-6">
            {visibleSections.map((sec, idx) => (
              <motion.section
                id={sec.id}
                key={sec.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(idx * 0.04, 0.2) }}
                className="scroll-mt-24 rounded-3xl glass-panel p-6 sm:p-8 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 border border-indigo-400/30 font-mono text-xs font-bold text-indigo-300">
                      {sec.number}
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {sec.title}
                    </h2>
                  </div>
                  {sec.audience !== 'All' && (
                    <span className="rounded-full bg-white/[0.06] border border-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                      {sec.audience}
                    </span>
                  )}
                </div>

                <div className="space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {sec.body.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </motion.section>
            ))}

            {/* Dedicated Grievance Officer Card */}
            <div className="rounded-3xl border border-indigo-400/30 bg-gradient-to-br from-indigo-950/60 via-slate-900/90 to-slate-950 p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300">
                  <FileCheck2 className="h-6 w-6" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-emerald-300">
                    Designated Grievance Officer
                  </span>
                  <h3 className="font-display text-xl font-bold text-white mt-0.5">
                    Prasanna Kumar KG — Chief Operating Officer (COO)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    LockPay · Acknowledgement within 24 hours · Resolution SLA within 15 days
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 pt-2 border-t border-white/10 text-xs sm:text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                  <div>
                    <p className="font-semibold text-white">Privacy Email</p>
                    <p className="text-slate-400">kvslocker81@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <div>
                    <p className="font-semibold text-white">Support Desk</p>
                    <p className="text-slate-400">{SITE_INFO.hq.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <div>
                    <p className="font-semibold text-white">Bengaluru HQ</p>
                    <p className="text-slate-400">Whitefield, Bengaluru 560067</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
