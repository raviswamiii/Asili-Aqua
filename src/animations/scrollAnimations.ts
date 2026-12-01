"use client";

import { registerGsap } from "@/animations/gsapConfig";

export interface RevealOptions {
  y?: number;
  duration?: number;
  delay?: number;
  start?: string;
}

/**
 * Registers a subtle editorial fade-and-rise reveal on a target element inside a GSAP context.
 */
export function animateEditorialReveal(
  element: HTMLElement | null,
  options: RevealOptions = {}
) {
  if (!element || typeof window === "undefined") return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const gsap = registerGsap();
  const { y = 26, duration = 0.95, delay = 0, start = "top 90%" } = options;

  return gsap.fromTo(
    element,
    { autoAlpha: 0, y },
    {
      autoAlpha: 1,
      y: 0,
      duration,
      delay,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: element,
        start,
        once: true,
      },
    }
  );
}

/**
 * Registers a clip-path curtain reveal and subtle scale settle on an image wrapper.
 */
export function animateImageCurtain(
  container: HTMLElement | null,
  imageElement?: HTMLElement | null
) {
  if (!container || typeof window === "undefined") return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const gsap = registerGsap();

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top 84%",
      once: true,
    },
  });

  tl.fromTo(
    container,
    { clipPath: "inset(8% 0% 8% 0%)", opacity: 0.45 },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      opacity: 1,
      duration: 1.15,
      ease: "power3.out",
      clearProps: "clipPath",
    }
  );

  if (imageElement) {
    tl.fromTo(
      imageElement,
      { scale: 1.07 },
      {
        scale: 1,
        duration: 1.35,
        ease: "power2.out",
        clearProps: "transform",
      },
      0
    );
  }

  return tl;
}
