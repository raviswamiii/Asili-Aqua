import Image from "next/image";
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
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src="/images/brand-logo.png"
        alt={logo.alt}
        width={357}
        height={499}
        priority={compact}
        className={
          compact
            ? "h-8 sm:h-9 md:h-10 lg:h-11 w-auto object-contain"
            : showSubmark
              ? "h-16 sm:h-[72px] w-auto object-contain"
              : "h-14 sm:h-16 w-auto object-contain"
        }
      />
    </span>
  );
}
