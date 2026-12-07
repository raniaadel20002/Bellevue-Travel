"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function DivingHeroBanner() {
  const { dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const t = dictionary.divingCourses.hero;

  return (
    <section className="relative w-full h-[360px] sm:h-[420px]  lg:h-[460px] flex items-center overflow-hidden shadow-[0px_16px_40px_0px_rgba(1,62,81,0.18)]">
      {/* Background Hero Image */}
      <Image
        src="/DivingCourses/hero.jpg"
        alt="Scuba diving in the Red Sea"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Banner Content Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-6 sm:py-8">
        <motion.div
          initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
          animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: BRAND_EASE }}
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <span className="font-sans text-xs xl-[15px] sm:text-sm font-bold  tracking-[0.22em] text-[#FDE61A] uppercase block mb-2 sm:mb-3">
            {t.eyebrow}
          </span>

          {/* Title */}
          <h1 className="font-heading text-3xl sm:text-4xl xl:text-[60px] lg:text-[50px] font-bold text-white leading-tight mb-3 sm:mb-4">
            {t.title}
          </h1>

          {/* Subtitle */}
          <p className="font-sans text-xs xl:text-[20px] sm:text-sm lg:text-base text-white font-normal leading-relaxed max-w-xl">
            {t.subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
