import Image from "next/image";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function ContactHeroSection() {
  const { hero } = companyData.contactPage;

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
          className="absolute inset-0 bg-gradient-to-r from-[#11100E]/80 via-[#11100E]/30 to-transparent"
        />
      </div>

      <Container size="wide" className="relative z-10">
        <SectionTransition className="max-w-3xl">
          <SectionHeading
            eyebrow={hero.eyebrow}
            heading={hero.heading}
            description={hero.description}
            as="h1"
            size="hero"
          />
        </SectionTransition>
      </Container>
    </section>
  );
}
