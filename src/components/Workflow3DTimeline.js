import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, BellRing, KeyRound, Lock, QrCode } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/platformData';
import Tilt3DCard from './Tilt3DCard';

const STEP_ICONS = [KeyRound, QrCode, BellRing, Lock, Activity];

export default function Workflow3DTimeline() {
  const [selected, setSelected] = useState(0);
  const current = WORKFLOW_STEPS[selected];
  const CurrentIcon = STEP_ICONS[selected];

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-start">
      <div className="lg:col-span-6 space-y-3">
        {WORKFLOW_STEPS.map((item, index) => {
          const Icon = STEP_ICONS[index];
          const isActive = index === selected;
          return (
            <motion.button
              key={item.step}
              type="button"
              onClick={() => setSelected(index)}
              whileHover={{ x: 4 }}
              className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer border ${
                isActive
                  ? 'border-indigo-400/50 bg-indigo-500/15 shadow-[0_12px_32px_rgba(79,70,229,0.2)]'
                  : 'border-white/[0.08] bg-white/[0.025] hover:bg-white/[0.05]'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg'
                      : 'bg-white/[0.06] text-slate-400'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                      Step {item.step}
                    </span>
                    <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-400 leading-relaxed">{item.summary}</p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="lg:col-span-6 lg:sticky lg:top-24">
        <Tilt3DCard maxTilt={8} glowColor="rgba(59, 130, 246, 0.24)" className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, y: 16, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -16, rotateX: -8 }}
              transition={{ duration: 0.35 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-[0_10px_25px_rgba(59,130,246,0.4)]">
                    <CurrentIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-indigo-300">
                      Workflow Stage {current.step}
                    </p>
                    <h4 className="font-display text-xl font-bold text-white">{current.title}</h4>
                  </div>
                </div>
                <span className="rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                  {current.metric}
                </span>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{current.detail}</p>

              <div className="rounded-2xl border border-white/10 bg-[#050914]/90 p-5 space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-400">LOCKPAY-TELEMETRY // LIVE</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    Synced
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="rounded-xl bg-white/[0.04] p-2.5 sm:p-3 border border-white/[0.06]">
                    <p className="text-[10px] sm:text-[11px] text-slate-400">Latency</p>
                    <p className="mt-1 font-mono text-xs sm:text-sm font-bold text-white">1.4s</p>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] p-2.5 sm:p-3 border border-white/[0.06]">
                    <p className="text-[10px] sm:text-[11px] text-slate-400">Policy State</p>
                    <p className="mt-1 font-mono text-xs sm:text-sm font-bold text-indigo-300">Enforced</p>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] p-2.5 sm:p-3 border border-white/[0.06]">
                    <p className="text-[10px] sm:text-[11px] text-slate-400">Manual Effort</p>
                    <p className="mt-1 font-mono text-xs sm:text-sm font-bold text-emerald-300">Zero</p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 mb-1.5">
                    <span>Pipeline Completion</span>
                    <span className="font-mono text-slate-200">{(selected + 1) * 20}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(selected + 1) * 20}%` }}
                      transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-400"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Tilt3DCard>
      </div>
    </div>
  );
}
