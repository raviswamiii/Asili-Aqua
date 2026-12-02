"use client";

import type { RefObject } from "react";
import { useRef } from "react";
import { registerGsap } from "@/animations/gsapConfig";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

export interface HeroChoreographyRefs {
  sectionRef: RefObject<HTMLElement | null>;
  mediaParallaxRef: RefObject<HTMLDivElement | null>;
  mediaLayerRef: RefObject<HTMLDivElement | null>;
  staggerItemsRef: RefObject<(HTMLElement | null)[]>;
}

/**
 * Mirrors Home HeroSection's GSAP entrance (image scale-down/fade-in + staggered text)
 * and desktop ScrollTrigger parallax zoom/dim scrub without duplicating boilerplate.
 */
export function useHeroChoreography(): HeroChoreographyRefs {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaParallaxRef = useRef<HTMLDivElement | null>(null);
  const mediaLayerRef = useRef<HTMLDivElement | null>(null);
  const staggerItemsRef = useRef<(HTMLElement | null)[]>([]);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const gsap = registerGsap();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (mediaLayerRef.current) {
        tl.fromTo(
          mediaLayerRef.current,
          { scale: 1.05, opacity: 0.4 },
          { scale: 1, opacity: 1, duration: 0.9, ease: "power2.out" }
        );
      }

      const items = staggerItemsRef.current.filter(Boolean);
      if (items.length > 0) {
        tl.fromTo(
          items,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: "power3.out",
          },
          0.12
        );
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (!mediaParallaxRef.current) return;
        gsap.to(mediaParallaxRef.current, {
          scale: 1.07,
          yPercent: 4,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return {
    sectionRef,
    mediaParallaxRef,
    mediaLayerRef,
    staggerItemsRef,
  };
}
