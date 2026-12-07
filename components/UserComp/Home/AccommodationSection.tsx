"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useHotelsQuery } from "@/features/hotels/useHotels";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { HotelApiItem } from "@/models/hotel";
import HomeAccommodationCard from "./HomeAccommodationCard";
import HotelInquiryModal from "../Accommodation/HotelInquiryModal";

const EASE = [0.22, 1, 0.36, 1] as const;

function HomeAccommodationCardSkeleton() {
  return (
    <div className="bg-white rounded-[28px] sm:rounded-[32px] p-5 sm:p-6 shadow-[0_4px_24px_rgba(16,28,73,0.05)] flex flex-col justify-between animate-pulse">
      <div>
        <div className="w-full aspect-[16/10] rounded-[20px] sm:rounded-[22px] bg-slate-200" />
        <div className="pt-4 sm:pt-5">
          <div className="h-4 w-28 bg-slate-200 rounded mb-2.5" />
          <div className="h-6 w-3/4 bg-slate-200 rounded mb-2" />
          <div className="h-4 w-1/2 bg-slate-200 rounded mb-6" />
        </div>
      </div>
      <div className="h-12 w-full bg-slate-200 rounded-full" />
    </div>
  );
}

export default function AccommodationSection() {
  const { locale, dictionary: dict } = useLocale();
  const reduced = useReducedMotion();
  const [selectedHotel, setSelectedHotel] = useState<HotelApiItem | null>(null);

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const {
    data: hotels,
    isLoading,
    isError,
  } = useHotelsQuery({ Language: backendLanguage });

  const displayHotels = useMemo(() => {
    return hotels || [];
  }, [hotels]);

  const headerVariant = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: {
      duration: reduced ? 0.15 : 0.5,
      delay: reduced ? 0 : delay,
      ease: EASE,
    },
  });

  return (
    <section
      id="accommodation"
      className="w-full bg-[#F7F8FC] py-4 sm:py-8 lg:py-12"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-10 sm:mb-12">
          <motion.h2
            {...headerVariant(0.1)}
            className="font-[family-name:var(--font-heading)] italic font-semibold sm:font-bold text-3xl sm:text-4xl lg:text-[44px] text-[#101C49] tracking-tight mb-2 sm:mb-2.5 text-center"
          >
            {dict.homePage?.accommodation?.heading || "Accommodation in Egypt"}
          </motion.h2>

          <motion.p
            {...headerVariant(0.2)}
            className="font-sans text-sm sm:text-base text-[#5B6580] max-w-xl mx-auto font-normal text-center"
          >
            {dict.homePage?.accommodation?.subtitle ||
              "Handpicked hotels & resorts, from the Red Sea to the Nile."}
          </motion.p>
        </div>

        {/* Loading Skeletons */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
            <HomeAccommodationCardSkeleton />
            <HomeAccommodationCardSkeleton />
            <HomeAccommodationCardSkeleton />
          </div>
        )}

        {/* Error State */}
        {!isLoading && isError && (
          <div className="bg-white rounded-[28px] p-8 sm:p-12 text-center border border-[#EAF0FC] max-w-xl mx-auto">
            <p className="font-sans text-base text-[#101C49] mb-4">
              {dict.homePage?.accommodation?.errorLoading ||
                "Unable to load accommodations at this time."}
            </p>
            <Link
              href={`/${locale}/accommodation`}
              className="inline-flex px-7 py-3 rounded-full bg-[#101C49] text-white font-sans text-sm font-semibold hover:bg-[#1A3399] transition-colors"
            >
              {dict.homePage?.accommodation?.browseAll || "Browse All Hotels"}
            </Link>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && displayHotels.length === 0 && (
          <div className="bg-white rounded-[28px] p-8 sm:p-12 text-center border border-[#EAF0FC] max-w-xl mx-auto">
            <p className="font-sans text-base text-[#101C49]">
              {dict.homePage?.accommodation?.noHotels ||
                "No accommodations available at the moment."}
            </p>
          </div>
        )}

        {/* Accommodation Cards */}
        {!isLoading && !isError && displayHotels.length > 0 && (
          <div
            className={
              displayHotels.length <= 3
                ? "flex flex-wrap justify-center gap-6 sm:gap-7 lg:gap-8"
                : "flex flex-nowrap gap-6 sm:gap-7 lg:gap-8 overflow-x-auto pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            }
          >
            {displayHotels.map((hotel, index) => (
              <div
                key={hotel.id}
                className={
                  displayHotels.length <= 3
                    ? "w-full md:w-[calc((100%-28px)/2)] lg:w-[calc((100%-64px)/3)]"
                    : "shrink-0 w-[85%] sm:w-[70%] md:w-[46%] lg:w-[calc((100%-64px)/3)]"
                }
              >
                <HomeAccommodationCard
                  hotel={hotel}
                  index={index}
                  onInquire={(item) => setSelectedHotel(item)}
                />
              </div>
            ))}
          </div>
        )}

        {/* View All Button */}
        <motion.div
          {...headerVariant(0.3)}
          className="mt-10 sm:mt-12 flex justify-center"
        >
          <Link
            href={`/${locale}/accommodation`}
            className="inline-flex items-center justify-center px-9 sm:px-11 py-3 rounded-full border border-[#101C49] text-[#101C49] font-sans font-semibold text-sm sm:text-base hover:bg-[#101C49] hover:text-white transition-all duration-200 shadow-sm active:scale-[0.98]"
          >
            {dict.homePage?.accommodation?.viewAll || "View All"}
          </Link>
        </motion.div>
      </div>

      {/* Inquiry Modal */}
      <HotelInquiryModal
        hotel={selectedHotel}
        isOpen={Boolean(selectedHotel)}
        onClose={() => setSelectedHotel(null)}
      />
    </section>
  );
}
