import Image from "next/image";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function AboutHeroSection() {
  const { hero } = companyData.about;

  return (
    <section className="relative min-h-[92svh] sm:min-h-[100svh] flex items-end overflow-hidden bg-[#11100E] pt-32 pb-16 sm:pb-24">
      <div className="absolute inset-0">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-[#11100E]/45 to-[#11100E]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#11100E]/75 via-[#11100E]/25 to-transparent"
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
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#F2EBDD]/85">
            {hero.description}
          </p>
        </SectionTransition>
      </Container>
    </section>
  );
}
