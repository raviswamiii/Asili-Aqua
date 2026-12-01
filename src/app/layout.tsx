import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { companyData } from "@/data/companyData";
import { buildRootMetadata } from "@/lib/metadata";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AgeVerification } from "@/components/layout/AgeVerification";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = buildRootMetadata();

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { enableFilmGrain } = companyData.theme.visualSettings;

  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-[#11100E] text-[#F2EBDD] selection:bg-[#B18A52]/30">
        {enableFilmGrain ? (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-20 film-grain-overlay opacity-45"
          />
        ) : null}

        <SmoothScroll />
        <AgeVerification />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
