"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FiX } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useHotelsQuery } from "@/features/hotels/useHotels";
import { HotelApiItem } from "@/models/hotel";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import AccommodationCard from "./AccommodationCard";
import AccommodationCardSkeleton from "./AccommodationCardSkeleton";
import HotelInquiryModal from "./HotelInquiryModal";
import { ErrorState, EmptyState } from "./AccommodationStates";

export default function AccommodationGridSection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale, dictionary } = useLocale();
  const [selectedHotel, setSelectedHotel] = useState<HotelApiItem | null>(null);

  const qParam = searchParams.get("q") || "";
  const rateParam = searchParams.get("rate")
    ? Number(searchParams.get("rate"))
    : undefined;

  const backendLanguage = localeToBackendLanguage(locale);

  const {
    data: hotels,
    isLoading,
    isError,
    refetch,
  } = useHotelsQuery({
    Language: backendLanguage,
    Search: qParam || undefined,
    Rate: rateParam,
  });

  const handleInquire = (hotel: HotelApiItem) => {
    setSelectedHotel(hotel);
  };

  const handleCloseModal = () => {
    setSelectedHotel(null);
  };

  const handleClearFilters = () => {
    router.push(`/${locale}/accommodation`);
  };

  const hasActiveFilters = Boolean(qParam || rateParam !== undefined);

  return (
    <section id="inquiry" className="w-full bg-[#F7F8FC] py-12 sm:py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Active Filter Pill Badge */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-slate-200/80 shadow-xs text-xs font-semibold text-[#101C49] mb-8 w-fit">
            <span>{dictionary.accommodation.filterBar.filterLabel}</span>
            {qParam && (
              <span className="bg-slate-100 px-2 py-0.5 rounded-md">
                &quot;{qParam}&quot;
              </span>
            )}
            {rateParam !== undefined && (
              <span className="bg-slate-100 px-2 py-0.5 rounded-md">
                {rateParam} {dictionary.accommodation.filterBar.starsSuffix}
              </span>
            )}
            <button
              type="button"
              onClick={handleClearFilters}
              className="text-[#101C49]/60 hover:text-[#101C49] ml-1 cursor-pointer flex items-center gap-1"
            >
              <FiX className="w-3.5 h-3.5" />
              <span>{dictionary.accommodation.filterBar.clear}</span>
            </button>
          </div>
        )}

        {/* Loading Skeletons */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <AccommodationCardSkeleton index={0} />
            <AccommodationCardSkeleton index={1} />
            <AccommodationCardSkeleton index={2} />
            <AccommodationCardSkeleton index={3} />
            <AccommodationCardSkeleton index={4} />
            <AccommodationCardSkeleton index={5} />
          </div>
        )}

        {/* Error State */}
        {!isLoading && isError && (
          <ErrorState
            dict={dictionary.accommodation.states}
            onRetry={() => refetch()}
          />
        )}

        {/* Empty State */}
        {!isLoading && !isError && (!hotels || hotels.length === 0) && (
          <EmptyState dict={dictionary.accommodation.states} />
        )}

        {/* Real Data Grid */}
        {!isLoading && !isError && hotels && hotels.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {hotels.map((hotel, index) => (
              <AccommodationCard
                key={hotel.id}
                hotel={hotel}
                index={index}
                onInquire={handleInquire}
              />
            ))}
          </div>
        )}
      </div>

      {/* Inquiry / Booking Modal */}
      <HotelInquiryModal
        hotel={selectedHotel}
        isOpen={Boolean(selectedHotel)}
        onClose={handleCloseModal}
      />
    </section>
  );
}
