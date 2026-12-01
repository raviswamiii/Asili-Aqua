import Image from "next/image";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function AboutHeroSection() {
  const { hero } = companyData.about;

  return (
    <section className="relative min-h-[76svh] flex items-end overflow-hidden bg-[#11100E] pt-32 pb-16 sm:pb-24">
      <div className="absolute inset-0">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-[#11100E]/65 to-[#11100E]/55"
        />
      </div>

      <Container size="wide" className="relative z-10">
        <SectionTransition className="max-w-4xl">
          <SectionHeading
            eyebrow={hero.eyebrow}
            heading={hero.heading}
            as="h1"
            size="hero"
          />
          <p className="mt-6 text-xs tracking-[0.22em] uppercase text-[#D8C29B]">
            {hero.subheading}
          </p>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#A69B89]">
            {hero.description}
          </p>
        </SectionTransition>
      </Container>
    </section>
  );
}
