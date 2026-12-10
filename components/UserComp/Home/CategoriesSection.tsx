
"use client";

import { useMemo, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useTripTypesQuery } from "@/features/tripTypes/useTripTypes";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { FiArrowUpRight } from "react-icons/fi";
import Image from "next/image";
import HomeCategoryCard from "./HomeCategoryCard";

const EASING = [0.22, 1, 0.36, 1] as const;

export default function CategoriesSection() {
  const { locale, dictionary: dict } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const { data: rawTripTypes = [], isLoading } = useTripTypesQuery({
    PageNumber: 1,
    PageSize: 100,
    language: backendLanguage,
  });

  const tripTypes = useMemo(() => {
    return rawTripTypes.filter((t) => Boolean(t && t.name?.trim()));
  }, [rawTripTypes]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;

    const el = trackRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;

    isDragging.current = true;
    startX.current = e.clientX;
    scrollStart.current = el.scrollLeft;

    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;

    const el = trackRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;

    e.preventDefault();
    el.scrollLeft = scrollStart.current - (e.clientX - startX.current);
  };

  const stopDragging = () => {
    isDragging.current = false;
  };

  return (
    <section className="relative w-full h-[] py-14 bg-[#F7F8FC] overflow-hidden">
      {/* Camel */}
      <Image
        src="/Categories/camal.svg"
        alt=""
        width={220}
        height={150}
        className="absolute left-0 top-[5%] lg:top-[12%] w-[33%] sm:w-[12%] lg:w-[13%] h-auto pointer-events-none z-0"
      />

      <Image
        src="/Categories/fins.svg"
        alt=""
        width={110}
        height={120}
        className="absolute right-0 top-[2%] lg:top-[15%] w-[19%] sm:w-[10%] lg:w-[7%] h-auto pointer-events-none z-0"
      />

      <Image
        src="/Categories/Plane.svg"
        alt=""
        width={60}
        height={60}
        className="absolute left-[22%] sm:left-[10%] lg:left-[57.5%] top-[87%] lg:top-[82%] w-[180px] sm:w-[45px] lg:w-[280px] h-auto pointer-events-none z-0"
      />

      {/* Existing Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">

        {/* Section Heading & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 lg:mb-12">
          <motion.h2
            className="font-heading italic text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-[#101C49] tracking-tight leading-tight"
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASING }}
          >
            {dict.homePage?.categories?.heading || "Categories"}
          </motion.h2>

          <motion.p
            className="mt-3 sm:mt-4 font-sans text-sm sm:text-base md:text-lg lg:text-[19px] text-[#101C49] font-normal leading-relaxed max-w-2xl mx-auto"
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASING }}
          >
            {dict.homePage?.categories?.description ||
              "From golden dunes to coral reefs, pick the Red Sea experience that fits your trip."}
          </motion.p>
        </div>

        {/* Sub-bar */}
        <div className="hidden sm:flex items-center justify-between max-w-[1360px] mx-auto mb-8 lg:mb-10">
          <span className="font-sans text-base sm:text-lg lg:text-[22px] text-[#5B6580] font-normal">
            {dict.homePage?.categories?.subtitle ||
              "Everything for Your Egyptian Adventure"}
          </span>

          <Link
            href={`/${locale}/categories`}
            className="group inline-flex items-center gap-1.5 font-sans font-semibold text-base sm:text-lg text-[#101C49] hover:text-[#1A3399] transition-colors"
          >
            <span>
              {dict.homePage?.categories?.viewAll || "View All Categories"}
            </span>
            <FiArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="flex overflow-visible pb-4 sm:pb-0 gap-4 sm:gap-6 lg:gap-7 max-w-[1360px] mx-auto justify-center">
            {[0, 1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="shrink-0 w-[210px] sm:w-[230px] md:w-[240px] lg:w-[246px] aspect-square rounded-full bg-[#EAF0FC]/60 border-4 sm:border-[6px] border-white shadow-sm animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && tripTypes.length === 0 && (
          <div className="text-center py-12">
            <p className="font-sans text-base text-[#5B6580]">
              {dict.homePage?.categories?.emptyTitle ||
                "No categories available at the moment."}
            </p>
          </div>
        )}

        {/* Categories - Native Horizontal Scroll */}
        {!isLoading && tripTypes.length > 0 && (
          <div className="max-w-[1360px] mx-auto">
            <div
              ref={trackRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={stopDragging}
              onPointerCancel={stopDragging}
              onLostPointerCapture={stopDragging}
              className={`flex flex-nowrap items-center gap-4 sm:gap-6 lg:gap-7 overflow-x-auto py-10 my-0 select-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
                tripTypes.length <= 4
                  ? "lg:justify-center lg:overflow-x-visible"
                  : "cursor-grab active:cursor-grabbing"
              }`}
              style={{ touchAction: "pan-y pan-x pinch-zoom" }}
            >
              {tripTypes.map((type, index) => (
                <div key={type.id} className="shrink-0">
                  <HomeCategoryCard
                    type={type}
                    index={index}
                    locale={locale}
                  />
                </div>
              ))}
            </div>

            {/* Mobile View All */}
            <div className="mt-8 text-center sm:hidden px-4">
              <Link
                href={`/${locale}/categories`}
                className="inline-block w-full max-w-[340px] py-3.5 px-6 rounded-full border-2 border-[#101C49] text-[#101C49] font-sans font-semibold text-base text-center hover:bg-[#101C49] hover:text-white transition-all duration-300"
              >
                {dict.homePage?.categories?.viewAll || "View All Categories"}
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
