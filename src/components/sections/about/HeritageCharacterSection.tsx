import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function HeritageCharacterSection() {
  const { heritageCharacter } = companyData.about;

  return (
    <section className="relative border-t border-[#B18A52]/15 bg-[#1B1814] py-24 sm:py-32 lg:py-40">
      <Container size="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          <SectionTransition className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow={heritageCharacter.eyebrow}
              heading={heritageCharacter.heading}
            />

            <p className="text-xs tracking-[0.2em] uppercase text-[#D8C29B]">
              {heritageCharacter.originTitle}
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-[#F2EBDD]/90">
              {heritageCharacter.originDescription}
            </p>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#A69B89]">
              {heritageCharacter.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-5 border-t border-[#B18A52]/20 pt-6 sm:grid-cols-3">
              {heritageCharacter.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="text-eyebrow text-[#B18A52]">{metric.label}</p>
                  <p className="mt-1.5 font-editorial text-xl text-[#F2EBDD]">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#A69B89]/75 border-l border-[#B18A52]/30 pl-4">
              {heritageCharacter.placeholderDisclaimer}
            </p>
          </SectionTransition>

          <div className="lg:col-span-6">
            <ImageReveal
              src={heritageCharacter.image}
              alt={heritageCharacter.imageAlt}
              aspectClass="aspect-[16/10]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
