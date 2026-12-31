import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { DooderaLogo } from './DooderaLogo';

/**
 * Clean dual-finish identity preview showing how the Doodera logo adapts
 * across Ice Light (#EEF5FB) and Royal Blue (#0B3B91) app surfaces.
 */
export function DualSurfaceShowcase() {
  const [split, setSplit] = useState(50);

  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#CFE1F2] shadow-[0_18px_48px_rgba(11,59,145,0.12)] select-none aspect-[16/10] sm:aspect-[16/9]">
      {/* Ice Light App Surface */}
      <div className="absolute inset-0 bg-[#EEF5FB] flex flex-col items-center justify-center p-8 text-[#0F172A]">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, #FFFFFF 0%, #F2F7FC 48%, #DCEEF8 100%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center text-center">
          <DooderaLogo variant="dark" size="lg" />
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#00A896] font-bold">
            Ice Light Surface
          </p>
        </div>
      </div>

      {/* Royal Blue & Teal Surface */}
      <div
        className="absolute inset-0 bg-[#0B3B91] flex flex-col items-center justify-center p-8 text-[#FFFFFF]"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, #072766 0%, #0B3B91 58%, #00A896 100%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center text-center">
          <DooderaLogo variant="light" size="lg" />
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#99F6E4] font-bold">
            Royal Blue &amp; Teal Surface
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-[#FFFFFF] shadow"
        style={{ left: `${split}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-[#FFFFFF] border-2 border-[#0B3B91] text-[#0B3B91] flex items-center justify-center shadow-lg">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      <input
        type="range"
        min={5}
        max={95}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Slide to compare Doodera logo on light and dark surfaces"
        className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
