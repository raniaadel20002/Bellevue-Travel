"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function AboutHero() {
  const { dictionary } = useLocale();
  const h = dictionary.about.hero;
  const shouldReduce = useReducedMotion();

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
    <section className="relative w-full h-[380px] sm:h-[440px] lg:h-[480px] flex items-center overflow-hidden bg-[#101C49] ">
      {/* Desktop Image */}
      <Image
        src="/About/hero.jpg"
        alt="About Bellevue Travel"
        fill
        priority
        sizes="(max-width: 639px) 0px, 100vw"
        className="hidden sm:block object-cover object-center"
      />

      {/* Mobile Image */}
      <Image
        src="/About/hero2.png"
        alt="About Bellevue Travel"
        fill
        priority
        sizes="100vw"
        className="block sm:hidden object-cover object-center"
      />

      {/* Dark Ocean Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#101C49]/90 via-[#101C49]/60 to-transparent"
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-8 -translate-y-13">
        <div className="max-w-2xl">
          {/* Eyebrow with gold dash */}
          <motion.div
            {...fadeUp(0)}
            className="flex items-center justify-center sm:justify-start gap-2.5 mb-4 sm:mb-3"
          >
            <span
              aria-hidden="true"
              className="hidden sm:block h-[1.5px] w-6 sm:w-8 bg-[#FDE61A]"
            />
            <span className="font-sans text-[13px] sm:text-[15px] font-bold tracking-[0.2em] uppercase text-[#FDE61A]">
              {h.eyebrow}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            {...fadeUp(0.12)}
            className="font-heading text-[26px] sm:text-[42px] lg:text-[60px] font-semibold text-white leading-[1.1] tracking-tight mb-4 text-center sm:text-left lg:whitespace-nowrap"
          >
            {h.heading}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            {...fadeUp(0.24)}
            className="font-sans text-[12px] sm:text-[19px] lg:text-[21px] text-white font-normal leading-relaxed max-w-xl mx-auto sm:mx-0 text-center sm:text-left"
          >
            {h.description}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
