"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { companyData } from "@/data/companyData";
import { registerGsap } from "@/animations/gsapConfig";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";

export function HeroSection() {
  const { hero } = companyData.home;
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaParallaxRef = useRef<HTMLDivElement | null>(null);
  const mediaLayerRef = useRef<HTMLDivElement | null>(null);
  const crestRef = useRef<HTMLDivElement | null>(null);
  const brandRef = useRef<HTMLParagraphElement | null>(null);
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

      if (crestRef.current) {
        tl.fromTo(
          crestRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.55 },
          0.06
        );
      }

      if (brandRef.current) {
        tl.fromTo(
          brandRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.55 },
          0.1
        );
      }

      if (eyebrowRef.current) {
        tl.fromTo(
          eyebrowRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.5 },
          0.14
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
      className="relative mt-14 sm:mt-16 md:mt-[72px] lg:mt-0 min-h-[calc(100svh-3.5rem)] sm:min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-72px)] lg:min-h-[100svh] flex items-end md:items-center overflow-hidden bg-[#11100E] pt-20 pb-9 sm:pt-24 sm:pb-12 md:py-16 lg:pt-24 lg:pb-16"
    >
      {/* Full-Screen Right-Aligned Bottle Campaign Layer */}
      <div
        ref={mediaParallaxRef}
        className="absolute inset-0 will-change-transform"
      >
        <div
          ref={mediaLayerRef}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[76%_center] sm:object-[74%_center] md:object-[70%_center] lg:object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#11100E]/75 via-[#11100E]/30 md:from-[#11100E] md:via-[#11100E]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-[#11100E]/80 via-[45%] to-[#11100E]/20 md:via-[#11100E]/30 md:via-[50%] md:to-[#11100E]/45"
          />
        </div>
      </div>

      {/* Centered Brand Crest above Left-Aligned Editorial Copy */}
      <Container size="wide" className="relative z-10">
        <div className="w-fit max-w-full md:max-w-md lg:max-w-xl text-left">
          <div className="w-full mb-3 sm:mb-3.5 lg:mb-4 text-center">
            <div
              ref={crestRef}
              className="flex items-center justify-center gap-3 sm:gap-4"
            >
              <span
                aria-hidden="true"
                className="h-px flex-1 max-w-[72px] sm:max-w-[110px] lg:max-w-[130px] bg-gradient-to-r from-transparent via-[#B18A52]/65 to-[#D8C29B]/90"
              />
              <Image
                src="/images/brand-logo.png"
                alt={companyData.brand.logo.alt}
                width={357}
                height={499}
                priority
                className="h-14 sm:h-16 md:h-[72px] lg:h-[84px] w-auto shrink-0 object-contain drop-shadow-[0_6px_22px_rgba(177,138,82,0.22)]"
              />
              <span
                aria-hidden="true"
                className="h-px flex-1 max-w-[72px] sm:max-w-[110px] lg:max-w-[130px] bg-gradient-to-l from-transparent via-[#B18A52]/65 to-[#D8C29B]/90"
              />
            </div>

            <p
              ref={brandRef}
              className="mt-2 sm:mt-2.5 font-editorial font-normal uppercase tracking-[0.14em] leading-none text-[1.6rem] sm:text-[2rem] md:text-[2.15rem] lg:text-[2.6rem] bg-gradient-to-b from-[#F3E2BA] via-[#D9B675] to-[#B18A52] bg-clip-text text-transparent"
            >
              {companyData.brand.logo.wordmark}
            </p>
          </div>

          <p
            ref={eyebrowRef}
            className="text-[11px] sm:text-xs lg:text-eyebrow tracking-[0.22em] sm:tracking-[0.24em] uppercase font-medium text-[#B18A52] mb-2.5 sm:mb-3.5 lg:mb-5 inline-flex items-center gap-2.5 sm:gap-3"
          >
            <span className="h-px w-5 sm:w-8 bg-[#B18A52]/75" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1 className="font-editorial font-normal uppercase tracking-[-0.015em] leading-[0.96] text-[clamp(2.25rem,9.5vw,3.5rem)] sm:text-[clamp(2.75rem,6.2vw,4rem)] lg:text-[clamp(3.25rem,5.6vw,5.5rem)] text-[#F2EBDD]">
            {hero.headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-0.5 sm:pb-1">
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
            className="mt-2.5 sm:mt-3.5 lg:mt-5 font-editorial italic text-[1.15rem] sm:text-2xl md:text-[1.65rem] lg:text-3xl text-[#D8C29B] leading-snug"
          >
            {hero.supportingHeadline}
          </p>

          <p
            ref={bodyRef}
            className="mt-2.5 sm:mt-3 lg:mt-3.5 max-w-md text-[13.5px] sm:text-[15px] lg:text-base leading-relaxed text-[#E7DEC9]/85 lg:text-[#A69B89]"
          >
            {hero.description}
          </p>

          <div
            ref={ctaRef}
            className="mt-5 sm:mt-6 lg:mt-8 flex flex-wrap items-center justify-start gap-3 sm:gap-4"
          >
            <Button
              href={hero.primaryCta.href}
              variant="primary"
              showArrow
              className="px-4 sm:px-6 text-[11px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em]"
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              href={hero.secondaryCta.href}
              variant="secondary"
              className="px-4 sm:px-6 text-[11px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em]"
            >
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>

     
    </section>
  );
}
