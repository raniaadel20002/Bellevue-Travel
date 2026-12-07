
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ContactHero() {
  const { dictionary } = useLocale();
  const h = dictionary.contact.hero;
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
    <section className="relative w-full bg-[#101C49] overflow-hidden py-12 sm:py-16 lg:py-20">
      <div className="max-w-[1380px]  mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-14">

          {/* Left Column: Heading and Subtitle */}
          <div className="max-w-xl">
            <motion.h1
              {...fadeUp(0)}
              className="font-heading text-[32px] sm:text-[40px] lg:text-[50px] font-semibold text-white tracking-normal leading-[1.05]"
            >
              {h.heading}
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="font-sans text-[13px] sm:text-[14px] lg:text-[16px] font-normal text-white leading-[1.6] tracking-normal mt-4 sm:mt-5"
            >
              {h.description}
            </motion.p>
          </div>

          {/* Right Column: Building + Divider + Phone + Office Info */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduce ? 0 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: shouldReduce ? 0.15 : 0.6,
              delay: shouldReduce ? 0 : 0.18,
              ease: BRAND_EASE,
            }}
            className="flex flex-row flex-nowrap items-center justify-center gap-2 sm:gap-5 lg:gap-8 shrink-0 lg:-translate-x-3 w-full lg:w-auto"
          >
            {/* Building */}
            <div className="relative w-[115px] sm:w-[180px] lg:w-[232px] aspect-[232.31/179.65] shrink-0">
              <Image
                src="/Contact/photo-wrap.png"
                alt="Bellevue Travel Headquarters"
                fill
                sizes="(max-width: 640px) 210px, (max-width: 1024px) 220px, 232px"
                className="object-contain"
                priority
              />
            </div>

            {/* Vertical Divider */}
            <div
              aria-hidden="true"
              className="block w-[1.5px] h-[75px] sm:h-[100px] lg:h-[124px] bg-[#FDE61A] shrink-0"
            />

            {/* Handset + Office Info */}
            <div className="flex items-center gap-4 shrink-0">
              <div className="relative w-[24px] sm:w-[36px] lg:w-[47px] h-[65px] sm:h-[90px] lg:h-[110px] shrink-0">
                <Image
                  src="/Contact/phone-handset.png"
                  alt="Phone Handset"
                  fill
                  sizes="47px"
                  className="object-contain"
                  priority
                />
              </div>

              {/* Office Info */}
              <div className="min-w-0 shrink">
                <span className="block font-heading italic text-[15px] sm:text-xl lg:text-2xl font-bold leading-tight whitespace-nowrap">
                  <span className="text-[#FDE61A]">Bellevue</span>{" "}
                  <span className="text-[#1A3399]">Travel</span>
                </span>
                <span className="block font-sans text-[9px] sm:text-xs lg:text-sm text-[#F7F8FC] font-medium mt-1">
                  {h.location}
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
