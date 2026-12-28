import { useEffect, useState } from 'react';
import { DooderaLogo } from './DooderaLogo';

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Hypnotic architectural curtain preloader — draws the bespoke Doodera monogram
 * with liquid champagne shimmer before parting smoothly into the 3D hero stage.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setExiting(true), 1200);
    const t2 = window.setTimeout(() => onComplete(), 1850);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading Doodera"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1B221C] transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Soft volumetric halo */}
        <div
          aria-hidden="true"
          className="absolute -inset-24 rounded-full bg-[#3E4A3F]/45 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-center">
          <DooderaLogo variant="light" size="lg" showWordmark={false} animated />
          <span className="mt-6 font-display-luxury text-sm tracking-[0.55em] uppercase text-[#E6D8C3]">
            Doodera
          </span>
          <span className="mt-2 text-[10px] tracking-[0.4em] uppercase text-[#C7B69E]/75">
            Entering Atelier
          </span>

          {/* Precision champagne hairline progress */}
          <div className="mt-7 h-[1px] w-44 overflow-hidden bg-[#E6D8C3]/15">
            <div
              className="h-full bg-gradient-to-r from-transparent via-[#E6D8C3] to-transparent transition-transform duration-1000 ease-out"
              style={{
                transform: exiting ? 'translateX(100%)' : 'translateX(0%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
