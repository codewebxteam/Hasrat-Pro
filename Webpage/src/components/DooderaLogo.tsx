import { useId } from 'react';

interface DooderaLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  showTagline?: boolean;
  animated?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { mark: 28, text: 'text-[14px] tracking-[0.30em]', gap: 'gap-2.5' },
  md: { mark: 36, text: 'text-[17px] tracking-[0.34em]', gap: 'gap-3' },
  lg: { mark: 54, text: 'text-[26px] tracking-[0.38em]', gap: 'gap-4' },
  xl: { mark: 92, text: 'text-[42px] tracking-[0.44em]', gap: 'gap-5' },
} as const;

/**
 * Bespoke sculptural geometric monogram & wordmark for DOODERA.
 * Matches the interlocking chamfered double-D sculptural emblem rendered in 3D,
 * engineered for crystal precision on both Deep Olive (#0B3B91) and
 * Champagne Beige (#EEF5FB) backgrounds.
 */
export function DooderaLogo({
  variant = 'light',
  size = 'md',
  showWordmark = true,
  showTagline = false,
  animated = false,
  className = '',
}: DooderaLogoProps) {
  const uid = useId().replace(/:/g, '');
  const dims = SIZE_MAP[size];
  const isLight = variant === 'light';

  const gradA = `doodera-ga-${uid}`;
  const gradB = `doodera-gb-${uid}`;
  const gradBevel = `doodera-gv-${uid}`;

  return (
    <span className={`inline-flex items-center ${dims.gap} select-none ${className}`}>
      <svg
        width={dims.mark}
        height={dims.mark}
        viewBox="0 0 80 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Doodera monogram emblem"
        className="shrink-0"
      >
        <defs>
          {isLight ? (
            <>
              <linearGradient id={gradA} x1="8" y1="8" x2="48" y2="56" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#65E6D8" />
                <stop offset="52%" stopColor="#00A896" />
                <stop offset="100%" stopColor="#0B7A70" />
              </linearGradient>
              <linearGradient id={gradB} x1="72" y1="8" x2="32" y2="56" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#E8F0FC" />
                <stop offset="100%" stopColor="#CFE1F2" />
              </linearGradient>
              <linearGradient id={gradBevel} x1="40" y1="10" x2="40" y2="54" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#9DD6D0" stopOpacity="0.72" />
              </linearGradient>
            </>
          ) : (
            <>
              <linearGradient id={gradA} x1="8" y1="8" x2="48" y2="56" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#00A896" />
                <stop offset="52%" stopColor="#00897B" />
                <stop offset="100%" stopColor="#0B3B91" />
              </linearGradient>
              <linearGradient id={gradB} x1="72" y1="8" x2="32" y2="56" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0B3B91" />
                <stop offset="55%" stopColor="#072766" />
                <stop offset="100%" stopColor="#041536" />
              </linearGradient>
              <linearGradient id={gradBevel} x1="40" y1="10" x2="40" y2="54" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0B3B91" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#00A896" stopOpacity="0.8" />
              </linearGradient>
            </>
          )}
        </defs>

        {/* Left sculptural D */}
        <path
          d="M11 11H27C41.359 11 50 20.178 50 32C50 43.822 41.359 53 27 53H11V11Z"
          stroke={`url(#${gradA})`}
          strokeWidth="6.2"
          strokeLinejoin="miter"
          className={animated ? 'monogram-draw' : undefined}
        />

        {/* Right interlocking mirrored sculptural D */}
        <path
          d="M69 53H53C38.641 53 30 43.822 30 32C30 20.178 38.641 11 53 11H69V53Z"
          stroke={`url(#${gradB})`}
          strokeWidth="6.2"
          strokeLinejoin="miter"
          className={animated ? 'monogram-draw' : undefined}
          style={animated ? { animationDelay: '0.18s' } : undefined}
        />

        {/* Front weave overlap highlight (creates authentic 3D interlocking depth) */}
        <path
          d="M30 32C30 20.178 38.641 11 53 11"
          stroke={`url(#${gradBevel})`}
          strokeWidth="6.2"
          strokeLinecap="butt"
          opacity="0.98"
        />

        {/* Precision shadow notch separating inner weave */}
        <path
          d="M27 53C41.359 53 50 43.822 50 32"
          stroke={`url(#${gradA})`}
          strokeWidth="6.2"
          strokeLinecap="butt"
        />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display-luxury font-medium uppercase ${dims.text} ${
              isLight ? 'text-[#EEF5FB]' : 'text-[#072766]'
            }`}
          >
            Doodera
          </span>
          {showTagline && (
            <span
              className={`mt-1.5 text-[9px] uppercase tracking-[0.44em] font-medium ${
                isLight ? 'text-[#9DD6D0]' : 'text-[#0B3B91]/85'
              }`}
            >
              Sculpted Futurism
            </span>
          )}
        </span>
      )}
    </span>
  );
}
