
"use client";

import { useMemo } from "react";
import Image from "next/image";
import DestinationCard from "./DestinationCard";
import DestinationsHeader from "./DestinationsHeader";
import { useDestinationsQuery } from "@/features/destinations/useDestinations";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";

export default function DestinationsPage() {
  const { locale, dictionary: dict } = useLocale();

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const {
    data: destinations = [],
    isLoading,
    isError,
    refetch,
  } = useDestinationsQuery({
    PageSize: 100,
    language: backendLanguage,
  });

  return (
    <main className="w-full bg-[#F7F8FC] font-manrope">


      {/* Full Width Section - SVG Container */}
      <section className="relative w-full">
        <DestinationsHeader />
        {/* Top Left Compass */}
        <div
          aria-hidden="true"
          className="absolute top-[90px] left-0 w-[110px] sm:w-[174px] lg:w-[178px] pointer-events-none select-none z-0"
        >
          <Image
            src="/Destinations/compass.svg"
            alt=""
            width={89}
            height={121}
            priority
            className="w-full h-auto object-contain opacity-70 sm:opacity-85"
          />
        </div>

        {/* Top Right Airplane */}
        <div
          aria-hidden="true"
          className="absolute top-35 right-0 w-[50px] sm:w-[82px] lg:w-[86px] pointer-events-none select-none z-0"
        >
          <Image
            src="/Destinations/plane.svg"
            alt=""
            width={87}
            height={113}
            priority
            className="w-full h-auto object-contain opacity-70 sm:opacity-85"
          />
        </div>

        {/* Bottom Left Map */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-[180px] sm:w-[290px] lg:w-[300px] pointer-events-none select-none z-0"

        >
          <Image
            src="/Destinations/flat.svg"
            alt=""
            width={73}
            height={73}
            className="w-full h-auto object-contain opacity-60 sm:opacity-80"
          />
        </div>

        {/* Independent Cards Container */}
        <div className="relative z-10 w-full max-w-[1460px] mx-auto px-2 sm:px-4 lg:px-6 pt-4 pb-25 sm:pb-26 lg:pb-31">

          {/* Loading Skeletons */}
          {isLoading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
              {[1, 2, 3, 4, 5, 6].map((idx) => (
                <div
                  key={idx}
                  className="w-full aspect-[400/320] rounded-[24px] bg-slate-200/70 animate-pulse"
                />
              ))}
            </div>
          )}

          {/* Error State */}
          {isError && !isLoading && (
            <div className="text-center py-16 bg-white rounded-3xl border border-rose-200 p-8 space-y-4 max-w-md mx-auto shadow-xs">
              <p className="font-playfair text-xl font-bold text-[#101C49]">
                {dict.destinations.errorTitle}
              </p>

              <button
                type="button"
                onClick={() => refetch()}
                className="px-6 py-2.5 rounded-full bg-[#1A3399] text-white text-xs sm:text-sm font-bold hover:bg-[#101C49] transition-colors cursor-pointer"
              >
                {dict.common.tryAgain}
              </button>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !isError && destinations.length === 0 && (
            <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 p-8 space-y-4 max-w-md mx-auto shadow-xs">
              <p className="font-playfair text-xl font-bold text-[#101C49]">
                {dict.destinations.states.empty}
              </p>
            </div>
          )}

          {/* Destinations Grid */}
          {!isLoading && !isError && destinations.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
              {destinations.map((dest, index) => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  index={index}
                />
              ))}
            </div>
          )}

        </div>
      </section>
    </main>
  );
}
