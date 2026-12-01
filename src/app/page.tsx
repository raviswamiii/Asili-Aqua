import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { BrandIntroSection } from "@/components/sections/home/BrandIntroSection";
import { SignatureCollectionSection } from "@/components/sections/home/SignatureCollectionSection";
import { CraftsmanshipJourneySection } from "@/components/sections/home/CraftsmanshipJourneySection";
import { HeritageOriginSection } from "@/components/sections/home/HeritageOriginSection";
import { TastingExperienceSection } from "@/components/sections/home/TastingExperienceSection";
import { ClosingStatementSection } from "@/components/sections/home/ClosingStatementSection";

export const metadata: Metadata = buildPageMetadata("home");

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandIntroSection />
      <SignatureCollectionSection />
      <CraftsmanshipJourneySection />
      <HeritageOriginSection />
      <TastingExperienceSection />
      <ClosingStatementSection />
    </>
  );
}
