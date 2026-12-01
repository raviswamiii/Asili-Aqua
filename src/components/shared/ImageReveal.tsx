"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { registerGsap } from "@/animations/gsapConfig";
import { animateImageCurtain } from "@/animations/scrollAnimations";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";

interface ImageRevealProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  aspectClass?: string;
  objectPosition?: string;
  className?: string;
  imageClassName?: string;
  caption?: string;
}

export function ImageReveal({
  src,
  alt,
  sizes,
  priority = false,
  aspectClass = "aspect-[4/3]",
  objectPosition = "object-center",
  className = "",
  imageClassName = "",
  caption,
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || priority) return;

    const gsap = registerGsap();
    const ctx = gsap.context(() => {
      animateImageCurtain(container, imageWrapRef.current);
    }, containerRef);

    return () => ctx.revert();
  }, [priority]);

  return (
    <figure className={`relative ${className}`}>
      <div
        ref={containerRef}
        className={`relative overflow-hidden bg-[#1B1814] border border-[#B18A52]/15 ${aspectClass}`}
      >
        <div
          ref={imageWrapRef}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            onLoad={() => setLoaded(true)}
            className={`object-cover ${objectPosition} transition-opacity duration-700 ${
              loaded ? "opacity-100" : "opacity-0"
            } ${imageClassName}`}
          />
        </div>
        {!loaded ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#1B1814] via-[#252019] to-[#11100E]"
          />
        ) : null}
      </div>

      {caption ? (
        <figcaption className="mt-3 text-xs tracking-[0.14em] uppercase text-[#A69B89]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
