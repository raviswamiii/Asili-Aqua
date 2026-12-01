"use client";

import Image from "next/image";
import { useRef } from "react";
import { companyData } from "@/data/companyData";
import { productsData } from "@/data/productsData";
import { registerGsap } from "@/animations/gsapConfig";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { VideoBackground } from "@/components/shared/VideoBackground";
import { Button } from "@/components/shared/Button";

export function SignatureShowcaseSection() {
  const { signatureShowcase, collection } = companyData.productsPage;
  const featured =
    productsData.find((p) => p.slug === signatureShowcase.featuredProductSlug) ??
    productsData[0];

  const sectionRef = useRef<HTMLElement | null>(null);
  const bottleCardRef = useRef<HTMLDivElement | null>(null);
  const macroFrameRef = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const gsap = registerGsap();
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (bottleCardRef.current) {
        gsap.fromTo(
          bottleCardRef.current,
          { y: 24 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (macroFrameRef.current) {
        gsap.fromTo(
          macroFrameRef.current,
          { clipPath: "inset(6% 0% 6% 0%)", opacity: 0.65 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: macroFrameRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  if (!featured) return null;

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-[#B18A52]/15 bg-[#1B1814] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
          {/* Left: Macro Video + Bottle Portrait */}
          <div className="lg:col-span-6 space-y-6">
            <div
              ref={macroFrameRef}
              className="relative aspect-[4/3] w-full overflow-hidden border border-[#B18A52]/25 bg-[#11100E]"
            >
              <VideoBackground
                src={signatureShowcase.video.src}
                poster={signatureShowcase.video.poster}
                mobileFallbackImage={signatureShowcase.video.mobileFallbackImage}
                alt={signatureShowcase.macroImageAlt}
              />
            </div>

            <div className="grid grid-cols-2 gap-6 items-center">
              <div
                ref={bottleCardRef}
                className="relative aspect-[3/4] overflow-hidden border border-[#B18A52]/20 bg-[#11100E]"
              >
                <Image
                  src={featured.bottleImage}
                  alt={featured.primaryImageAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-3">
                <p className="text-eyebrow text-[#B18A52]">
                  {featured.category}
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#F2EBDD]">
                  {featured.name}
                </h3>
                {featured.caskType ? (
                  <p className="text-xs leading-relaxed text-[#A69B89]">
                    {featured.caskType}
                  </p>
                ) : null}
              </div>
            </div>
          </div>

          {/* Right: Editorial Character & Tasting Notes */}
          <div className="lg:col-span-6 space-y-8">
            <SectionHeading
              eyebrow={signatureShowcase.eyebrow}
              heading={signatureShowcase.heading}
              description={signatureShowcase.description}
            />

            <p className="text-sm sm:text-base leading-relaxed text-[#D8C29B]">
              {featured.fullDescription}
            </p>

            <div className="divide-y divide-[#B18A52]/20 border-y border-[#B18A52]/20">
              <div className="py-4">
                <p className="text-eyebrow text-[#B18A52]">
                  {collection.modalLabels.aroma}
                </p>
                <p className="mt-1.5 text-sm text-[#F2EBDD]/90">
                  {featured.aroma}
                </p>
              </div>
              <div className="py-4">
                <p className="text-eyebrow text-[#B18A52]">
                  {collection.modalLabels.flavour}
                </p>
                <p className="mt-1.5 text-sm text-[#F2EBDD]/90">
                  {featured.flavour}
                </p>
              </div>
              <div className="py-4">
                <p className="text-eyebrow text-[#B18A52]">
                  {collection.modalLabels.finish}
                </p>
                <p className="mt-1.5 text-sm text-[#F2EBDD]/90">
                  {featured.finish}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                href={collection.modalLabels.inquireHref}
                variant="primary"
                showArrow
              >
                {collection.modalLabels.inquireCta}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
