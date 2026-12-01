"use client";

import type { ReactNode } from "react";
import { useLayoutEffect, useRef } from "react";
import { registerGsap } from "@/animations/gsapConfig";
import { animateEditorialReveal } from "@/animations/scrollAnimations";

interface SectionTransitionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function SectionTransition({
  children,
  className = "",
  delay = 0,
  y = 24,
}: SectionTransitionProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const gsap = registerGsap();
    const ctx = gsap.context(() => {
      animateEditorialReveal(el, { delay, y });
    }, ref);

    return () => ctx.revert();
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
