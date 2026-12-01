"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface VideoBackgroundProps {
  src: string;
  poster: string;
  mobileFallbackImage: string;
  alt: string;
  priority?: boolean;
  className?: string;
  objectPosition?: string;
  objectFit?: "cover" | "contain";
}

/**
 * Progressive ambient video player:
 * - Renders the optimized static image immediately so initial render is never blocked.
 * - On desktop without reduced-motion, lazy-loads the looping muted MP4 once near viewport.
 * - Falls back seamlessly to the crisp static image on mobile or reduced motion.
 */
export function VideoBackground({
  src,
  poster,
  mobileFallbackImage,
  alt,
  priority = false,
  className = "",
  objectPosition = "object-center",
  objectFit = "cover",
}: VideoBackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const prefersReducedMotion = useReducedMotion();
  const [shouldLoadVideo, setShouldLoadVideo] = useState(priority);
  const [videoReady, setVideoReady] = useState(false);

  const allowVideo = isDesktop && !prefersReducedMotion;

  useEffect(() => {
    if (!allowVideo || shouldLoadVideo) return;

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [allowVideo, shouldLoadVideo]);

  const fitClass = objectFit === "contain" ? "object-contain" : "object-cover";

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden bg-[#11100E] ${className}`}
    >
      <Image
        src={mobileFallbackImage || poster}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        sizes="100vw"
        className={`${fitClass} ${objectPosition}`}
      />

      {allowVideo && shouldLoadVideo ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload={priority ? "metadata" : "none"}
          poster={poster}
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full ${fitClass} ${objectPosition} transition-opacity duration-1000 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
