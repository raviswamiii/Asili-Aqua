import { companyData } from "@/data/companyData";

interface BrandLogoProps {
  compact?: boolean;
  showSubmark?: boolean;
  className?: string;
}

export function BrandLogo({
  compact = false,
  showSubmark = false,
  className = "",
}: BrandLogoProps) {
  const { logo } = companyData.brand;

  return (
    <span className={`inline-flex items-center gap-3.5 ${className}`}>
      <svg
        width={compact ? 30 : 34}
        height={compact ? 30 : 34}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M32 8L48 17.5V37.5C48 47 40.5 53.6 32 56.5C23.5 53.6 16 47 16 37.5V17.5L32 8Z"
          stroke="#B18A52"
          strokeWidth="1.5"
        />
        <path
          d="M32 13.5L43 20.2V36.5C43 43.3 37.8 48.2 32 50.5C26.2 48.2 21 43.3 21 36.5V20.2L32 13.5Z"
          stroke="#D8C29B"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        <text
          x="32"
          y="36"
          textAnchor="middle"
          fill="#D8C29B"
          fontSize="14"
          fontFamily="Georgia, serif"
          letterSpacing="1.5"
        >
          {logo.mark}
        </text>
      </svg>

      <span className="flex flex-col leading-none">
        <span className="font-editorial text-lg sm:text-xl tracking-[0.22em] text-[#F2EBDD] uppercase">
          {logo.wordmark}
        </span>
        {showSubmark ? (
          <span className="mt-1 text-[9px] tracking-[0.28em] text-[#A69B89] uppercase">
            {logo.submark}
          </span>
        ) : null}
      </span>
    </span>
  );
}
