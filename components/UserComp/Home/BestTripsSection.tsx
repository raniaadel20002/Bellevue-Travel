"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useTripsQuery } from "@/features/trips/useTrips";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { resolveApiImageUrl } from "@/shared/utils/imageUrl";
import BestTripCard, { BestTripItemData } from "./BestTripCard";

const EASING = [0.22, 1, 0.36, 1] as const;

export default function BestTripsSection() {
  const { locale, dictionary: dict } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const t = dict?.homePage?.bestTrips;

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const { data: trips = [], isLoading } = useTripsQuery({
    PageSize: 100,
    language: backendLanguage,
  });

  const bestTrips = useMemo<BestTripItemData[]>(() => {
    return trips.map((trip) => {
      const primaryImage = trip.images.find((img) => img.isPrimary);
      const imageUrl = primaryImage?.imageUrl || trip.images[0]?.imageUrl;

      return {
        id: trip.id,
        name: trip.name,
        description: trip.description,
        location: trip.destinationInfo?.name || trip.destination || "Egypt",
        adultPrice: trip.adultPrice,
        currencyName: trip.currencyName,
        categoryName: trip.categoryName,
        tripTypeName: trip.tripTypeName,
        imageUrl: imageUrl ? resolveApiImageUrl(imageUrl) : null,
        durationValue: trip.durationValue,
        durationTypeName: trip.durationTypeName,
        markerID: trip.markerID,
      };
    });
  }, [trips]);

  return (
    <section className="relative w-full bg-[#101C49] overflow-hidden pt-12 sm:pt-14 lg:pt-16 pb-10 sm:pb-12 lg:pb-12">
      {/* Decorative Aquatic SVG Watermarks matching reference */}
      {/* Top-Left: Fish */}
      <div className="absolute top-6 sm:top-10 left-4 sm:left-10 lg:left-14 w-14 h-14 sm:w-18 sm:h-18 lg:w-32 lg:h-32 pointer-events-none select-none">
        <Image
          src="/home/BestTrips/mask.svg"
          alt=""
          width={88}
          height={88}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Top-Right: Snorkel Diving Mask */}
      <div className="absolute top-3 sm:top-10 right-4 sm:right-10 lg:right-14 w-14 h-14 sm:w-18 sm:h-18 lg:w-52 lg:h-52 pointer-events-none select-none">
        <Image
          src="/home/BestTrips/palm.svg"
          alt=""
          width={88}
          height={88}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Heading & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9 lg:mb-10">
          <motion.h2
            className="font-heading italic text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold text-white tracking-tight leading-tight"
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, ease: EASING }}
          >
            {t?.heading || "Best-Selling Trips"}
          </motion.h2>

          <motion.p
            className="mt-2.5 sm:mt-3 font-sans text-sm sm:text-base md:text-lg text-white/90 font-normal leading-relaxed max-w-2xl mx-auto"
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASING }}
          >
            {t?.subtitle ||
              "Find your next favorite adventure among our top picks on the Red Sea."}
          </motion.p>

          {/* Yellow Accent Bar */}
          <motion.div
            className="w-16 sm:w-20 h-1 bg-[#FDE61A] rounded-full mx-auto mt-3.5 sm:mt-4"
            initial={shouldReduceMotion ? undefined : { scaleX: 0 }}
            whileInView={shouldReduceMotion ? undefined : { scaleX: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: 0.12, ease: EASING }}
          />
        </div>

        {/* Loading Skeletons */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="bg-white rounded-[22px] sm:rounded-[26px] overflow-hidden shadow-lg animate-pulse"
              >
                <div className="w-full h-44 sm:h-48 lg:h-[190px] bg-slate-200" />
                <div className="p-4 sm:p-5 space-y-3">
                  <div className="h-3 bg-slate-200 rounded w-1/3" />
                  <div className="h-4 bg-slate-200 rounded w-3/4" />
                  <div className="h-3 bg-slate-200 rounded w-1/2" />
                  <div className="flex justify-between items-center pt-1.5">
                    <div className="h-3.5 bg-slate-200 rounded w-1/3" />
                    <div className="h-4 bg-slate-200 rounded w-1/4" />
                  </div>
                  <div className="space-y-2 pt-2">
                    <div className="h-9 bg-slate-200 rounded-full" />
                    <div className="h-9 bg-slate-200 rounded-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && bestTrips.length === 0 && (
          <div className="text-center py-10">
            <p className="font-sans text-base text-white/70">
              {t?.noTrips || "No trips available at the moment."}
            </p>
          </div>
        )}

        {/* Trips Cards */}
        {!isLoading && bestTrips.length > 0 && (
          <div
            className={
              bestTrips.length <= 4
                ? "flex flex-wrap justify-center gap-5 xl:gap-6"
                : "flex flex-nowrap gap-5 xl:gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            }
          >
            {bestTrips.map((trip, index) => (
              <div
                key={trip.id}
                className={
                  bestTrips.length <= 4
                    ? "w-full sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)] xl:w-[calc((100%-72px)/4)]"
                    : "shrink-0 w-[82%] sm:w-[46%] lg:w-[calc((100%-60px)/4)] xl:w-[calc((100%-72px)/4)]"
                }
              >
                <BestTripCard
                  trip={trip}
                  rawTrip={trips.find((t) => t.id === trip.id)}
                  index={index}
                  locale={locale}
                  dict={dict}
                  shouldReduceMotion={shouldReduceMotion}
                />
              </div>
            ))}
          </div>
        )}

        {/* View More Button */}
        <motion.div
          className="text-center mt-7 sm:mt-9"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 14 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15, ease: EASING }}
        >
          <Link
            href={`/${locale}/trips`}
            className="group inline-flex items-center justify-center gap-2 px-8 py-2.5 sm:py-3 rounded-full border border-white/70 text-white font-sans font-semibold text-sm sm:text-base hover:bg-white/10 hover:border-white transition-all shadow-sm active:scale-[0.98]"
          >
            <span>{t?.viewMore || "View More"}</span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
