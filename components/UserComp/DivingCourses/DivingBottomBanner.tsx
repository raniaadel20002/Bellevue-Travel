
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function DivingBottomBanner() {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const b = dictionary.divingCourses.bottomBanner;

  return (
    <section className="w-full pb-16 sm:pb-20 lg:pb-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <motion.div
          initial={shouldReduce ? undefined : { opacity: 0, y: 20 }}
          whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: BRAND_EASE }}
          className="relative rounded-[16px] overflow-hidden bg-[#013E51] shadow-xl w-full h-[220px] sm:h-[260px] lg:h-auto lg:aspect-[2048/352] flex items-center"
        >
          {/* Background Image */}
          <Image
            src="/DivingCourses/cta.png"
            alt="Scuba diver exploring coral reef"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />

          {/* Banner Content */}
          <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-10 lg:px-14">
            <div className="flex items-center gap-2.5 mb-2 sm:mb-2.5">
              <span className="font-sans text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#FDE61A] uppercase">
                {b.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-[1.5px] w-8 sm:w-12 bg-[#FDE61A]"
              />
            </div>

            <h2 className="font-heading xl:text-[30px] lg:text-[30px] font-semibold text-white leading-tight mb-4 sm:mb-5">
              {b.heading}
            </h2>

            <div>
              <Link
                href={`/${locale}/trips`}
                className="inline-flex items-center gap-2 bg-[#FDE61A] hover:bg-[#e4ce13] text-[#101C49] font-bold text-xs sm:text-sm px-6 py-2.5 sm:px-7 sm:py-3 rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:gap-3 group"
              >
                <span>{b.cta}</span>
                <FiArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
