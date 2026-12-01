import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "ghost";
  showArrow?: boolean;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  showArrow = false,
  disabled = false,
  className = "",
  ariaLabel,
}: ButtonProps) {
  const baseClasses =
    "group inline-flex items-center justify-center gap-3 px-6 py-3.5 text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#D8C29B] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer min-h-[44px]";

  const variantClasses =
    variant === "primary"
      ? "border border-[#B18A52]/70 bg-[#1B1814]/80 text-[#F2EBDD] hover:border-[#D8C29B] hover:bg-[#B18A52]/15"
      : variant === "secondary"
        ? "border border-[#D8C29B]/25 bg-transparent text-[#D8C29B] hover:border-[#B18A52] hover:text-[#F2EBDD]"
        : "border border-transparent px-0 py-2 text-[#D8C29B] hover:text-[#F2EBDD]";

  const content = (
    <>
      <span>{children}</span>
      {showArrow ? (
        <ArrowRight
          className="h-3.5 w-3.5 text-[#B18A52] transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        className={`${baseClasses} ${variantClasses} ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {content}
    </button>
  );
}
