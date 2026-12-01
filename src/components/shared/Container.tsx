import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}

export function Container({
  children,
  className = "",
  size = "default",
}: ContainerProps) {
  const maxWidthClass =
    size === "narrow"
      ? "max-w-5xl"
      : size === "wide"
        ? "max-w-[1440px]"
        : "max-w-7xl";

  return (
    <div
      className={`mx-auto w-full px-5 sm:px-8 lg:px-12 ${maxWidthClass} ${className}`}
    >
      {children}
    </div>
  );
}
