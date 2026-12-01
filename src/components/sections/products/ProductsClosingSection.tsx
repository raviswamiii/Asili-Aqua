import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ImageReveal } from "@/components/shared/ImageReveal";
import { Button } from "@/components/shared/Button";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function ProductsClosingSection() {
  const { closing } = companyData.productsPage;

  return (
    <section className="relative border-t border-[#B18A52]/15 bg-[#11100E] py-24 sm:py-32">
      <Container size="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          <SectionTransition className="lg:col-span-7">
            <SectionHeading
              eyebrow={closing.eyebrow}
              heading={closing.heading}
              description={closing.description}
            />

            <div className="mt-9 flex flex-wrap gap-4">
              <Button href={closing.primaryCta.href} variant="primary" showArrow>
                {closing.primaryCta.label}
              </Button>
              <Button href={closing.secondaryCta.href} variant="secondary">
                {closing.secondaryCta.label}
              </Button>
            </div>
          </SectionTransition>

          <div className="lg:col-span-5">
            <ImageReveal
              src={closing.image}
              alt={closing.imageAlt}
              aspectClass="aspect-[3/4]"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
