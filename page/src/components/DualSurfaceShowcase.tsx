import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { DooderaLogo } from './DooderaLogo';

/**
 * Clean dual-finish identity preview showing how the Doodera logo adapts
 * naturally across dark Deep Olive and warm light Champagne Beige surfaces.
 * (Zero technical hex codes displayed.)
 */
export function DualSurfaceShowcase() {
  const [split, setSplit] = useState(50);

  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#E6D8C3]/20 shadow-[0_32px_90px_rgba(0,0,0,0.42)] select-none aspect-[16/10] sm:aspect-[16/9]">
      {/* Warm Light Surface */}
      <div className="absolute inset-0 bg-[#E6D8C3] flex flex-col items-center justify-center p-8 text-[#232B24]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-45"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #F6EFE4 0%, #E6D8C3 55%, #D4C3AA 100%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center text-center">
          <DooderaLogo variant="dark" size="lg" showWordmark={false} />
          <p className="mt-5 font-display-luxury text-2xl sm:text-4xl font-light tracking-[0.42em] uppercase text-[#232B24] pl-[0.42em]">
            Doodera
          </p>
          <p className="mt-2.5 text-[11px] uppercase tracking-[0.28em] text-[#3E4A3F] font-medium">
            Warm Light Edition
          </p>
        </div>
      </div>

      {/* Deep Olive Surface */}
      <div
        className="absolute inset-0 bg-[#3E4A3F] flex flex-col items-center justify-center p-8 text-[#E6D8C3]"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-85"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #4B594C 0%, #3E4A3F 58%, #262E27 100%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center text-center">
          <DooderaLogo variant="light" size="lg" showWordmark={false} />
          <p className="mt-5 font-display-luxury text-2xl sm:text-4xl font-light tracking-[0.42em] uppercase text-[#E6D8C3] pl-[0.42em]">
            Doodera
          </p>
          <p className="mt-2.5 text-[11px] uppercase tracking-[0.28em] text-[#E6D8C3]/85 font-medium">
            Deep Olive Edition
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 z-20 w-[1.5px] bg-gradient-to-b from-transparent via-[#F6EFE4] to-transparent"
        style={{ left: `${split}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-[#232B24] border border-[#E6D8C3]/75 text-[#E6D8C3] flex items-center justify-center shadow-lg">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      <input
        type="range"
        min={5}
        max={95}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Slide to compare Doodera logo on light and dark backgrounds"
        className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
