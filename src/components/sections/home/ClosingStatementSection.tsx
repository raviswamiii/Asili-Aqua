import Image from "next/image";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function ClosingStatementSection() {
  const { closingStatement } = companyData.home;

  return (
    <section className="relative overflow-hidden border-t border-[#B18A52]/15 bg-[#11100E] py-28 sm:py-36 lg:py-44">
      <div className="absolute inset-0">
        <Image
          src={closingStatement.image}
          alt={closingStatement.imageAlt}
          fill
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#11100E] via-[#11100E]/65 to-[#1B1814]"
        />
      </div>

      <Container size="wide" className="relative z-10 text-center">
        <SectionTransition>
          <p className="text-eyebrow text-[#B18A52] mb-5">
            {closingStatement.eyebrow}
          </p>

          <h2 className="text-section text-[#F2EBDD] lg:whitespace-nowrap">
            {closingStatement.heading}
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#A69B89]">
            {closingStatement.description}
          </p>
        </SectionTransition>
      </Container>
    </section>
  );
}
