"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TransfersSection() {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();

  const t = dictionary.homePage?.transfers || {
    heading: "Premium Transfers, Wherever You Go",
    description:
      "Experience smooth and reliable transfers with professional drivers, comfortable vehicles, and seamless journeys from airport pickups to your desired destination.",
    bookTransfer: "Book a Transfer",
    transfersOverview: "Transfers Overview",
  };

  return (
    <section
      id="transfers"
      className="relative w-full py-10 sm:py-14 lg:py-16 bg-[#101C49CC] font-sans overflow-hidden"
    >
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Banner Card matching transfer.png reference */}
        <motion.div
          initial={shouldReduce ? undefined : { opacity: 0, y: 20 }}
          whileInView={shouldReduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: BRAND_EASE }}
          style={{
            background:
              "linear-gradient(270deg, #101C49 48.56%, rgba(16, 28, 73, 0) 75.48%)",
          }}
          className="relative rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] overflow-hidden min-h-[460px] lg:min-h-[500px] xl:min-h-[520px] flex items-center bg-[#101C49] lg:bg-transparent"
        >
          {/* Desktop Left Side: Full-Height Car Image matching Figma */}
          <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-[58%] xl:w-[56%] overflow-hidden pointer-events-none z-0">
            <div className="relative w-full h-full">
              <Image
                src="/home/TRANSFERS/car.png"
                alt="Premium transfer vehicle"
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-left"
              />
            </div>
          </div>

          {/* Desktop Exact Figma Linear Gradient Overlay */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 pointer-events-none z-0"
            style={{
              background:
                "linear-gradient(270deg, #101C49 48.56%, rgba(16, 28, 73, 0) 75.48%)",
            }}
          />

          {/* Desktop Right Side: Precise Text Design matching reference */}
          <div className="hidden lg:flex relative z-10 w-[50%] xl:w-[48%] ml-auto p-10 lg:p-12 xl:p-14 flex-col justify-center">
            <h2 className="font-[family-name:var(--font-heading)] text-3xl lg:text-[42px] xl:text-[48px] font-bold text-white leading-[1.12] mb-4 max-w-[620px]">
              <span className="block">Premium Transfers, Wherever</span>
              <span className="block">You Go</span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-white/85 font-normal leading-relaxed mb-8 max-w-[560px]">
              {t.description}
            </p>

            {/* Action Buttons with exact reference sizing & gap */}
            <div className="flex items-center gap-5">
              <Link
                href={`/${locale}/transfers`}
                className="inline-flex items-center justify-center min-w-[195px] h-[50px] px-8 rounded-full bg-[#FDE61A] hover:bg-[#edd408] text-[#101C49] font-sans font-bold text-base transition-all shadow-md active:scale-[0.98] text-center"
              >
                {t.bookTransfer}
              </Link>
              <Link
                href={`/${locale}/transfers`}
                className="inline-flex items-center justify-center min-w-[200px] h-[50px] px-8 rounded-full border border-white text-white font-sans font-semibold text-base hover:bg-white hover:text-[#101C49] transition-all active:scale-[0.98] text-center"
              >
                {t.transfersOverview}
              </Link>
            </div>
          </div>

          {/* Mobile / Tablet Responsive Layout: Matches responsive.png */}
          <div className="lg:hidden w-full flex flex-col bg-[#101C49]">
            {/* Top: Car Image with Linear Gradient Bottom Dissolve */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[2/1] max-h-[340px] overflow-hidden pointer-events-none">
              <Image
                src="/home/TRANSFERS/car.png"
                alt="Premium transfer vehicle"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 600px"
                className="object-cover object-left scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#101C49] via-[#101C49]/60 to-transparent pointer-events-none"
              />
            </div>

            {/* Bottom: Text & Full-Width Stacked Buttons */}
            <div className="p-6 sm:p-8 pt-0 flex flex-col">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-[1.18] mb-3 sm:mb-4">
                <span className="block">Premium Transfers,</span>
                <span className="block">Wherever You Go</span>
              </h2>

              <p className="font-sans text-xs sm:text-sm md:text-base text-white/85 font-normal leading-relaxed mb-6 sm:mb-8">
                {t.description}
              </p>

              <div className="flex flex-col gap-3.5 w-full">
                <Link
                  href={`/${locale}/transfers`}
                  className="w-full inline-flex items-center justify-center h-[50px] rounded-full bg-[#FDE61A] hover:bg-[#edd408] text-[#101C49] font-sans font-bold text-sm sm:text-base shadow-md text-center active:scale-[0.98] transition-all"
                >
                  {t.bookTransfer}
                </Link>
                <Link
                  href={`/${locale}/transfers`}
                  className="w-full inline-flex items-center justify-center h-[50px] rounded-full border border-white text-white font-sans font-semibold text-sm sm:text-base hover:bg-white hover:text-[#101C49] transition-all text-center active:scale-[0.98]"
                >
                  {t.transfersOverview}
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
