import { useEffect, useState } from 'react';
import { DooderaLogo } from './DooderaLogo';

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Clean light Royal Blue & Teal splash preloader matching the mobile app startup experience.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setExiting(true), 900);
    const t2 = window.setTimeout(() => onComplete(), 1400);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading Doodera"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8FAFC] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Top-right signature Teal + Royal Blue app wave */}
      <svg
        viewBox="0 0 220 110"
        className="pointer-events-none absolute top-0 right-0 w-44 sm:w-56 h-auto"
        aria-hidden="true"
      >
        <path d="M40,0 Q95,70 220,34 L220,0 Z" fill="#00A896" opacity="0.9" />
        <path d="M108,0 Q142,72 220,96 L220,0 Z" fill="#0B3B91" />
      </svg>

      <div className="relative flex flex-col items-center">
        <div
          aria-hidden="true"
          className="absolute -inset-20 rounded-full bg-[#EEF5FB] blur-2xl"
        />

        <div className="relative z-10 flex flex-col items-center">
          <DooderaLogo variant="dark" size="lg" animated />
          <span className="mt-4 text-xs font-bold tracking-[0.16em] uppercase text-[#00A896]">
            Book • Consult • Shop • Grow
          </span>

          <div className="mt-6 h-1 w-44 overflow-hidden rounded-full bg-[#E2E8F0]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0B3B91] to-[#00A896] transition-transform duration-700 ease-out"
              style={{
                transform: exiting ? 'translateX(0%)' : 'translateX(-35%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
