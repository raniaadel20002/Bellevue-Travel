"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function DestinationsHeader() {
  const { dictionary: dict } = useLocale();
  const shouldReduce = useReducedMotion();

  const title = dict.destinations?.header?.title || "Our Destinations";
  const subtitle =
    dict.destinations?.header?.subtitle ||
    "From ancient wonders to natural paradises";

  return (
    <div className="relative w-full pt-10 sm:pt-14 lg:pt-16 pb-4 sm:pb-6 text-center">
      <div className="max-w-4xl mx-auto px-4">
        {/* Title with Gold Lines Flanking matching Figma Destinations.png */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 md:gap-6 mb-3 sm:mb-4">
          <motion.span
            aria-hidden="true"
            initial={shouldReduce ? undefined : { scaleX: 0 }}
            animate={shouldReduce ? undefined : { scaleX: 1 }}
            transition={{ duration: 0.6, ease: BRAND_EASE }}
            className="block w-12 sm:w-20 md:w-32 lg:w-44 h-[2px] sm:h-[2.5px] bg-[#FDE61A] shrink-0 origin-right rounded-full"
          />

          <motion.h1
            initial={shouldReduce ? undefined : { opacity: 0, y: 14 }}
            animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: BRAND_EASE }}
            className="font-playfair font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[54px] xl:text-[58px] text-[#101C49] tracking-tight leading-tight whitespace-nowrap"
          >
            {title}
          </motion.h1>

          <motion.span
            aria-hidden="true"
            initial={shouldReduce ? undefined : { scaleX: 0 }}
            animate={shouldReduce ? undefined : { scaleX: 1 }}
            transition={{ duration: 0.6, ease: BRAND_EASE }}
            className="block w-12 sm:w-20 md:w-32 lg:w-44 h-[2px] sm:h-[2.5px] bg-[#FDE61A] shrink-0 origin-left rounded-full"
          />
        </div>

        {/* Subtitle */}
        <motion.p
          initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
          animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: BRAND_EASE }}
          className="font-manrope text-sm sm:text-base md:text-lg text-[#101C49] font-normal max-w-xl mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  );
}
