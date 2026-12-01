import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { VideoBackground } from "@/components/shared/VideoBackground";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function HeritageOriginSection() {
  const { heritageOrigin } = companyData.home;

  return (
    <section className="relative border-t border-[#B18A52]/15 bg-[#1B1814] py-24 sm:py-32 lg:py-40 overflow-hidden">
      <Container size="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <SectionTransition className="lg:col-span-7">
            <SectionHeading
              eyebrow={heritageOrigin.eyebrow}
              heading={heritageOrigin.heading}
            />
          </SectionTransition>

          <SectionTransition delay={0.1} className="lg:col-span-5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D8C29B]">
              {heritageOrigin.subheading}
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A69B89]">
              {heritageOrigin.story}
            </p>
          </SectionTransition>
        </div>

        {/* Wide Cinematic Atmospheric Landscape */}
        <SectionTransition className="mt-12 sm:mt-16">
          <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden border border-[#B18A52]/25 bg-[#11100E]">
            <VideoBackground
              src={heritageOrigin.video.src}
              poster={heritageOrigin.video.poster}
              mobileFallbackImage={heritageOrigin.video.mobileFallbackImage}
              alt={heritageOrigin.imageAlt}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11100E]/80 via-transparent to-[#11100E]/20"
            />
          </div>
        </SectionTransition>

        {/* Architectural Highlights & Honest Placeholder Note */}
        <SectionTransition className="mt-10 grid grid-cols-1 gap-6 border-t border-[#B18A52]/20 pt-8 sm:grid-cols-3">
          {heritageOrigin.highlights.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="text-eyebrow text-[#B18A52]">{item.label}</p>
              <p className="font-editorial text-2xl sm:text-3xl text-[#F2EBDD]">
                {item.value}
              </p>
            </div>
          ))}
        </SectionTransition>

        <p className="mt-8 text-xs text-[#A69B89]/75">
          {heritageOrigin.originNote}
        </p>
      </Container>
    </section>
  );
}
