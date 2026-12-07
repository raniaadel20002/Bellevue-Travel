"use client";

import { TripApiItem } from "@/models/trip";
import { useLocale } from "@/shared/providers/LocaleProvider";
import TripCard from "./TripCard";
import TripCardSkeleton from "./TripCardSkeleton";

interface TripsGridProps {
  trips: TripApiItem[];
  isLoading: boolean;
  onClearFilters: () => void;
}

export default function TripsGrid({
  trips,
  isLoading,
  onClearFilters,
}: TripsGridProps) {
  const { dictionary } = useLocale();
  const t = dictionary.tripsPage?.grid || {
    noTrips: "No trips found",
    noTripsDesc:
      "We could not find any trips matching your current filter criteria. Try adjusting your price range, destination, or category.",
    resetFilters: "Reset all filters",
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <TripCardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (trips.length === 0) {
    return (
      <div className="bg-white rounded-[24px] p-8 sm:p-12 text-center shadow-xs border border-gray-100 max-w-xl mx-auto space-y-4 font-sans">
        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#101C49]">
          {t.noTrips}
        </h3>
        <p className="text-sm text-[#5B6580] leading-relaxed">
          {t.noTripsDesc}
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={onClearFilters}
            className="px-6 py-3 rounded-[14px] bg-[#1A3399] hover:bg-[#101C49] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {t.resetFilters}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
      {trips.map((trip, idx) => (
        <TripCard key={trip.id} trip={trip} index={idx} />
      ))}
    </div>
  );
}
