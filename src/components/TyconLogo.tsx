interface TyconLogoProps {
  size?: 'sm' | 'md';
  variant?: 'default' | 'inverted';
}

export function TyconLogo({ size = 'md', variant = 'default' }: TyconLogoProps) {
  const iconSize = size === 'sm' ? 28 : 32;
  const textColor = variant === 'inverted' ? 'text-white' : 'text-[#0F2942]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <rect
          width="36"
          height="36"
          rx="8"
          fill={variant === 'inverted' ? '#173A5C' : '#0F2942'}
        />
        <rect
          x="1.25"
          y="1.25"
          width="33.5"
          height="33.5"
          rx="6.75"
          stroke={variant === 'inverted' ? '#2DD4BF' : '#1E466E'}
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        {/* Architectural T-column + ledger balance stroke */}
        <path
          d="M9 11.5H27"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M18 11.5V25.5"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Balanced double-entry bars */}
        <path
          d="M10.5 21H14.5"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M10.5 25H14.5"
          stroke="#5EEAD4"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Reconciled emerald check mark */}
        <path
          d="M21 22.8L23.2 25L27.5 19.6"
          stroke="#2DD4BF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-bold tracking-tight whitespace-nowrap ${
          size === 'sm' ? 'text-base' : 'text-lg'
        } ${textColor}`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Tycon<span className={variant === 'inverted' ? 'text-teal-300' : 'text-[#0F766E]'}>Ledger</span>
      </span>
    </span>
  );
}
