import Image from "next/image";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function ProductsHeroSection() {
  const { hero } = companyData.productsPage;

  return (
    <section className="relative lg:min-h-[100svh] flex flex-col justify-start gap-8 lg:gap-0 lg:justify-center overflow-hidden bg-[#11100E] pt-20 pb-14 sm:pb-20 lg:py-28">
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

      {/* Desktop Full-Viewport Right-Aligned Bottle Stage */}
      <div className="hidden lg:block absolute inset-0 bg-[#11100E]">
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
          className="absolute inset-0 bg-gradient-to-r from-[#11100E] via-[#11100E]/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-[#11100E]/30 to-transparent"
        />
      </div>

      <Container size="wide" className="relative z-10 mt-4 lg:mt-0">
        <SectionTransition className="max-w-2xl">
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
