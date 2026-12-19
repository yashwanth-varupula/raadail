interface RaadailLogoProps {
  variant?: 'light' | 'dark'
  showSubtitle?: boolean
}

/**
 * Official RAADAIL geometric brand mark and wordmark using the official Deep Teal and Turquoise palette.
 */
export function RaadailLogo({
  variant = 'dark',
  showSubtitle = false,
}: RaadailLogoProps) {
  const isLightOnDark = variant === 'light'

  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="12"
          fill={isLightOnDark ? '#03434C' : '#02353C'}
          stroke={isLightOnDark ? 'rgba(193, 246, 237, 0.25)' : 'none'}
          strokeWidth={isLightOnDark ? 1.5 : 0}
        />
        <path
          d="M18 46V18H33.5C40.4 18 45 22 45 28C45 32.8 42.1 36.3 37.2 37.5L46 46H37.8L29.8 38H24.5V46H18ZM24.5 32.6H33.2C36.6 32.6 38.6 30.8 38.6 28C38.6 25.2 36.6 23.4 33.2 23.4H24.5V32.6Z"
          fill="#FFFFFF"
        />
        <circle cx="47" cy="18" r="5" fill="#3FD0C9" />
      </svg>
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            isLightOnDark ? 'text-white' : 'text-[#02353C]'
          }`}
        >
          RAADAIL
        </span>
        {showSubtitle ? (
          <span
            className={`mt-0.5 text-[9.5px] font-semibold tracking-[0.13em] uppercase ${
              isLightOnDark ? 'text-[#C1F6ED]/90' : 'text-[#526063]'
            }`}
          >
            IT &amp; Business Solutions
          </span>
        ) : null}
      </span>
    </span>
  )
}
