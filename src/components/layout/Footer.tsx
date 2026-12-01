import Link from "next/link";
import { companyData } from "@/data/companyData";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { Container } from "@/components/shared/Container";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { SectionTransition } from "@/components/shared/SectionTransition";

export function Footer() {
  const { brand, navigation, contactPage, footer } = companyData;

  return (
    <footer className="relative border-t border-[#B18A52]/20 bg-[#1B1814] text-[#F2EBDD]">
      <Container size="wide" className="py-16 sm:py-20">
        <SectionTransition>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-5 space-y-6">
              <Link href="/" className="inline-block">
                <BrandLogo showSubmark />
              </Link>
              <p className="max-w-md text-sm leading-relaxed text-[#A69B89]">
                {footer.brandStatement}
              </p>
              <p className="text-xs tracking-[0.18em] uppercase text-[#B18A52]">
                {brand.originLabel}
              </p>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-eyebrow text-[#B18A52]">
                {footer.navigationHeading}
              </h2>
              <ul className="space-y-3 text-sm">
                {navigation.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#A69B89] transition-colors duration-200 hover:text-[#D8C29B]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div className="lg:col-span-3 space-y-4">
              <h2 className="text-eyebrow text-[#B18A52]">
                {footer.contactHeading}
              </h2>
              <div className="space-y-2.5 text-sm text-[#A69B89]">
                <p>
                  <a
                    href={`mailto:${contactPage.contactInfo.email}`}
                    className="transition-colors duration-200 hover:text-[#D8C29B]"
                  >
                    {contactPage.contactInfo.email}
                  </a>
                </p>
                <p>
                  <a
                    href={`tel:${contactPage.contactInfo.phone.replace(/[^\d+]/g, "")}`}
                    className="transition-colors duration-200 hover:text-[#D8C29B]"
                  >
                    {contactPage.contactInfo.phone}
                  </a>
                </p>
                <address className="not-italic pt-1 leading-relaxed text-xs text-[#A69B89]/85">
                  {contactPage.contactInfo.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>

            {/* Social / Channels Column */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-eyebrow text-[#B18A52]">
                {footer.socialHeading}
              </h2>
              <ul className="space-y-3 text-sm">
                {brand.socialLinks.map((social) => {
                  const isExternal = social.href.startsWith("http");
                  return (
                    <li key={social.platform}>
                      {isExternal ? (
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#A69B89] transition-colors duration-200 hover:text-[#D8C29B]"
                        >
                          {social.label}
                        </a>
                      ) : (
                        <Link
                          href={social.href}
                          className="text-[#A69B89] transition-colors duration-200 hover:text-[#D8C29B]"
                        >
                          {social.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="mt-14 border-t border-[#B18A52]/15 pt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className="text-xs text-[#A69B89]">
                {footer.copyrightPrefix} <CurrentYear /> {footer.copyrightSuffix}
              </p>
              <p className="text-xs text-[#A69B89]/80">
                {footer.responsibleDrinkingNotice}
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {footer.legalLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-xs tracking-[0.14em] uppercase text-[#A69B89] transition-colors hover:text-[#D8C29B]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </SectionTransition>
      </Container>
    </footer>
  );
}
