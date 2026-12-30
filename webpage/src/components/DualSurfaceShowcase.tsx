import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { DooderaLogo } from './DooderaLogo';

/**
 * Clean dual-finish identity preview showing how the Doodera logo adapts
 * naturally across dark Royal Blue and soft Ice Light surfaces.
 * (Zero technical hex codes displayed.)
 */
export function DualSurfaceShowcase() {
  const [split, setSplit] = useState(50);

  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#EEF5FB]/20 shadow-[0_32px_90px_rgba(0,0,0,0.42)] select-none aspect-[16/10] sm:aspect-[16/9]">
      {/* Warm Light Surface */}
      <div className="absolute inset-0 bg-[#EEF5FB] flex flex-col items-center justify-center p-8 text-[#072766]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-45"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #FFFFFF 0%, #EEF5FB 55%, #CFE1F2 100%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center text-center">
          <DooderaLogo variant="dark" size="lg" showWordmark={false} />
          <p className="mt-5 font-display-luxury text-2xl sm:text-4xl font-light tracking-[0.42em] uppercase text-[#072766] pl-[0.42em]">
            Doodera
          </p>
          <p className="mt-2.5 text-[11px] uppercase tracking-[0.28em] text-[#0B3B91] font-medium">
            Ice Light Edition
          </p>
        </div>
      </div>

      {/* Royal Blue Surface */}
      <div
        className="absolute inset-0 bg-[#0B3B91] flex flex-col items-center justify-center p-8 text-[#EEF5FB]"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-85"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, #00A89640 0%, #0B3B91 48%, #041536 100%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center text-center">
          <DooderaLogo variant="light" size="lg" showWordmark={false} />
          <p className="mt-5 font-display-luxury text-2xl sm:text-4xl font-light tracking-[0.42em] uppercase text-[#EEF5FB] pl-[0.42em]">
            Doodera
          </p>
          <p className="mt-2.5 text-[11px] uppercase tracking-[0.28em] text-[#9DD6D0] font-medium">
            Royal Blue Edition
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 z-20 w-[1.5px] bg-gradient-to-b from-transparent via-[#FFFFFF] to-transparent"
        style={{ left: `${split}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-[#072766] border border-[#EEF5FB]/75 text-[#EEF5FB] flex items-center justify-center shadow-lg">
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
