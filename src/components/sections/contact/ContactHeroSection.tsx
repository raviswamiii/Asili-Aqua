"use client";

import Image from "next/image";
import { companyData } from "@/data/companyData";
import { useHeroChoreography } from "@/hooks/useHeroChoreography";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import {
  HeroAmbientChrome,
  HeroSpecStrip,
} from "@/components/shared/HeroAmbientChrome";

export function ContactHeroSection() {
  const { hero, introduction, contactInfo, form } = companyData.contactPage;
  const { closing } = companyData.about;
  const { sectionRef, mediaParallaxRef, mediaLayerRef, staggerItemsRef } =
    useHeroChoreography();

  const specs = [
    { label: contactInfo.emailLabel, value: contactInfo.email },
    { label: contactInfo.phoneLabel, value: contactInfo.phone },
    {
      label: contactInfo.hoursLabel,
      value: contactInfo.businessHours[0]?.hours ?? "",
    },
  ];

  const scrollToForm = () => {
    sectionRef.current?.nextElementSibling?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-label={hero.eyebrow}
      className="relative mt-14 sm:mt-16 md:mt-[72px] lg:mt-0 min-h-[calc(100svh-3.5rem)] sm:min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-72px)] lg:min-h-[100svh] flex items-end md:items-center overflow-hidden bg-[#11100E] pt-24 pb-10 sm:pt-28 sm:pb-14 md:py-20 lg:py-28"
    >
      {/* Background Image with Home-Matched Reveal & Scroll Parallax */}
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
            className="object-cover object-[76%_center] sm:object-[72%_center] md:object-[68%_center] lg:object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-[#11100E]/80 via-[45%] to-[#11100E]/20 md:via-[#11100E]/45 md:via-[50%] md:to-[#11100E]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#11100E]/75 via-[#11100E]/30 md:from-[#11100E]/90 md:via-[#11100E]/45 to-transparent"
          />
        </div>
      </div>

      <HeroAmbientChrome />

      <Container size="wide" className="relative z-10">
        <div className="max-w-lg md:max-w-md lg:max-w-2xl">
          <p
            ref={(el) => {
              staggerItemsRef.current[0] = el;
            }}
            className="text-[11px] sm:text-xs lg:text-eyebrow tracking-[0.22em] sm:tracking-[0.24em] uppercase font-medium text-[#B18A52] mb-2.5 sm:mb-3.5 lg:mb-5 inline-flex items-center gap-2.5 sm:gap-3"
          >
            <span className="h-px w-5 sm:w-8 bg-[#B18A52]/75" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1
            ref={(el) => {
              staggerItemsRef.current[1] = el;
            }}
            className="font-editorial font-normal tracking-[-0.02em] text-[clamp(2.35rem,9.5vw,3.75rem)] leading-[0.98] sm:text-[clamp(2.85rem,7vw,4.75rem)] lg:text-[clamp(3rem,6.4vw,6.25rem)] lg:leading-[0.95] text-[#F2EBDD]"
          >
            {hero.heading}
          </h1>

          <p
            ref={(el) => {
              staggerItemsRef.current[2] = el;
            }}
            className="mt-3 sm:mt-4 lg:mt-6 font-editorial italic text-[1.15rem] sm:text-2xl md:text-[1.65rem] lg:text-3xl text-[#D8C29B] leading-snug"
          >
            {introduction.heading}
          </p>

          <p
            ref={(el) => {
              staggerItemsRef.current[3] = el;
            }}
            className="mt-3 sm:mt-3.5 lg:mt-4 max-w-md text-[13.5px] sm:text-[15px] lg:text-base leading-relaxed text-[#E7DEC9]/85 lg:text-[#A69B89]"
          >
            {hero.description}
          </p>

          <div
            ref={(el) => {
              staggerItemsRef.current[4] = el;
            }}
            className="mt-6 sm:mt-7 lg:mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <Button
              onClick={scrollToForm}
              variant="primary"
              showArrow
              className="px-4 sm:px-6 text-[11px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em]"
            >
              {form.heading}
            </Button>
            <Button
              href={closing.cta.href}
              variant="secondary"
              className="px-4 sm:px-6 text-[11px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em]"
            >
              {closing.cta.label}
            </Button>
          </div>

         
        </div>
      </Container>
    </section>
  );
}
