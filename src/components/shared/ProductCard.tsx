"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { WhiskyProduct } from "@/types/product";

interface ProductCardProps {
  product: WhiskyProduct;
  exploreLabel: string;
  onExplore?: (product: WhiskyProduct) => void;
  href?: string;
  layoutVariant?: "editorial" | "archive";
}

export function ProductCard({
  product,
  exploreLabel,
  onExplore,
  href,
  layoutVariant = "archive",
}: ProductCardProps) {
  const metaItems = [
    product.ageStatement,
    product.caskType,
    product.volume,
  ].filter(Boolean);

  const cardContent = (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col border border-[#B18A52]/20 bg-[#1B1814]/80 transition-colors duration-500 hover:border-[#B18A52]/55"
    >
      {/* Consistent dark slate bottle stage */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#11100E] border-b border-[#B18A52]/15">
        <Image
          src={product.primaryImage}
          alt={product.primaryImageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11100E]/55 via-transparent to-transparent opacity-60"
        />
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="text-[10px] tracking-[0.22em] uppercase text-[#D8C29B] bg-[#11100E]/85 border border-[#B18A52]/25 px-3 py-1">
            {product.category}
          </span>
        </div>
      </div>

      {/* Editorial card body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="font-editorial text-2xl sm:text-[1.75rem] leading-tight text-[#F2EBDD] group-hover:text-[#D8C29B] transition-colors duration-300">
            {product.name}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#A69B89]">
            {product.shortDescription}
          </p>

          {metaItems.length > 0 ? (
            <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#B18A52]/15 pt-4 text-xs text-[#A69B89]">
              {metaItems.slice(0, layoutVariant === "editorial" ? 2 : 3).map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span
                    className="h-1 w-1 rounded-full bg-[#B18A52]/70"
                    aria-hidden="true"
                  />
                  <dd>{item}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        <div className="mt-6 pt-2">
          {onExplore ? (
            <button
              type="button"
              onClick={() => onExplore(product)}
              className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#D8C29B] group-hover:text-[#F2EBDD] transition-colors cursor-pointer min-h-[44px]"
            >
              <span>{exploreLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#B18A52] transition-transform duration-300 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </button>
          ) : (
            <span className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#D8C29B] group-hover:text-[#F2EBDD] transition-colors min-h-[44px]">
              <span>{exploreLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[#B18A52] transition-transform duration-300 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );

  if (href && !onExplore) {
    return (
      <Link href={href} className="block h-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#D8C29B]">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}
