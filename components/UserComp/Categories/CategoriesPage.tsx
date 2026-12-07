"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import CategoryCard from "./CategoryCard";
import { useTripTypesQuery } from "@/features/tripTypes/useTripTypes";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function CategoriesPage() {
  const { locale, dictionary: dict } = useLocale();
  const shouldReduce = useReducedMotion();

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const {
    data: rawTripTypes = [],
    isLoading,
    isError,
    refetch,
  } = useTripTypesQuery({
    PageNumber: 1,
    PageSize: 100,
    language: backendLanguage,
  });

  const categoriesList = useMemo(() => {
    return rawTripTypes.filter((t) => Boolean(t && t.name?.trim()));
  }, [rawTripTypes]);

  const rawTitle = dict.categoriesPage?.title || "Explore Egypt by Category";
  const titleWords = rawTitle.split(" ");
  const titlePrefix =
    titleWords.length >= 2 ? titleWords.slice(0, -1).join(" ") : rawTitle;
  const titleAccent =
    titleWords.length >= 2 ? titleWords[titleWords.length - 1] : "";

  return (
    <main className="w-full bg-[#F7F8FC] py-8 sm:py-10 lg:py-14 min-h-screen font-manrope">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Breadcrumb Navigation matching Figma Categories.png */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-center gap-2 text-xs sm:text-sm font-manrope text-[#5B6580] mb-4 sm:mb-5"
        >
          <Link
            href={`/${locale}`}
            className="hover:text-[#101C49] transition-colors"
          >
            {dict.categoriesPage?.breadcrumbHome || "Home"}
          </Link>
          <span className="text-[#5B6580]">/</span>
          <span className="font-semibold text-[#1A3399]">
            {dict.categoriesPage?.breadcrumbCategories || "Categories"}
          </span>
        </nav>

        {/* Center Editorial Title & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 lg:mb-12">
          <motion.h1
            initial={shouldReduce ? undefined : { opacity: 0, y: 18 }}
            animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: BRAND_EASE }}
            className="font-playfair font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[54px] xl:text-[58px] leading-tight text-[#101C49]"
          >
            <span>{titlePrefix} </span>
            {titleAccent && (
              <span className="text-[#1A3399]">{titleAccent}</span>
            )}
          </motion.h1>

          {/* Yellow Underline Bar below Title */}
          <div className="w-14 sm:w-16 h-[3px] bg-[#FDE61A] rounded-full mx-auto mt-2.5 sm:mt-3" />

          {/* Subtitle */}
          <motion.p
            initial={shouldReduce ? undefined : { opacity: 0, y: 14 }}
            animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: BRAND_EASE }}
            className="font-manrope text-xs sm:text-sm md:text-base text-[#5B6580] leading-relaxed max-w-2xl mx-auto mt-4 sm:mt-5"
          >
            {dict.categoriesPage?.subtitle ||
              "Choose your ideal Red Sea or Nile experience. Bookmark your favorite categories or tap any row to inspect top excursions and starting rates."}
          </motion.p>

          {/* Decorative Sun Ornament Divider matching Figma Categories.png */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 my-6 sm:my-8 overflow-hidden">
            <motion.span
              aria-hidden="true"
              initial={shouldReduce ? undefined : { scaleX: 0 }}
              animate={shouldReduce ? undefined : { scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: BRAND_EASE }}
              className="origin-right w-14 sm:w-16 md:w-18 lg:w-22 h-[1.5px] bg-[#FDE61A]"
            />
            <div className="w-12 h-6 sm:w-14 sm:h-7 flex items-center justify-center shrink-0">
              <Image
                src="/Categories/sun-ornament.svg"
                alt=""
                width={56}
                height={30}
                priority
                className="w-full h-auto object-contain"
              />
            </div>
            <motion.span
              aria-hidden="true"
              initial={shouldReduce ? undefined : { scaleX: 0 }}
              animate={shouldReduce ? undefined : { scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: BRAND_EASE }}
              className="origin-left w-14 sm:w-16 md:w-18 lg:w-22 h-[1.5px] bg-[#FDE61A]"
            />
          </div>
        </div>

        {/* Section Indicator: Dark Navy Dot + Text matching Figma Categories.png */}
        <div className="flex items-center gap-2 mb-6 sm:mb-8">
          <span className="w-2.5 h-2.5 rounded-full bg-[#101C49] shrink-0" />
          <span className="font-manrope font-bold text-sm sm:text-base text-[#101C49]">
            {dict.categoriesPage?.badge || "Curated Activity Categories"}
          </span>
        </div>

        {/* Loading Skeletons */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-7 lg:gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
              <div key={idx} className="space-y-3">
                <div className="w-full aspect-[566/502] rounded-[24px] bg-slate-200/70 animate-pulse" />
                <div className="h-5 w-24 bg-slate-200/70 rounded-md animate-pulse" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {isError && !isLoading && (
          <div className="text-center py-16 bg-white rounded-3xl border border-rose-200 p-8 space-y-4 max-w-md mx-auto shadow-xs">
            <p className="font-playfair text-xl font-bold text-[#101C49]">
              {dict.categoriesPage?.errorTitle || "Unable to load categories."}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="px-6 py-2.5 rounded-full bg-[#1A3399] text-white text-xs sm:text-sm font-bold hover:bg-[#101C49] transition-colors cursor-pointer"
            >
              {dict.categoriesPage?.retry || "Try Again"}
            </button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && categoriesList.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 p-8 space-y-4 max-w-md mx-auto shadow-xs">
            <p className="font-playfair text-xl font-bold text-[#101C49]">
              {dict.categoriesPage?.emptyTitle ||
                "No categories available at the moment."}
            </p>
          </div>
        )}

        {/* 4-Column Curated Categories Grid matching Figma Categories.png */}
        {!isLoading && !isError && categoriesList.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-7 lg:gap-8">
            {categoriesList.map((category, idx) => (
              <CategoryCard key={category.id} category={category} index={idx} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
