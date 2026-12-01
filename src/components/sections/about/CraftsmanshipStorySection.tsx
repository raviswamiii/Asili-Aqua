"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { companyData } from "@/data/companyData";
import { registerGsap } from "@/animations/gsapConfig";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function CraftsmanshipStorySection() {
  const { craftsmanshipStory } = companyData.about;
  const stages = craftsmanshipStory.stages;

  const pinRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useIsomorphicLayoutEffect(() => {
    const container = pinRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const gsap = registerGsap();
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const count = stages.length;
      gsap.to(
        {},
        {
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: `+=${count * 70}%`,
            pin: true,
            scrub: 0.35,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(count - 1, Math.floor(self.progress * count));
              setActiveIndex(idx);
            },
          },
        }
      );
    });

    return () => mm.revert();
  }, [stages.length]);

  const current = stages[activeIndex] ?? stages[0];

  return (
    <section
      aria-label={craftsmanshipStory.eyebrow}
      className="relative border-t border-[#B18A52]/15 bg-[#11100E]"
    >
      {/* Desktop Documentary Split Pinned Stage */}
      <div
        ref={pinRef}
        className="hidden lg:flex min-h-screen items-center py-20"
      >
        <Container size="wide">
          <div className="grid grid-cols-12 gap-12 items-center">
            {/* Left Documentary Monograph */}
            <div className="col-span-5 space-y-8">
              <SectionHeading
                eyebrow={craftsmanshipStory.eyebrow}
                heading={craftsmanshipStory.heading}
                description={craftsmanshipStory.description}
              />

              <div className="flex gap-2">
                {stages.map((stage, idx) => (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`px-4 py-2 text-xs tracking-[0.2em] uppercase border transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? "border-[#B18A52] bg-[#B18A52]/15 text-[#F2EBDD]"
                        : "border-[#B18A52]/20 text-[#A69B89] hover:border-[#B18A52]/50 hover:text-[#D8C29B]"
                    }`}
                  >
                    {stage.number}
                  </button>
                ))}
              </div>

              <div className="border-t border-[#B18A52]/20 pt-6 space-y-3">
                <p className="text-eyebrow text-[#B18A52]">{current.subtitle}</p>
                <h3 className="font-editorial text-4xl text-[#F2EBDD]">
                  {current.title}
                </h3>
                <p className="text-base leading-relaxed text-[#D8C29B]">
                  {current.description}
                </p>
                <p className="text-sm leading-relaxed text-[#A69B89]">
                  {current.detail}
                </p>
              </div>
            </div>

            {/* Right Framed Documentary Plate */}
            <div className="col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#B18A52]/25 bg-[#1B1814]">
                {stages.map((stage, idx) => (
                  <div
                    key={stage.number}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      idx === activeIndex
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-[1.03]"
                    }`}
                  >
                    <Image
                      src={stage.image}
                      alt={stage.imageAlt}
                      fill
                      sizes="58vw"
                      className="object-cover"
                    />
                  </div>
                ))}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-[#11100E]/82 border border-[#B18A52]/20 px-4 py-2.5 text-xs tracking-[0.16em] uppercase text-[#D8C29B]">
                  <span>Chapter {current.number}</span>
                  <span className="text-[#A69B89]">{current.title}</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Mobile & Tablet Vertical Documentary Cards */}
      <div className="lg:hidden py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow={craftsmanshipStory.eyebrow}
            heading={craftsmanshipStory.heading}
            description={craftsmanshipStory.description}
          />

          <div className="mt-12 space-y-10">
            {stages.map((stage) => (
              <article
                key={stage.number}
                className="border border-[#B18A52]/20 bg-[#1B1814]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={stage.image}
                    alt={stage.imageAlt}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-3">
                  <p className="text-eyebrow text-[#B18A52]">
                    Chapter {stage.number} · {stage.subtitle}
                  </p>
                  <h3 className="font-editorial text-3xl text-[#F2EBDD]">
                    {stage.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#D8C29B] leading-relaxed">
                    {stage.description}
                  </p>
                  <p className="text-sm text-[#A69B89] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
