"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function AccommodationHeroBanner() {
  const { locale, dictionary } = useLocale();
  const hero = dictionary.accommodation.hero;
  const shouldReduce = useReducedMotion();

  const heroImageVariant = {
    initial: { opacity: 0, scale: shouldReduce ? 1 : 1.05 },
    animate: { opacity: 1, scale: 1 },
    transition: {
      duration: shouldReduce ? 0.2 : 1.2,
      ease: BRAND_EASE,
    },
  };

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: shouldReduce ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduce ? 0.15 : 0.55,
      delay: shouldReduce ? 0 : delay,
      ease: BRAND_EASE,
    },
  });

  return (
    <section className="relative w-full h-[400px] sm:h-[460px] lg:h-[500px] flex items-center overflow-hidden">
      {/* Background Resort Suite Photograph */}
      <motion.div {...heroImageVariant} className="absolute inset-0">
        <Image
          src="/Accommodation/cdc73b8e70e27fc2fb61c0373e91c02759913728.jpg"
          alt="Luxury accommodation suite"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Dark Ocean Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(16, 28, 73, 0.85) 18.75%, rgba(16, 28, 73, 0.7) 44.71%, rgba(16, 28, 73, 0) 94.71%)",
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-6 sm:py-8">
        <div className="max-w-2xl">
          {/* Breadcrumb */}
          <motion.div
            {...fadeUp(0)}
            className="flex items-center gap-2 text-white text-xs sm:text-sm font-medium mb-4 sm:mb-6"
          >
            <Link
              href={`/${locale}`}
              className="transition-colors"
            >
              {(hero as Record<string, string>).breadcrumbHome || "Home"}
            </Link>
            <span className="text-white">/</span>
            <span className="text-white font-semibold">
              {(hero as Record<string, string>).breadcrumbAccommodation ||
                "Accommodation"}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            {...fadeUp(0.12)}
            className="font-heading lg:text-[60px] xl:text-[60px] font-semibold text-white leading-[1.1] tracking-tight mb-4 sm:mb-6"
          >
            {hero.heading}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            {...fadeUp(0.24)}
            className="font-sans text-xs sm:text-sm lg:text-base text-white font-medium leading-relaxed max-w-xl"
          >
            {hero.description}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
