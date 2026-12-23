import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  BellRing,
  CheckCircle2,
  Lock,
  PhoneCall,
  QrCode,
  ShieldCheck,
  Sparkles,
  Unlock,
  Wifi,
} from 'lucide-react';

const MODES = [
  {
    id: 'activate',
    short: '01 · Activate',
    badge: 'Checkout · 42 sec',
    glow: 'from-blue-500/35 via-indigo-500/20 to-cyan-500/30',
    ringColor: 'border-blue-400/40',
  },
  {
    id: 'alert',
    short: '02 · Smart Alert',
    badge: 'Due in 2 Days',
    glow: 'from-amber-500/35 via-orange-500/20 to-yellow-500/30',
    ringColor: 'border-amber-400/40',
  },
  {
    id: 'locked',
    short: '03 · Auto Lock',
    badge: 'Overdue · Policy Active',
    glow: 'from-rose-500/35 via-red-500/20 to-orange-500/25',
    ringColor: 'border-rose-400/45',
  },
  {
    id: 'unlocked',
    short: '04 · Unlocked',
    badge: 'Paid via UPI · 1.8s',
    glow: 'from-emerald-500/35 via-teal-500/20 to-cyan-500/25',
    ringColor: 'border-emerald-400/45',
  },
];

export default function Phone3DShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 20 });

  const rotateY = useTransform(smoothX, [0, 1], [-14, 14]);
  const rotateX = useTransform(smoothY, [0, 1], [10, -10]);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MODES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused]);

  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)));
    mouseY.set(Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)));
  };

  const handleLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const mode = MODES[activeIndex];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative flex flex-col items-center justify-center py-4 select-none"
    >
      <motion.div
        key={mode.id + '-halo'}
        initial={{ opacity: 0.4, scale: 0.92 }}
        animate={{ opacity: 0.9, scale: 1.04 }}
        transition={{ duration: 0.8 }}
        className={`pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr ${mode.glow} blur-3xl opacity-60`}
      />

      <div className="perspective-1600 relative w-full max-w-[320px] sm:max-w-[340px]">
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          animate={{ y: [0, -8, 0] }}
          transition={{ y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
          className="relative mx-auto w-full max-w-[285px] sm:max-w-[305px]"
        >
          <motion.div
            style={{ transform: 'translateZ(56px)' }}
            animate={{ y: [-3, 4, -3] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex absolute -left-14 top-12 z-30 items-center gap-2.5 rounded-xl border border-white/15 bg-slate-900/90 px-3.5 py-2.5 shadow-2xl backdrop-blur-xl"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Policy Layer</p>
              <p className="text-xs font-semibold text-white">Tamper-Proof</p>
            </div>
          </motion.div>

          <motion.div
            style={{ transform: 'translateZ(64px)' }}
            animate={{ y: [4, -4, 4] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex absolute -right-14 bottom-16 z-30 items-center gap-2.5 rounded-xl border border-white/15 bg-slate-900/90 px-3.5 py-2.5 shadow-2xl backdrop-blur-xl"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">Recovery Speed</p>
              <p className="text-xs font-semibold text-white">94% On-Time</p>
            </div>
          </motion.div>

          <div
            className={`relative rounded-[2.6rem] border-2 ${mode.ringColor} bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 p-2.5 shadow-[0_35px_90px_-15px_rgba(0,0,0,0.9)] transition-colors duration-500`}
            style={{ transform: 'translateZ(20px)' }}
          >
            <div className="absolute -right-[4px] top-28 h-14 w-[3px] rounded-r bg-slate-600" />
            <div className="absolute -left-[4px] top-24 h-10 w-[3px] rounded-l bg-slate-600" />
            <div className="absolute -left-[4px] top-36 h-10 w-[3px] rounded-l bg-slate-600" />

            <div className="relative h-[475px] sm:h-[505px] overflow-hidden rounded-[2.1rem] bg-[#060B18] border border-white/10 flex flex-col justify-between p-3.5 sm:p-4">
              <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
                <span className="font-mono font-medium text-slate-300">11:45</span>
                <div className="h-4 w-16 rounded-full bg-black border border-white/10 flex items-center justify-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-indigo-400/70" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Wifi className="h-3 w-3 text-emerald-400" />
                  <span className="font-mono text-[10px]">5G</span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {mode.id === 'activate' && (
                  <motion.div
                    key="activate"
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -16, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className="my-auto flex flex-col items-center text-center space-y-4"
                  >
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl bg-blue-500/15 border border-blue-400/30 shadow-inner">
                      <QrCode className="h-12 w-12 text-blue-400" />
                      <motion.div
                        animate={{ top: ['10%', '85%', '10%'] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute left-2 right-2 h-0.5 bg-cyan-400 shadow-[0_0_12px_#22d3ee]"
                      />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 px-3 py-1 text-[11px] font-semibold text-blue-300">
                        Zero-Touch Enrollment
                      </span>
                      <h4 className="mt-2.5 text-lg font-bold text-white">Device Activated in 42s</h4>
                      <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                        IMEI #864920•••4812 bound to 9-month EMI plan at Metro Mobiles, Bengaluru.
                      </p>
                    </div>
                    <div className="w-full rounded-xl bg-white/[0.04] border border-white/10 p-3 text-left space-y-1.5">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Monthly EMI</span>
                        <span className="font-mono font-semibold text-white">₹2,499 / mo</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Protection</span>
                        <span className="font-semibold text-emerald-400">Policy Active</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {mode.id === 'alert' && (
                  <motion.div
                    key="alert"
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -16, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className="my-auto flex flex-col items-center text-center space-y-4"
                  >
                    <motion.div
                      animate={{ rotate: [-6, 6, -6, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1 }}
                      className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-500/20 border border-amber-400/40"
                    >
                      <BellRing className="h-9 w-9 text-amber-400" />
                    </motion.div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-semibold text-amber-300">
                        Smart Payment Reminder
                      </span>
                      <h4 className="mt-2.5 text-lg font-bold text-white">EMI Due on 05 Jan</h4>
                      <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                        Friendly advance alert keeps your smartphone unlocked and credit score healthy.
                      </p>
                    </div>
                    <div className="w-full rounded-xl bg-amber-500/10 border border-amber-400/25 p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-amber-200">Installment #4 of 9</span>
                        <span className="font-mono font-bold text-white">₹2,499</span>
                      </div>
                      <div className="w-full rounded-lg bg-amber-500 py-2 text-xs font-bold text-slate-950 shadow-lg">
                        Pay Now via UPI
                      </div>
                    </div>
                  </motion.div>
                )}

                {mode.id === 'locked' && (
                  <motion.div
                    key="locked"
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -16, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className="my-auto flex flex-col items-center text-center space-y-3.5"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.07, 1] }}
                      transition={{ duration: 1.8, repeat: Infinity }}
                      className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-500/20 border border-rose-400/45 shadow-[0_0_30px_rgba(244,63,94,0.3)]"
                    >
                      <Lock className="h-9 w-9 text-rose-400" />
                    </motion.div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-3 py-1 text-[11px] font-semibold text-rose-300">
                        Automated Policy Lock
                      </span>
                      <h4 className="mt-2 text-lg font-bold text-white">EMI Payment Overdue</h4>
                      <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                        Device apps restricted. Clear ₹2,499 via UPI to unlock immediately.
                      </p>
                    </div>
                    <div className="w-full space-y-2">
                      <div className="rounded-lg bg-gradient-to-r from-rose-500 to-orange-500 py-2.5 text-xs font-bold text-white shadow-lg">
                        Instant Pay ₹2,499 &amp; Unlock
                      </div>
                      <div className="flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] py-2 text-[11px] font-medium text-slate-200">
                        <PhoneCall className="h-3.5 w-3.5 text-emerald-400" />
                        Emergency Call (112) Always Open
                      </div>
                    </div>
                  </motion.div>
                )}

                {mode.id === 'unlocked' && (
                  <motion.div
                    key="unlocked"
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -16, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className="my-auto flex flex-col items-center text-center space-y-4"
                  >
                    <motion.div
                      initial={{ scale: 0.6, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                      className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-400/50 shadow-[0_0_35px_rgba(16,185,129,0.35)]"
                    >
                      <Unlock className="h-9 w-9 text-emerald-400" />
                    </motion.div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Payment Verified
                      </span>
                      <h4 className="mt-2.5 text-lg font-bold text-white">Unlocked in 1.8 Seconds</h4>
                      <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                        UPI confirmation synced automatically. All apps and calls are restored.
                      </p>
                    </div>
                    <div className="w-full rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3 text-left space-y-1.5">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-300">Receipt ID</span>
                        <span className="font-mono text-emerald-300">#LP-90841</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-300">Next EMI Due</span>
                        <span className="font-mono text-white">05 Feb 2027</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="rounded-xl bg-white/[0.04] border border-white/10 px-3 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-semibold text-slate-200">LockPay Shield</span>
                </div>
                <span className="text-[10px] font-mono text-slate-400">{mode.badge}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div
        className="mt-6 flex flex-wrap items-center justify-center gap-2"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {MODES.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setPaused(true);
              }}
              className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? 'bg-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.45)]'
                  : 'bg-white/[0.05] text-slate-300 hover:bg-white/[0.1] border border-white/10'
              }`}
            >
              {item.short}
            </button>
          );
        })}
      </div>
    </div>
  );
}
