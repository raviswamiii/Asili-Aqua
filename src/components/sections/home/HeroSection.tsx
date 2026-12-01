"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { companyData } from "@/data/companyData";
import { registerGsap } from "@/animations/gsapConfig";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { VideoBackground } from "@/components/shared/VideoBackground";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";

export function HeroSection() {
  const { hero } = companyData.home;
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaParallaxRef = useRef<HTMLDivElement | null>(null);
  const mediaLayerRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const supportingRef = useRef<HTMLParagraphElement | null>(null);
  const bodyRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);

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

      if (eyebrowRef.current) {
        tl.fromTo(
          eyebrowRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.5 },
          0.1
        );
      }

      const validLines = lineRefs.current.filter(Boolean);
      if (validLines.length > 0) {
        tl.fromTo(
          validLines,
          { yPercent: 100, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.18
        );
      }

      if (supportingRef.current) {
        tl.fromTo(
          supportingRef.current,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          0.32
        );
      }

      if (bodyRef.current) {
        tl.fromTo(
          bodyRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          0.4
        );
      }

      if (ctaRef.current) {
        tl.fromTo(
          ctaRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.55 },
          0.48
        );
      }

      if (scrollHintRef.current) {
        tl.fromTo(
          scrollHintRef.current,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.5 },
          0.65
        );
      }

      // Desktop scroll-linked subtle hero bottle scale/dimming on separate wrapper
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

  return (
    <section
      ref={sectionRef}
      aria-label={hero.eyebrow}
      className="relative lg:min-h-[100svh] flex flex-col justify-start gap-8 lg:gap-0 lg:justify-center overflow-hidden bg-[#11100E] pt-20 pb-14 sm:pb-20 lg:py-28"
    >
      {/* Mobile & Tablet Clean Stacked Cinema Bottle */}
      <div className="relative aspect-[16/9] w-full overflow-hidden lg:hidden bg-[#11100E]">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-contain object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-transparent to-[#11100E]/35"
        />
      </div>

      {/* Desktop Full-Screen Right-Aligned Video/Bottle Campaign Layer */}
      <div
        ref={mediaParallaxRef}
        className="hidden lg:block absolute inset-0 will-change-transform"
      >
        <div
          ref={mediaLayerRef}
          className="relative h-full w-full will-change-transform"
        >
          <VideoBackground
            src={hero.video.src}
            poster={hero.video.poster}
            mobileFallbackImage={hero.video.mobileFallbackImage}
            alt={hero.imageAlt}
            priority
            objectFit="contain"
            objectPosition="object-right"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#11100E] via-[#11100E]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-[#11100E]/30 to-[#11100E]/45"
          />
        </div>
      </div>

      {/* Left Negative Space Editorial Copy */}
      <Container size="wide" className="relative z-10 mt-4 lg:mt-0">
        <div className="max-w-2xl">
          <p
            ref={eyebrowRef}
            className="text-eyebrow text-[#B18A52] mb-4 sm:mb-5 inline-flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#B18A52]/70" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1 className="text-hero text-[#F2EBDD]">
            {hero.headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-1">
                <span
                  ref={(el) => {
                    lineRefs.current[index] = el;
                  }}
                  className="block will-change-transform"
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            ref={supportingRef}
            className="mt-5 sm:mt-6 font-editorial italic text-2xl sm:text-3xl text-[#D8C29B] leading-snug"
          >
            {hero.supportingHeadline}
          </p>

          <p
            ref={bodyRef}
            className="mt-3 sm:mt-4 max-w-md text-sm sm:text-base leading-relaxed text-[#A69B89]"
          >
            {hero.description}
          </p>

          <div
            ref={ctaRef}
            className="mt-7 sm:mt-9 flex flex-wrap items-center gap-4"
          >
            <Button href={hero.primaryCta.href} variant="primary" showArrow>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>

      {/* Minimal Scroll Indicator */}
      <div
        ref={scrollHintRef}
        className="pointer-events-none absolute bottom-6 left-5 sm:left-8 lg:left-12 z-10 hidden lg:flex items-center gap-3 text-[10px] tracking-[0.26em] uppercase text-[#A69B89]"
      >
        <ArrowDown
          className="h-3.5 w-3.5 text-[#B18A52] animate-bounce"
          aria-hidden="true"
        />
        <span>{hero.scrollLabel}</span>
      </div>
    </section>
  );
}
