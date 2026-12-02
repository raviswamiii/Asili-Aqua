import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { ProductsHeroSection } from "@/components/sections/products/ProductsHeroSection";
import { ProductsCatalogSections } from "@/components/sections/products/ProductsCatalogSections";
import { SignatureShowcaseSection } from "@/components/sections/products/SignatureShowcaseSection";
import { ProductsClosingSection } from "@/components/sections/products/ProductsClosingSection";

export const metadata: Metadata = buildPageMetadata("products");

export default function CollectionPage() {
  return (
    <>
      <ProductsHeroSection />
      <ProductsCatalogSections />
      <SignatureShowcaseSection />
      <ProductsClosingSection />
    </>
  );
}
