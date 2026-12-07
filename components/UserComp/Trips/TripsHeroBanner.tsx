"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiChevronRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TripsHeroBanner() {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const t = dictionary.tripsPage?.hero || {
    breadcrumbHome: "Home",
    breadcrumbTrips: "Trips",
    heading: "Explore Beyond The Ordinary",
    subtitle:
      "Discover extraordinary destinations, unforgettable adventures, and unique experiences waiting for you across the Red Sea.",
  };

  return (
    <section className="relative w-full overflow-hidden shadow-[0px_16px_40px_0px_#013E512E]">
      <div className="relative w-full h-[360px] sm:h-[420px] lg:h-[460px] flex items-center overflow-hidden">
        {/* Right-aligned Background Image matching Figma Trips.png */}
        <motion.div
          initial={shouldReduce ? undefined : { scale: 1.04 }}
          animate={shouldReduce ? undefined : { scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src="/Trips/hero.jpg"
            alt={t.heading}
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 60vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Precision Left Gradient matching Figma Trips.png: Solid Navy on Left, Smooth Fade into Photo */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(
      90deg,
      rgba(16, 28, 73, 0.85) 20.67%,
      rgba(16, 28, 73, 0.7) 58.65%,
      rgba(16, 28, 73, 0) 94.71%
    )`,
          }}
        />

        {/* Content Container aligned with Left Filter Panel */}
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12 text-white">
          {/* Breadcrumbs */}
          <motion.nav
            aria-label="Breadcrumb"
            initial={shouldReduce ? undefined : { opacity: 0, y: 12 }}
            animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: BRAND_EASE }}
            className="flex items-center gap-2 text-xs sm:text-sm font-sans mb-3 sm:mb-4 lg:mb-5"
          >
            <Link
              href={`/${locale}`}
              className="font-sans text-white hover:text-white transition-colors"
            >
              {t.breadcrumbHome}
            </Link>
            <FiChevronRight className="w-3.5 h-3.5 text-white" />
            <span className="font-semibold text-white">{t.breadcrumbTrips}</span>
          </motion.nav>

          {/* Heading */}
          <motion.h1
            initial={shouldReduce ? undefined : { opacity: 0, y: 20 }}
            animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: BRAND_EASE }}
            className="font-bold font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[54px] xl:text-[58px] leading-[1.14] tracking-[0.5px] text-white max-w-xl mb-3 sm:mb-4"
          >
            {t.heading}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
            animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: BRAND_EASE }}
            className="font-sans text-xs sm:text-sm lg:text-base leading-relaxed text-white max-w-lg"
          >
            {t.subtitle}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
