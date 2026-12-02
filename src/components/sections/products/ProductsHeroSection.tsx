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
      className="relative lg:min-h-[100svh] flex flex-col justify-start gap-8 lg:gap-0 lg:justify-center overflow-hidden bg-[#11100E] pt-20 pb-14 sm:pb-20 lg:py-28"
    >
      {/* Mobile & Tablet Clean Uncropped Bottle Frame */}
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

      {/* Desktop Full-Viewport Bottle Stage with Home-Matched Reveal & Parallax */}
      <div
        ref={mediaParallaxRef}
        className="hidden lg:block absolute inset-0 will-change-transform bg-[#11100E]"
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
            className="object-contain object-right"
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

      <HeroAmbientChrome />

      <Container size="wide" className="relative z-10 mt-4 lg:mt-0">
        <div className="max-w-2xl pl-6 sm:pl-8">
          <p
            ref={(el) => {
              staggerItemsRef.current[0] = el;
            }}
            className="text-eyebrow text-[#B18A52] mb-4 inline-flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#B18A52]/75" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1
            ref={(el) => {
              staggerItemsRef.current[1] = el;
            }}
            className="font-editorial font-normal tracking-[-0.02em] text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.03] text-[#F2EBDD]"
          >
            {hero.heading}
          </h1>

          <p
            ref={(el) => {
              staggerItemsRef.current[2] = el;
            }}
            className="mt-5 font-editorial italic text-xl sm:text-2xl text-[#D8C29B]"
          >
            {companyData.home.signatureCollection.heading}
          </p>

          <p
            ref={(el) => {
              staggerItemsRef.current[3] = el;
            }}
            className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#A69B89]"
          >
            {hero.description}
          </p>

          <div
            ref={(el) => {
              staggerItemsRef.current[4] = el;
            }}
            className="mt-7 flex flex-wrap items-center gap-4"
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
