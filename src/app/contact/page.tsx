import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { ContactHeroSection } from "@/components/sections/contact/ContactHeroSection";
import { ContactIntroSection } from "@/components/sections/contact/ContactIntroSection";
import { ContactInfoSection } from "@/components/sections/contact/ContactInfoSection";
import { ContactFormSection } from "@/components/sections/contact/ContactFormSection";
import { ContactClosingSection } from "@/components/sections/contact/ContactClosingSection";

export const metadata: Metadata = buildPageMetadata("contact");

export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactIntroSection />
      <ContactInfoSection />
      <ContactFormSection />
      <ContactClosingSection />
    </>
  );
}
