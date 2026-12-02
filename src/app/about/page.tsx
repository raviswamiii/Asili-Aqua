import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { AboutHeroSection } from "@/components/sections/about/AboutHeroSection";
import { OurPhilosophySection } from "@/components/sections/about/OurPhilosophySection";
import { HeritageCharacterSection } from "@/components/sections/about/HeritageCharacterSection";
import { AboutClosingSection } from "@/components/sections/about/AboutClosingSection";

export const metadata: Metadata = buildPageMetadata("about");

export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <OurPhilosophySection />
      <HeritageCharacterSection />
      <AboutClosingSection />
    </>
  );
}
