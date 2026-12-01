import Image from "next/image";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function AboutClosingSection() {
  const { closing } = companyData.about;

  return (
    <section className="relative overflow-hidden border-t border-[#B18A52]/15 bg-[#11100E] py-28 sm:py-36">
      <div className="absolute inset-0">
        <Image
          src={closing.image}
          alt={closing.imageAlt}
          fill
          sizes="100vw"
          className="object-cover opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#11100E] via-[#11100E]/65 to-[#1B1814]"
        />
      </div>

      <Container size="narrow" className="relative z-10 text-center">
        <SectionTransition>
          <p className="text-eyebrow text-[#B18A52] mb-4">{closing.eyebrow}</p>
          <h2 className="text-section text-[#F2EBDD] text-balance">
            {closing.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base text-[#A69B89] leading-relaxed">
            {closing.description}
          </p>
          <div className="mt-9 flex justify-center">
            <Button href={closing.cta.href} variant="primary" showArrow>
              {closing.cta.label}
            </Button>
          </div>
        </SectionTransition>
      </Container>
    </section>
  );
}
