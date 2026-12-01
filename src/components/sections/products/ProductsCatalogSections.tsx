"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { companyData } from "@/data/companyData";
import { productsData } from "@/data/productsData";
import type { WhiskyProduct } from "@/types/product";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProductCard } from "@/components/shared/ProductCard";
import { ProductDetailModal } from "@/components/sections/products/ProductDetailModal";

function ExpressionQueryModal({
  sortedProducts,
  hasManualSelection,
}: {
  sortedProducts: WhiskyProduct[];
  hasManualSelection: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const querySlug = searchParams.get("expression") ?? "";

  const matchedProduct = useMemo(() => {
    if (hasManualSelection || !querySlug) return null;
    return sortedProducts.find((item) => item.slug === querySlug) ?? null;
  }, [hasManualSelection, querySlug, sortedProducts]);

  return (
    <ProductDetailModal
      product={matchedProduct}
      onClose={() => {
        if (querySlug) {
          router.replace("/products", { scroll: false });
        }
      }}
    />
  );
}

export function ProductsCatalogSections() {
  const { categories: categoryConfig, collection } = companyData.productsPage;

  const sortedProducts = useMemo(
    () => [...productsData].sort((a, b) => a.displayOrder - b.displayOrder),
    []
  );

  // Dynamically derive unique category filters from productsData.ts
  const categoryOptions = useMemo(() => {
    const unique = Array.from(
      new Set(sortedProducts.map((product) => product.category))
    );
    return [categoryConfig.allLabel, ...unique];
  }, [sortedProducts, categoryConfig.allLabel]);

  const [selectedCategory, setSelectedCategory] = useState<string>(
    categoryConfig.allLabel
  );
  const [selectedProduct, setSelectedProduct] = useState<WhiskyProduct | null>(
    null
  );

  const filteredProducts = useMemo(() => {
    if (selectedCategory === categoryConfig.allLabel) {
      return sortedProducts;
    }
    return sortedProducts.filter(
      (product) => product.category === selectedCategory
    );
  }, [sortedProducts, selectedCategory, categoryConfig.allLabel]);

  return (
    <>
      {/* Section 2: Dynamic Product Categories */}
      <section
        aria-label={categoryConfig.heading}
        className="border-t border-[#B18A52]/15 bg-[#1B1814] py-14 sm:py-16"
      >
        <Container size="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-eyebrow text-[#B18A52] mb-2">
                {categoryConfig.eyebrow}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#F2EBDD]">
                {categoryConfig.heading}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={categoryConfig.heading}
              className="flex flex-wrap gap-2.5"
            >
              {categoryOptions.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative min-h-[44px] px-5 py-2.5 text-xs tracking-[0.18em] uppercase border transition-colors duration-300 cursor-pointer ${
                      isActive
                        ? "border-[#B18A52] bg-[#B18A52]/20 text-[#F2EBDD]"
                        : "border-[#B18A52]/20 bg-[#11100E]/50 text-[#A69B89] hover:border-[#B18A52]/50 hover:text-[#D8C29B]"
                    }`}
                  >
                    <span>{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: Product Collection */}
      <section
        aria-label={collection.heading}
        className="border-t border-[#B18A52]/15 bg-[#11100E] py-20 sm:py-28 lg:py-32"
      >
        <Container size="wide">
          <SectionHeading
            eyebrow={collection.eyebrow}
            heading={collection.heading}
            description={collection.description}
          />

          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <ProductCard
                    product={product}
                    exploreLabel={collection.exploreLabel}
                    onExplore={(item) => setSelectedProduct(item)}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="mt-12 border border-[#B18A52]/20 bg-[#1B1814] p-10 text-center">
              <p className="text-sm text-[#A69B89]">
                {categoryConfig.emptyMessage}
              </p>
            </div>
          )}
        </Container>
      </section>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <Suspense fallback={null}>
        <ExpressionQueryModal
          sortedProducts={sortedProducts}
          hasManualSelection={Boolean(selectedProduct)}
        />
      </Suspense>
    </>
  );
}
