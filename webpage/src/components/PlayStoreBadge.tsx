interface PlayStoreBadgeProps {
  variant?: 'primary' | 'light' | 'dark';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
}

/**
 * Clean Google Play Store download pill matching the mobile app's
 * Royal Blue (#0B3B91) & Teal (#00A896) action buttons.
 */
export function PlayStoreBadge({
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
}: PlayStoreBadgeProps) {
  const toneClasses =
    variant === 'light'
      ? 'bg-[#FFFFFF] border-[#FFFFFF] text-[#0B3B91] hover:bg-[#EEF5FB] shadow-[0_8px_24px_rgba(7,39,102,0.18)]'
      : variant === 'dark'
        ? 'bg-[#072766] border-[#072766] text-[#FFFFFF] hover:bg-[#0B3B91] shadow-[0_8px_24px_rgba(7,39,102,0.2)]'
        : 'bg-[#0B3B91] border-[#0B3B91] text-[#FFFFFF] hover:bg-[#072766] shadow-[0_8px_24px_rgba(11,59,145,0.22)]';

  if (size === 'xs') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Download App from Google Play"
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer select-none ${toneClasses} ${className}`}
      >
        <PlayIcon className="h-3.5 w-3.5 shrink-0" />
        <span>Download App</span>
      </button>
    );
  }

  const sizeStyles =
    size === 'sm'
      ? 'px-4 py-2 gap-2'
      : size === 'lg'
        ? 'px-7 py-3.5 gap-3'
        : 'px-5 py-2.5 gap-2.5';

  const iconSize = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-6 w-6' : 'h-5 w-5';
  const topLabelSize = size === 'sm' ? 'text-[8.5px]' : 'text-[9.5px]';
  const mainLabelSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Download Doodera on Google Play Store"
      className={`group inline-flex items-center rounded-full border transition-all duration-200 cursor-pointer select-none ${sizeStyles} ${toneClasses} ${className}`}
    >
      <PlayIcon className={`${iconSize} shrink-0 transition-transform duration-200 group-hover:scale-105`} />

      <span className="flex flex-col items-start leading-none text-left">
        <span className={`${topLabelSize} uppercase tracking-[0.14em] font-semibold opacity-80`}>
          {size === 'sm' ? 'Play Store' : 'Get it on'}
        </span>
        <span className={`${mainLabelSize} font-display-app font-extrabold tracking-tight mt-0.5`}>
          {size === 'sm' ? 'Download App' : 'Google Play'}
        </span>
      </span>
    </button>
  );
}

function PlayIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3.609 2.34a1.5 1.5 0 0 0-.609 1.21v16.9a1.5 1.5 0 0 0 .609 1.21l.064.048L13.14 12.24v-.48L3.673 2.292l-.064.048Z"
        fill="currentColor"
      />
      <path
        d="m16.294 15.396-3.154-3.156v-.48l3.155-3.155.07.04 3.74 2.125c1.068.607 1.068 1.6 0 2.208l-3.74 2.124-.071.034Z"
        fill="currentColor"
        fillOpacity="0.65"
      />
      <path
        d="m16.365 15.362-3.225-3.226-9.531 9.53c.352.374.933.42 1.588.048l11.168-6.352Z"
        fill="currentColor"
        fillOpacity="0.82"
      />
      <path
        d="M16.365 8.638 5.197 2.286c-.655-.372-1.236-.326-1.588.048l9.531 9.53 3.225-3.226Z"
        fill="currentColor"
        fillOpacity="0.48"
      />
    </svg>
  );
}
