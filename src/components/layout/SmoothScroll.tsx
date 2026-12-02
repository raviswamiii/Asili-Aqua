"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { registerGsap, ScrollTrigger } from "@/animations/gsapConfig";

/**
 * Smooth scrolling provider synced cleanly with GSAP ScrollTrigger.
 * Automatically bypassed when reduced motion is enabled or on coarse pointers.
 */
export function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isCoarsePointer) return;

    const gsap = registerGsap();
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const syncModalLock = () => {
      if (document.documentElement.dataset.modalOpen === "true") {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const observer = new MutationObserver(syncModalLock);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-modal-open"],
    });
    syncModalLock();

    return () => {
      observer.disconnect();
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return null;
}
