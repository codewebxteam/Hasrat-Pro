interface DooderaLogoProps {
  variant?: 'light' | 'dark';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  showTagline?: boolean;
  animated?: boolean;
  className?: string;
}

const SIZE_MAP = {
  xs: { img: 'h-8', pad: 'p-1 rounded-lg', gap: 'gap-2' },
  sm: { img: 'h-10 sm:h-11', pad: 'p-1.5 rounded-xl', gap: 'gap-2.5' },
  md: { img: 'h-12 sm:h-14', pad: 'p-2 rounded-2xl', gap: 'gap-3' },
  lg: { img: 'h-24 sm:h-28', pad: 'p-4 rounded-3xl', gap: 'gap-3.5' },
  xl: { img: 'h-32 sm:h-36', pad: 'p-5 rounded-[1.75rem]', gap: 'gap-4' },
} as const;

/**
 * Official Doodera brand logo (/images/logo.png).
 * Automatically sits directly on light surfaces and inside a crisp white
 * app-icon container when placed over dark Royal Blue / Teal surfaces.
 */
export function DooderaLogo({
  variant = 'dark',
  size = 'md',
  showTagline = false,
  animated = false,
  className = '',
}: DooderaLogoProps) {
  const dims = SIZE_MAP[size];
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center ${dims.gap} select-none ${className}`}>
      <span
        className={`inline-flex items-center justify-center shrink-0 ${
          isLight
            ? `bg-[#FFFFFF] ${dims.pad} shadow-[0_12px_32px_rgba(4,21,54,0.28)] border border-[#FFFFFF]/80`
            : ''
        }`}
      >
        <img
          src="/images/logo.png"
          alt="Doodera"
          className={`${dims.img} w-auto object-contain ${animated ? 'hero-rise' : ''}`}
        />
      </span>

      {showTagline && (
        <span className="inline-flex items-center gap-2 sm:gap-2.5">
          <span
            aria-hidden="true"
            className={`h-5 sm:h-6 w-[1.5px] rounded-full ${
              isLight ? 'bg-[#FFFFFF]/30' : 'bg-[#CFE1F2]'
            }`}
          />
          <span
            className={`text-[9px] sm:text-[10px] font-semibold tracking-[0.03em] leading-[1.15] lowercase ${
              isLight ? 'text-[#99F6E4]' : 'text-[#475569]'
            }`}
          >
            all india
            <br />
            business network
          </span>
        </span>
      )}
    </span>
  );
}
