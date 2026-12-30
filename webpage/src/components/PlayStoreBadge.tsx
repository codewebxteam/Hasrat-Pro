interface PlayStoreBadgeProps {
  variant?: 'light' | 'dark';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
}

/**
 * Clean Google Play Store download button matching our Royal Blue & Teal app theme.
 * `xs` renders a compact single-line "Download App" pill ideal for phone headers.
 */
export function PlayStoreBadge({
  variant = 'light',
  size = 'md',
  onClick,
  className = '',
}: PlayStoreBadgeProps) {
  const isLight = variant === 'light';

  if (size === 'xs') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Download App from Google Play"
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10.5px] font-semibold tracking-wide whitespace-nowrap transition-all duration-300 cursor-pointer select-none ${
          isLight
            ? 'bg-[#EEF5FB] border-[#EEF5FB] text-[#041536] hover:bg-[#FFFFFF]'
            : 'bg-[#072766] border-[#0B3B91] text-[#EEF5FB] hover:bg-[#0B3B91]'
        } ${className}`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0"
        >
          <path
            d="M3.609 2.34a1.5 1.5 0 0 0-.609 1.21v16.9a1.5 1.5 0 0 0 .609 1.21l.064.048L13.14 12.24v-.48L3.673 2.292l-.064.048Z"
            fill="currentColor"
          />
          <path
            d="m16.294 15.396-3.154-3.156v-.48l3.155-3.155.07.04 3.74 2.125c1.068.607 1.068 1.6 0 2.208l-3.74 2.124-.071.034Z"
            fill="currentColor"
            fillOpacity="0.6"
          />
          <path
            d="m16.365 15.362-3.225-3.226-9.531 9.53c.352.374.933.42 1.588.048l11.168-6.352Z"
            fill="currentColor"
            fillOpacity="0.8"
          />
          <path
            d="M16.365 8.638 5.197 2.286c-.655-.372-1.236-.326-1.588.048l9.531 9.53 3.225-3.226Z"
            fill="currentColor"
            fillOpacity="0.45"
          />
        </svg>
        <span>Download App</span>
      </button>
    );
  }

  const sizeStyles =
    size === 'sm'
      ? 'px-4 py-2 gap-2.5'
      : size === 'lg'
        ? 'px-7 py-4 gap-3.5'
        : 'px-5 py-3 gap-3';

  const iconSize = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-7 w-7' : 'h-6 w-6';
  const topLabelSize = size === 'sm' ? 'text-[8px]' : 'text-[9px]';
  const mainLabelSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Download Doodera on Google Play Store"
      className={`group inline-flex items-center rounded-full border transition-all duration-300 cursor-pointer select-none ${sizeStyles} ${
        isLight
          ? 'bg-[#EEF5FB] border-[#EEF5FB] text-[#041536] hover:bg-[#FFFFFF] shadow-[0_14px_40px_rgba(0,0,0,0.28)]'
          : 'bg-[#072766] border-[#0B3B91] text-[#EEF5FB] hover:bg-[#0B3B91] shadow-[0_12px_34px_rgba(7,39,102,0.2)]'
      } ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${iconSize} shrink-0 transition-transform duration-300 group-hover:scale-105`}
      >
        <path
          d="M3.609 2.34a1.5 1.5 0 0 0-.609 1.21v16.9a1.5 1.5 0 0 0 .609 1.21l.064.048L13.14 12.24v-.48L3.673 2.292l-.064.048Z"
          fill="currentColor"
          fillOpacity="0.95"
        />
        <path
          d="m16.294 15.396-3.154-3.156v-.48l3.155-3.155.07.04 3.74 2.125c1.068.607 1.068 1.6 0 2.208l-3.74 2.124-.071.034Z"
          fill="currentColor"
          fillOpacity="0.58"
        />
        <path
          d="m16.365 15.362-3.225-3.226-9.531 9.53c.352.374.933.42 1.588.048l11.168-6.352Z"
          fill="currentColor"
          fillOpacity="0.78"
        />
        <path
          d="M16.365 8.638 5.197 2.286c-.655-.372-1.236-.326-1.588.048l9.531 9.53 3.225-3.226Z"
          fill="currentColor"
          fillOpacity="0.4"
        />
      </svg>

      <span className="flex flex-col items-start leading-none text-left">
        <span className={`${topLabelSize} uppercase tracking-[0.22em] font-medium opacity-75`}>
          {size === 'sm' ? 'Play Store' : 'Get it on'}
        </span>
        <span className={`${mainLabelSize} font-display-luxury font-semibold tracking-wide mt-0.5`}>
          {size === 'sm' ? 'Download App' : 'Google Play'}
        </span>
      </span>
    </button>
  );
}
