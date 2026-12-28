import { useId } from 'react';
import { school } from '../../data/content';

/** Brand emblem: a hexagon (engineering) with an ascending arrow and a circuit node. */
export function LogoMark({ className = '' }) {
  const id = useId().replace(/:/g, '');
  const bgId = `lm-bg-${id}`;
  const shineId = `lm-shine-${id}`;

  return (
    <svg viewBox="0 0 56 56" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3d82ff" />
          <stop offset="0.55" stopColor="#155cf0" />
          <stop offset="1" stopColor="#0d3fb5" />
        </linearGradient>
        <linearGradient id={shineId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x="1" y="1" width="54" height="54" rx="17" fill={`url(#${bgId})`} />
      <rect x="1" y="1" width="54" height="54" rx="17" fill={`url(#${shineId})`} />
      <rect
        x="1.7"
        y="1.7"
        width="52.6"
        height="52.6"
        rx="16.3"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.24"
        strokeWidth="1.2"
      />

      {/* Hexagon frame */}
      <path
        d="M28 10.4 43.4 19.3v17.6L28 45.8 12.6 36.9V19.3L28 10.4Z"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />

      {/* Ascending arrow */}
      <path d="M28 21.6 35.4 30.2h-4.3v7.6h-6.2v-7.6h-4.3L28 21.6Z" fill="#ffffff" />

      {/* Circuit node */}
      <circle cx="28" cy="15.8" r="1.9" fill="#7de3fb" />
    </svg>
  );
}

/**
 * Header / footer brand lock-up. `light` switches the wordmark to white for navy surfaces.
 */
export default function Logo({ light = false, onClick, className = '' }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label={`${school.name} — صفحه اصلی`}
      className={`group inline-flex shrink-0 items-center gap-2.5 sm:gap-3 ${className}`}
    >
      <LogoMark className="h-11 w-11 shrink-0 transition-transform duration-500 ease-smooth group-hover:scale-105 group-hover:-rotate-3 sm:h-12 sm:w-12" />
      <span className="flex flex-col">
        <span
          className={`text-[15px] leading-[1.5] font-black whitespace-nowrap transition-colors duration-300 sm:text-[16.5px] ${
            light ? 'text-white' : 'text-ink-900'
          }`}
        >
          {school.logoTitle}
        </span>
        <span
          className={`text-[10.5px] leading-[1.7] font-semibold whitespace-nowrap transition-colors duration-300 sm:text-[11.5px] ${
            light ? 'text-fog' : 'text-ink-500'
          }`}
        >
          {school.logoSubtitle}
        </span>
      </span>
    </a>
  );
}
