"use client";

import { registerGsap } from "@/animations/gsapConfig";

export interface RevealOptions {
  y?: number;
  duration?: number;
  delay?: number;
  start?: string;
}

/**
 * Registers a subtle editorial rise reveal on a target element inside a GSAP context.
 * Never leaves elements permanently hidden if already in or above the viewport.
 */
export function animateEditorialReveal(
  element: HTMLElement | null,
  options: RevealOptions = {}
) {
  if (!element || typeof window === "undefined") return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReduced) return;

  const gsap = registerGsap();
  const { y = 20, duration = 0.85, delay = 0, start = "top 95%" } = options;

  return gsap.fromTo(
    element,
    { y },
    {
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
 * Registers a gentle scale settle on an image wrapper without clipping or hiding the image.
 */
export function animateImageCurtain(
  container: HTMLElement | null,
  imageElement?: HTMLElement | null
) {
  if (!container || !imageElement || typeof window === "undefined") return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReduced) return;

  const gsap = registerGsap();

  return gsap.fromTo(
    imageElement,
    { scale: 1.04 },
    {
      scale: 1,
      duration: 1.15,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: container,
        start: "top 92%",
        once: true,
      },
    }
  );
}
