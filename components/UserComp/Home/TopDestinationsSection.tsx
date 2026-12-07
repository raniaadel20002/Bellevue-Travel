
"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiChevronRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useDestinationsQuery } from "@/features/destinations/useDestinations";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function TopDestinationsSection() {
  const { locale, dictionary: dict } = useLocale();
  const reduced = useReducedMotion();

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const { data: destinations = [], isLoading } = useDestinationsQuery({
    PageSize: 100,
    language: backendLanguage,
  });

  const displayDestinations = destinations;

  const headerVariant = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: {
      duration: reduced ? 0.1 : 0.6,
      delay: reduced ? 0 : delay,
      ease: EASE,
    },
  });

  const lineVariant = (delay: number, direction: "left" | "right") => ({
    initial: { opacity: 0, scaleX: 0, transformOrigin: direction },
    whileInView: { opacity: 1, scaleX: 1 },
    viewport: { once: true, margin: "-60px" },
    transition: {
      duration: reduced ? 0.1 : 0.7,
      delay: reduced ? 0 : delay,
      ease: EASE,
    },
  });

  const cardVariant = (index: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: {
      duration: reduced ? 0.1 : 0.5,
      delay: reduced ? 0 : 0.1 + index * 0.1,
      ease: EASE,
    },
  });

  return (
    <section className="relative w-full py-16 sm:py-20 lg:py-14 bg-[#F7F8FC] overflow-hidden">

      {/* Compass Doodle - Top Left */}
      <motion.div
        initial={{ opacity: 0, x: reduced ? 0 : -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduced ? 0.1 : 0.7, ease: EASE }}
        className="absolute left-[3%] top-6 sm:left-[4%] sm:top-8 lg:left-[5.5%] lg:top-10 w-[76px] sm:w-[115px] lg:w-[185px] pointer-events-none z-0"
        aria-hidden="true"
      >
        <Image
          src="/home/destnation/compass.svg"
          alt=""
          width={185}
          height={130}
          className="w-full h-auto object-contain"
        />
      </motion.div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">

        {/* Section Title */}
        <div className="text-center mb-2">
          <div className="inline-flex flex-nowrap items-center justify-center gap-2 sm:gap-4 lg:gap-6">
            <motion.h2
              {...headerVariant(0.2)}
              className="whitespace-nowrap font-heading italic text-2xl sm:text-4xl lg:text-[50px] font-bold tracking-[0.04em] text-[#101C49] leading-tight"
            >
              {dict.homePage?.topDestinations?.heading || "Top Destinations"}
            </motion.h2>
          </div>
        </div>

        {/* Section Subtitle */}
        <motion.p
          {...headerVariant(0.3)}
          className="font-sans text-center text-sm sm:text-base text-[#20283A] max-w-xl mx-auto mb-6 sm:mb-8"
        >
          {dict.homePage?.topDestinations?.subtitle || "Sea, desert and history in perfect harmony"}
        </motion.p>

        {/* View All Destinations Link */}
        <motion.div
          {...headerVariant(0.4)}
          className="flex justify-start sm:justify-end mb-4 sm:mb-5"
        >
          <Link
            href={`/${locale}/destinations`}
            className="group inline-flex items-center gap-1.5 font-sans font-semibold text-base sm:text-lg text-[#101C49] hover:text-[#1A3399] transition-colors"
          >
            <span>{dict.homePage?.topDestinations?.viewAll || "View All Destinations"}</span>
            <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Cards Wrapper */}
        <div className="relative">

          {/* Loading Skeleton */}
          {isLoading && (
            <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-7">
              {[1, 2, 3, 4].map((idx) => (
                <div
                  key={idx}
                  className="aspect-[1/1.3] sm:aspect-[1/1.1] lg:aspect-[1/1.05] rounded-[20px] sm:rounded-[28px] bg-[#101C49]/10 animate-pulse"
                />
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && displayDestinations.length === 0 && (
            <motion.div
              {...headerVariant(0.5)}
              className="relative z-10 text-center py-10"
            >
              <p className="font-heading text-sm sm:text-base text-[#101C49]/70">
                {dict.homePage?.topDestinations?.noDestinations || "No destinations available at the moment."}
              </p>
            </motion.div>
          )}

          {/* Actual Backend Destinations */}
          {!isLoading && displayDestinations.length > 0 && (
            <div
              className={`relative z-10 ${
                displayDestinations.length === 1
                  ? "grid grid-cols-1 max-w-sm mx-auto"
                  : displayDestinations.length <= 4
                  ? "flex flex-wrap justify-center gap-3.5 sm:gap-6 lg:gap-7"
                  : "flex flex-nowrap gap-3.5 sm:gap-6 lg:gap-7 overflow-x-auto pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
              }`}
            >
              {displayDestinations.map((dest, index) => {
                const imageSrc = dest.imageUrl
                  ? resolveApiImageUrl(dest.imageUrl)
                  : "";

                return (
                  <motion.div
                    key={dest.id}
                    {...cardVariant(index)}
                    className={
                      displayDestinations.length === 1
                        ? ""
                        : displayDestinations.length <= 4
                        ? "w-[calc((100%-14px)/2)] sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-84px)/4)]"
                        : "shrink-0 w-[68%] sm:w-[44%] lg:w-[calc((100%-84px)/4)]"
                    }
                  >
                    <Link
                      href={`/${locale}/trips?dest=${dest.id}`}
                      className="group relative block w-full scale-[0.92] sm:scale-[0.96] lg:scale-100 aspect-[1/1.3] sm:aspect-[1/1.1] lg:aspect-[1/1.05] rounded-[28px] overflow-hidden shadow-[0px_14px_32px_0px_#013E5124] hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 bg-[#101C49]"
                    >
                      {imageSrc ? (
                        <Image
                          src={imageSrc}
                          alt={dest.name}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <NoImagesPlaceholder />
                      )}

                      {/* Bottom Gradient Overlay */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#101C49]/95 via-[#101C49]/5 to-transparent"
                      />

                      {/* Card Bottom Content */}
                      <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 lg:p-6 flex items-end justify-between z-10">
                        <div className="pr-1 sm:pr-3">
                          <h3 className="font-heading text-xl sm:text-2xl lg:text-[28px] font-bold text-white tracking-wide leading-tight mb-1">
                            {dest.name}
                          </h3>
                          {dest.tripsCount !== undefined && (
                            <p className="font-sans text-[11px] sm:text-xs lg:text-sm text-white/85 font-normal leading-snug">
                              {dest.tripsCount}{" "}
                              {dest.tripsCount === 1
                                ? (dict.homePage?.topDestinations?.trip || "Trip")
                                : (dict.homePage?.topDestinations?.trips || "Trips")}
                            </p>
                          )}
                        </div>

                        <div className="hidden sm:flex shrink-0 w-8 h-8 rounded-full items-center justify-center text-white transition-transform group-hover:translate-x-1">
                          <FiChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

      </div>

      {/* Map Doodle - Bottom Left */}
      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduced ? 0.1 : 0.7, delay: 0.2, ease: EASE }}
        className="absolute left-[3%] bottom-2 sm:left-[4%] sm:bottom-3 lg:left-[5%] lg:bottom-3 w-[58px] sm:w-[82px] lg:w-[115px] pointer-events-none z-0"
        aria-hidden="true"
      >
        <Image
          src="/home/destnation/map.svg"
          alt=""
          width={115}
          height={100}
          className="w-full h-auto object-contain"
        />
      </motion.div>

      {/* Flat Doodle - Bottom Right */}
      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduced ? 0.1 : 0.7, delay: 0.3, ease: EASE }}
        className="absolute right-[1%] bottom-0 sm:right-[2%] lg:right-[2.5%] w-[105px] sm:w-[140px] lg:w-[190px] pointer-events-none z-0"
        aria-hidden="true"
      >
        <Image
          src="/home/destnation/flat.svg"
          alt=""
          width={190}
          height={125}
          className="w-full h-auto object-contain"
        />
      </motion.div>

    </section>
  );
}
