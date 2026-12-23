import React, { useId } from 'react';

/**
 * High-contrast vector LockPay logo engineered for dark surfaces.
 * Uses unique SVG gradient IDs per instance so Navbar & Footer render cleanly together.
 */
export default function LockPayLogo({ size = 'md', showTagline = true }) {
  const uid = useId().replace(/:/g, '');
  const shieldId = `lpShield-${uid}`;
  const swooshId = `lpSwoosh-${uid}`;
  const heightClass = size === 'lg' ? 'h-12 sm:h-14' : 'h-9 sm:h-11';

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 select-none min-w-0">
      {/* Shield + Padlock + Orange Swoosh + Card Emblem */}
      <svg
        viewBox="0 0 110 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${heightClass} w-auto shrink-0 drop-shadow-[0_0_14px_rgba(56,189,248,0.35)]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={shieldId} x1="18" y1="10" x2="88" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="55%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient id={swooshId} x1="10" y1="78" x2="96" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="45%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
        </defs>

        {/* Outer Blue Shield */}
        <path
          d="M55 10L90 24V53C90 75 74 92 55 99C36 92 20 75 20 53V24L55 10Z"
          fill={`url(#${shieldId})`}
          fillOpacity="0.22"
          stroke={`url(#${shieldId})`}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />

        {/* Padlock inside Shield */}
        <path
          d="M42 46V39C42 31.8 47.8 26 55 26C62.2 26 68 31.8 68 39V46"
          stroke="#93C5FD"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect x="37" y="45" width="36" height="27" rx="6" fill="#3B82F6" stroke="#BFDBFE" strokeWidth="2.5" />
        <circle cx="55" cy="56" r="3.5" fill="#050914" />
        <path d="M55 59V64" stroke="#050914" strokeWidth="2.5" strokeLinecap="round" />

        {/* Dynamic Orange Orbit Swoosh */}
        <path
          d="M12 69C24 84 67 84 91 58C99 49 101 38 93 29"
          stroke={`url(#${swooshId})`}
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* EMI Card Badge */}
        <rect x="65" y="66" width="30" height="21" rx="4" fill="#1E40AF" stroke="#60A5FA" strokeWidth="2.5" />
        <rect x="69" y="71" width="22" height="3.5" rx="1.5" fill="#93C5FD" />
        <rect x="69" y="78" width="9" height="3" rx="1.5" fill="#FBBF24" />
      </svg>

      {/* Wordmark + Signal Arcs + Tagline */}
      <div className="flex flex-col leading-none min-w-0">
        <div className="relative inline-flex items-baseline pr-5">
          <span
            className={`font-display font-extrabold tracking-tight ${
              size === 'lg' ? 'text-2xl sm:text-[26px]' : 'text-lg sm:text-[22px]'
            } bg-gradient-to-b from-white via-sky-100 to-sky-300 bg-clip-text text-transparent`}
          >
            Lock
          </span>
          <span
            className={`font-display font-extrabold tracking-tight ${
              size === 'lg' ? 'text-2xl sm:text-[26px]' : 'text-lg sm:text-[22px]'
            } bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent`}
          >
            Pay
          </span>

          {/* Orange Wireless / Sync Arcs */}
          <svg
            viewBox="0 0 28 28"
            fill="none"
            className="absolute -right-0.5 -top-1.5 h-4 w-4 sm:h-5 sm:w-5"
            aria-hidden="true"
          >
            <path d="M6 20C6 15 10 11 15 11" stroke="#F97316" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M6 15C6 9 11 4 17 4" stroke="#FB923C" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M6 24C6 21 8.5 18.5 11.5 18.5" stroke="#FDBA74" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </div>

        {showTagline && (
          <p className="mt-1 text-[9.5px] sm:text-[11px] font-semibold tracking-wide text-slate-300 truncate">
            Lock Your Device <span className="text-amber-400">•</span> Secure Your EMI
          </p>
        )}
      </div>
    </div>
  );
}
