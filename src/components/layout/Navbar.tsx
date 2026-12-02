"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { companyData } from "@/data/companyData";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);

  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const { items, cta, mobileOpenLabel, mobileCloseLabel } =
    companyData.navigation;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 flex items-center transition-[background-color,padding] duration-500 h-14 sm:h-16 md:h-[72px] lg:block lg:h-auto ${
          scrolled
            ? "bg-[#11100E]/92 backdrop-blur-md lg:py-3.5"
            : "bg-[#11100E] lg:bg-transparent lg:bg-gradient-to-b lg:from-[#11100E]/85 lg:via-[#11100E]/45 lg:to-transparent lg:py-5"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label={companyData.brand.logo.alt}
            className="relative z-50 inline-flex items-center focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#D8C29B]"
          >
            <BrandLogo compact />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 lg:gap-9"
          >
            {items.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative py-2 text-[11px] lg:text-xs tracking-[0.18em] lg:tracking-[0.22em] uppercase transition-colors duration-300 whitespace-nowrap ${
                    isActive
                      ? "text-[#D8C29B]"
                      : "text-[#F2EBDD]/80 hover:text-[#F2EBDD]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0.5 left-0 h-px bg-[#B18A52] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center">
            <Link
              href={cta.href}
              className="border border-[#B18A52]/55 bg-[#1B1814]/65 px-3.5 py-2 lg:px-5 lg:py-2.5 text-[10px] lg:text-[11px] tracking-[0.18em] lg:tracking-[0.22em] uppercase text-[#D8C29B] whitespace-nowrap transition-colors duration-300 hover:border-[#D8C29B] hover:bg-[#B18A52]/15 hover:text-[#F2EBDD]"
            >
              {cta.label}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? mobileCloseLabel : mobileOpenLabel}
            className="relative z-50 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center border border-[#B18A52]/30 bg-[#1B1814]/70 text-[#F2EBDD] md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#11100E]/98 px-6 pt-28 pb-10 md:hidden"
          >
            <nav
              aria-label="Mobile primary navigation"
              className="flex flex-col divide-y divide-[#B18A52]/15 border-y border-[#B18A52]/15"
            >
              {items.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 + 0.08, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenForPath(null)}
                      className={`flex items-center justify-between py-5 font-editorial text-3xl tracking-wide ${
                        isActive ? "text-[#D8C29B]" : "text-[#F2EBDD]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs tracking-[0.2em] uppercase text-[#B18A52]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="space-y-4">
              <Link
                href={cta.href}
                onClick={() => setOpenForPath(null)}
                className="flex w-full items-center justify-center border border-[#B18A52]/70 bg-[#1B1814] py-4 text-xs tracking-[0.22em] uppercase text-[#F2EBDD]"
              >
                {cta.label}
              </Link>
              <p className="text-center text-xs text-[#A69B89]">
                {companyData.brand.tagline}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
