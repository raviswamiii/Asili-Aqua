import Image from "next/image";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function ProductsHeroSection() {
  const { hero } = companyData.productsPage;

  return (
    <section className="relative min-h-[92svh] sm:min-h-[100svh] flex items-end lg:items-center overflow-hidden bg-[#11100E] pt-28 pb-16 sm:pb-24 lg:py-28">
      <div className="absolute inset-0 bg-[#11100E]">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-contain object-top sm:object-right-bottom lg:object-contain lg:object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#11100E] via-[#11100E]/70 to-transparent lg:via-[#11100E]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#11100E] via-[#11100E]/35 to-transparent"
        />
      </div>

      <Container size="wide" className="relative z-10">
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
