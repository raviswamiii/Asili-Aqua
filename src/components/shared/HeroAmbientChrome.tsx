import type { HeritageHighlight } from "@/types/company";

/**
 * Subtle warm amber radial aura and delicate architectural bronze corner accents
 * shared across subpage hero sections for editorial depth.
 */
export function HeroAmbientChrome() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(177,138,82,0.14)_0%,transparent_68%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-28 right-10 h-10 w-10 border-t border-r border-[#B18A52]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-10 left-10 h-10 w-10 border-b border-l border-[#B18A52]/25"
      />
    </>
  );
}

interface HeroSpecStripProps {
  items: HeritageHighlight[];
  className?: string;
}

/** Compact architectural hairline strip displaying 2–3 provenance details beneath hero CTAs. */
export function HeroSpecStrip({ items, className = "" }: HeroSpecStripProps) {
  return (
    <div
      className={`mt-8 sm:mt-10 flex flex-wrap items-start gap-x-8 gap-y-4 border-t border-[#B18A52]/25 pt-5 ${className}`}
    >
      {items.map((item) => (
        <div key={item.label} className="space-y-1">
          <p className="text-[10px] tracking-[0.22em] uppercase text-[#B18A52]">
            {item.label}
          </p>
          <p className="font-editorial text-base sm:text-lg text-[#F2EBDD]/95 leading-snug">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}
