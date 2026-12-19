interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  monogramOnly?: boolean;
}

/**
 * Replaceable silver/chrome M monogram placeholder with MONTRILOGE wordmark.
 * Swap this component's SVG with the finalized official logo image asset when supplied.
 */
export function BrandMark({ size = 'md', monogramOnly = false }: BrandMarkProps) {
  const iconSize = size === 'lg' ? 48 : size === 'sm' ? 24 : 28;
  const textClass =
    size === 'lg'
      ? 'text-2xl tracking-[0.26em]'
      : size === 'sm'
        ? 'text-sm tracking-[0.22em]'
        : 'text-base tracking-[0.22em]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="mtlChrome" x1="4" y1="6" x2="44" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4F5F7" />
            <stop offset="42%" stopColor="#C0B9CC" />
            <stop offset="72%" stopColor="#6E707A" />
            <stop offset="100%" stopColor="#EAEBED" />
          </linearGradient>
        </defs>
        <rect x="1.5" y="1.5" width="45" height="45" rx="8" stroke="url(#mtlChrome)" strokeOpacity="0.45" strokeWidth="1.25" fill="#121419" />
        <path
          d="M11 35V13.5L24 26.5L37 13.5V35"
          stroke="url(#mtlChrome)"
          strokeWidth="3.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path d="M24 31.5V35.5" stroke="#287BFF" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      {!monogramOnly && (
        <span
          className={`font-[var(--font-display)] font-semibold chrome-text ${textClass}`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          MONTRILOGE
        </span>
      )}
    </span>
  );
}
