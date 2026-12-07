"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useHeroImagesQuery } from "@/features/heroImages/useHeroImages";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import HeroSearchBar from "./HeroSearchBar";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HeroSection() {
  const { locale, dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const backendLanguage = localeToBackendLanguage(locale);
  const { data: heroImages = [], isLoading: isHeroLoading } = useHeroImagesQuery({
    pageNumber: 1,
    pageSize: 10,
    language: backendLanguage,
  });

  const sortedHeroImages = [...heroImages].sort(
    (a, b) => a.displayOrder - b.displayOrder
  );

  const getCircleImage = (idx: number) => {
    const item = sortedHeroImages[idx];
    const resolved = item?.imageUrl ? resolveApiImageUrl(item.imageUrl) : "";
    return {
      src: resolved,
      alt: item?.title || "",
      title: item?.description || item?.title || "",
    };
  };

  const circle1 = getCircleImage(0);
  const circle2 = getCircleImage(1);
  const circle3 = getCircleImage(2);
  const circle4 = getCircleImage(3);

  const t = dictionary.homePage?.hero || {
    exploreTrips: "Explore Trips",
    exploreDestinations: "Plan Your Journey",
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.12,
        delayChildren: shouldReduce ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduce ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: BRAND_EASE },
    },
  };

  return (
    <section className="relative w-full overflow-visible bg-[#F7F8FC]">
      {/* Hero Banner Container */}
      <div className="relative w-full min-h-[580px] sm:min-h-[660px] md:min-h-[720px] lg:h-[790px] xl:h-[820px] overflow-hidden flex flex-col justify-between pt-20 sm:pt-28 lg:pt-40 pb-6 sm:pb-8">
        {/* Background Sunset Image pinned at 64% so the sun glows right behind the buttons */}
        <motion.div
          initial={shouldReduce ? undefined : { scale: 1.02, opacity: 0.95 }}
          animate={shouldReduce ? undefined : { scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 pointer-events-none"
        >
          <Image
            src="/home/hero/hero.jpg"
            alt="Bellevue Travel Sunset"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "50% 64%" }}
          />
        </motion.div>

        {/* Hero Top Content: Title and Subtitle */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-20 w-full max-w-4xl mx-auto px-4 text-center"
        >
          {/* Main Brand Title */}
          <motion.h1
            variants={itemVariants}
            className="font-heading italic text-[32px] xs:text-[34px] sm:text-5xl md:text-7xl lg:text-[86px] xl:text-[104px] mt-12  font-semibold text-[#101C49] tracking-tight leading-[1.08] drop-shadow-xs whitespace-nowrap"
          >
            Bellevue Travel
          </motion.h1>

          {/* Subheading & Dotted Flight Arc */}
          <motion.div
            variants={itemVariants}
            className=" flex flex-col sm:flex-row items-center justify-center sm:gap-3"
          >
            <span className="font-heading italic text-lg sm:text-2xl md:text-3xl lg:text-[34px] font-medium text-[#101C49] tracking-wide whitespace-nowrap mt-1 sm:mt-1">
              {dictionary.homePage.hero.tagline}
            </span>

            <div className="mt-0 sm:mt-1 w-48 sm:w-52 md:w-60 lg:w-[284px] h-auto object-contain rotate-0 sm:-rotate-[10deg]">
              <Image
                src="/home/hero/icon.svg"
                alt="Flight Trail"
                width={284}
                height={69}
                priority
                unoptimized
                className="w-48 sm:w-52 md:w-60 lg:w-[284px] h-auto object-contain "
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Middle Band: Circles and CTA Buttons Area */}
        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-center lg:min-h-[220px]">
          {/* Circles row on mobile (<lg) / Unwrapped contents on desktop (lg:) */}
          <div className="w-full flex items-center justify-between px-1 sm:px-4 lg:contents pointer-events-none">
            {/* Left Circular Image Pair */}
            <div className="flex items-center lg:absolute lg:left-4 xl:left-8 2xl:left-12 lg:-translate-y-1/2 z-10">
              {/* Circle 1: Desert Safari (Large) */}
              <motion.div
                initial={shouldReduce ? undefined : { opacity: 0, scale: 0.88, x: -24 }}
                animate={shouldReduce ? undefined : { opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: BRAND_EASE }}
                className="w-[86px] h-[86px] sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-56 lg:h-56 xl:w-64 xl:h-64 rounded-full border-[3px] sm:border-[5px] lg:border-[10px] border-white shadow-xl lg:shadow-2xl overflow-hidden relative shrink-0 bg-[#EAF0FC]"
              >
                {circle1.src ? (
                  <Image
                    src={circle1.src}
                    alt={circle1.alt}
                    title={circle1.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 86px, (max-width: 1024px) 176px, 256px"
                    className="object-cover"
                  />
                ) : isHeroLoading ? (
                  <div className="w-full h-full animate-pulse bg-[#EAF0FC]" />
                ) : null}
              </motion.div>

              {/* Circle 2: Boat (Smaller, overlapping bottom-right) */}
              <motion.div
                initial={shouldReduce ? undefined : { opacity: 0, scale: 0.88, y: 24 }}
                animate={shouldReduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: BRAND_EASE }}
                className="w-[72px] h-[72px] sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 xl:w-44 xl:h-44 rounded-full border-[3px] sm:border-4 lg:border-[10px] border-white shadow-lg lg:shadow-xl overflow-hidden relative shrink-0 -ml-7 sm:-ml-10 lg:-ml-14 mt-8 sm:mt-12 lg:mt-20 z-20 bg-[#EAF0FC]"
              >
                {circle2.src ? (
                  <Image
                    src={circle2.src}
                    alt={circle2.alt}
                    title={circle2.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 72px, (max-width: 1024px) 128px, 176px"
                    className="object-cover"
                  />
                ) : isHeroLoading ? (
                  <div className="w-full h-full animate-pulse bg-[#EAF0FC]" />
                ) : null}
              </motion.div>
            </div>

            {/* Right Circular Image Pair */}
            <div className="flex items-center lg:absolute lg:right-4 xl:right-8 2xl:right-12 lg:-translate-y-1/2 z-10">
              {/* Circle 3: Flight (Smaller, lower-left) */}
              <motion.div
                initial={shouldReduce ? undefined : { opacity: 0, scale: 0.88, y: 24 }}
                animate={shouldReduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: BRAND_EASE }}
                className="w-[72px] h-[72px] sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 xl:w-44 xl:h-44 rounded-full border-[3px] sm:border-4 lg:border-[10px] border-white shadow-lg lg:shadow-xl overflow-hidden relative shrink-0 -mr-7 sm:-mr-10 lg:-mr-14 mt-8 sm:mt-12 lg:mt-20 z-10 bg-[#EAF0FC]"
              >
                {circle3.src ? (
                  <Image
                    src={circle3.src}
                    alt={circle3.alt}
                    title={circle3.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 72px, (max-width: 1024px) 128px, 176px"
                    className="object-cover"
                  />
                ) : isHeroLoading ? (
                  <div className="w-full h-full animate-pulse bg-[#EAF0FC]" />
                ) : null}
              </motion.div>

              {/* Circle 4: Scuba Diver (Large, top-right) */}
              <motion.div
                initial={shouldReduce ? undefined : { opacity: 0, scale: 0.88, x: 24 }}
                animate={shouldReduce ? undefined : { opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: BRAND_EASE }}
                className="w-[86px] h-[86px] sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-56 lg:h-56 xl:w-64 xl:h-64 rounded-full border-[3px] sm:border-[5px] lg:border-[10px] border-white shadow-xl lg:shadow-2xl overflow-hidden relative shrink-0 z-0 bg-[#EAF0FC]"
              >
                {circle4.src ? (
                  <Image
                    src={circle4.src}
                    alt={circle4.alt}
                    title={circle4.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 86px, (max-width: 1024px) 176px, 256px"
                    className="object-cover"
                  />
                ) : isHeroLoading ? (
                  <div className="w-full h-full animate-pulse bg-[#EAF0FC]" />
                ) : null}
              </motion.div>
            </div>
          </div>

          {/* Call-to-Action Buttons: Stacked below circles on mobile, centered between them on desktop */}
          <div className="relative z-20 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 w-full max-w-[280px] sm:max-w-none mt-4 sm:mt-6 lg:mt-0">
            <motion.div
              whileHover={shouldReduce ? undefined : { scale: 1.03 }}
              whileTap={shouldReduce ? undefined : { scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <Link
                href={`/${locale}/trips`}
                className="w-full sm:w-auto min-w-[160px] sm:min-w-[180px] h-[46px] sm:h-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-[#FDE61A] hover:bg-[#ebd517] text-[#101C49] font-sans font-bold text-sm sm:text-base transition-all shadow-md cursor-pointer"
              >
                <span>{t.exploreTrips || "Explore Trips"}</span>
                <span className="text-base">&rarr;</span>
              </Link>
            </motion.div>

            <motion.div
              whileHover={shouldReduce ? undefined : { scale: 1.03 }}
              whileTap={shouldReduce ? undefined : { scale: 0.98 }}
              className="w-full sm:w-auto"
            >
              <Link
                href={`/${locale}/contact`}
                className="w-full sm:w-auto min-w-[160px] sm:min-w-[180px] h-[46px] sm:h-auto inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-transparent text-white font-sans font-semibold text-sm sm:text-base border-[1.8px] border-white transition-all shadow-md cursor-pointer"
              >
                {t.exploreDestinations || "Plan Your Journey"}
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating Search Bar Card: Overlaps across the hero bottom boundary into the section below */}
      <div className="relative z-30 max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 lg:-mt-18 pb-8 sm:pb-12">
        <motion.div
          initial={shouldReduce ? undefined : { opacity: 0, y: 24 }}
          animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: shouldReduce ? 0 : 0.25, ease: BRAND_EASE }}
          className="w-full"
        >
          <HeroSearchBar />
        </motion.div>
      </div>
    </section>
  );
}
