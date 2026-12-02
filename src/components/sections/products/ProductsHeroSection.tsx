"use client";

import Image from "next/image";
import { companyData } from "@/data/companyData";
import { productsData } from "@/data/productsData";
import { useHeroChoreography } from "@/hooks/useHeroChoreography";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import {
  HeroAmbientChrome,
  HeroSpecStrip,
} from "@/components/shared/HeroAmbientChrome";

export function ProductsHeroSection() {
  const { hero, collection, signatureShowcase } = companyData.productsPage;
  const { brand } = companyData;
  const { sectionRef, mediaParallaxRef, mediaLayerRef, staggerItemsRef } =
    useHeroChoreography();

  const originName = brand.originLabel.split("·")[0]?.trim() || brand.name;
  const specs = [
    { label: "Archive Volume", value: `${productsData.length} Bottlings` },
    { label: "Estate Origin", value: originName },
    { label: "Featured", value: signatureShowcase.eyebrow },
  ];

  const scrollToCollection = () => {
    sectionRef.current?.nextElementSibling?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-label={hero.eyebrow}
      className="relative mt-14 sm:mt-16 md:mt-[72px] lg:mt-0 aspect-[16/9] lg:aspect-auto lg:min-h-[100svh] flex items-center overflow-hidden bg-[#11100E] py-4 sm:py-8 lg:py-28"
    >
      {/* Full-Viewport Bottle Stage with Home-Matched Reveal & Parallax */}
      <div
        ref={mediaParallaxRef}
        className="absolute inset-0 will-change-transform bg-[#11100E]"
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
            className="object-contain object-right lg:object-cover lg:object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#11100E]/92 via-[#11100E]/58 lg:from-[#11100E] lg:via-[#11100E]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#11100E]/80 via-transparent lg:from-[#11100E] lg:via-[#11100E]/30 to-[#11100E]/35 lg:to-[#11100E]/45"
          />
        </div>
      </div>

      <HeroAmbientChrome />

      <Container size="wide" className="relative z-10">
        <div className="max-w-[58%] sm:max-w-[60%] md:max-w-md lg:max-w-2xl">
          <p
            ref={(el) => {
              staggerItemsRef.current[0] = el;
            }}
            className="text-[10.5px] sm:text-[11px] lg:text-eyebrow tracking-[0.18em] sm:tracking-[0.24em] uppercase font-medium text-[#B18A52] mb-2.5 sm:mb-3 lg:mb-5 inline-flex items-center gap-2 sm:gap-3"
          >
            <span className="h-px w-4 sm:w-8 bg-[#B18A52]/75" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1
            ref={(el) => {
              staggerItemsRef.current[1] = el;
            }}
            className="font-editorial font-normal tracking-[-0.02em] text-[1.7rem] sm:text-4xl md:text-5xl lg:text-[clamp(3rem,6.4vw,6.25rem)] leading-[1.06] lg:leading-[0.95] text-[#F2EBDD]"
          >
            {hero.heading}
          </h1>

          <p
            ref={(el) => {
              staggerItemsRef.current[2] = el;
            }}
            className="mt-2.5 sm:mt-3 lg:mt-6 font-editorial italic text-sm sm:text-lg md:text-2xl lg:text-3xl text-[#D8C29B] leading-snug"
          >
            {companyData.home.signatureCollection.heading}
          </p>

          <p
            ref={(el) => {
              staggerItemsRef.current[3] = el;
            }}
            className="hidden sm:block mt-2.5 lg:mt-4 max-w-sm lg:max-w-md text-xs md:text-sm lg:text-base leading-relaxed text-[#F2EBDD]/80 lg:text-[#A69B89]"
          >
            {hero.description}
          </p>

          <div
            ref={(el) => {
              staggerItemsRef.current[4] = el;
            }}
            className="hidden md:flex mt-5 lg:mt-9 flex-wrap items-center gap-4"
          >
            <Button onClick={scrollToCollection} variant="primary" showArrow>
              {collection.eyebrow}
            </Button>
            <Button href={collection.modalLabels.inquireHref} variant="secondary">
              {collection.modalLabels.inquireCta}
            </Button>
          </div>

          
        </div>
      </Container>
    </section>
  );
}
