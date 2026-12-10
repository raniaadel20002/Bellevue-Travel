"use client";

import { useMemo, useState } from "react";
import { FiMapPin, FiChevronDown, FiFilter, FiX } from "react-icons/fi";
import { useTripTypesQuery } from "@/features/tripTypes/useTripTypes";
import { useDestinationsQuery } from "@/features/destinations/useDestinations";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import TripsPriceFilterFields from "./TripsPriceFilterFields";
import TripsCategoryFilter from "./TripsCategoryFilter";
import TripsTypesFilter from "./TripsTypesFilter";

export interface TripsFilterValues {
  typeId?: number;
  destinationId?: number;
  isPrivate?: boolean;
  minPrice?: number;
  maxPrice?: number;
  search: string;
}

interface TripsFiltersPanelProps {
  filters: TripsFilterValues;
  onChange: (next: TripsFilterValues) => void;
  onReset: () => void;
}

const JUNK_NAMES = new Set(["test", "hf", "string", "stringen", "hv"]);

export default function TripsFiltersPanel({
  filters,
  onChange,
  onReset,
}: TripsFiltersPanelProps) {
  const { locale, dictionary } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = dictionary.tripsPage?.filters || {
    filter: "Filter",
    clearAllFilter: "Clear all filter",
    destination: "Destination",
    anyDestination: "Any Destination",
    priceRange: "Price Range",
    to: "To",
    categories: "Categories",
    allCategories: "All Categories",
    categoryPrivate: "Private",
    categoryGroup: "Group",
    tripTypes: "Trip Types",
    allTrips: "All Trips",
  };

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const { data: rawTripTypes = [], isLoading: isTripTypesLoading } =
    useTripTypesQuery({
      PageSize: 100,
      language: backendLanguage,
    });

  const { data: rawDestinations = [] } = useDestinationsQuery({
    PageSize: 100,
    language: backendLanguage,
  });

  const cleanTripTypes = useMemo(() => {
    return rawTripTypes.filter((type) => {
      const name = type.name?.toLowerCase().trim() || "";
      return name && !JUNK_NAMES.has(name);
    });
  }, [rawTripTypes]);

  const cleanDestinations = useMemo(() => {
    return rawDestinations.filter((dest) => {
      const name = dest.name?.toLowerCase().trim() || "";
      return name && !JUNK_NAMES.has(name);
    });
  }, [rawDestinations]);

  const hasActiveFilters = Boolean(
    filters.typeId !== undefined ||
      filters.destinationId !== undefined ||
      filters.isPrivate !== undefined ||
      filters.minPrice !== undefined ||
      filters.maxPrice !== undefined
  );

  return (
    <aside className="w-full lg:w-[280px] xl:w-[300px] shrink-0 font-sans">
      {/* Mobile Toggle Button */}
      <div className="lg:hidden mb-4">
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="w-full h-12 rounded-[14px] bg-[#EAF0FC] text-[#101C49] font-bold text-sm px-4 flex items-center justify-between cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <FiFilter className="w-4 h-4 text-[#1A3399]" />
            <span>{t.filter}</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-[#1A3399]" />
            )}
          </span>
          {mobileOpen ? (
            <FiX className="w-4 h-4" />
          ) : (
            <FiChevronDown className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Main Filter Sidebar Card */}
      <div
        className={`${
          mobileOpen ? "block" : "hidden"
        } lg:block bg-[#EAF0FC] rounded-[24px] p-6 space-y-6 shadow-xs`}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="font-sans font-extrabold text-xl text-[#101C49]">
            {t.filter}
          </h2>
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-sans font-semibold text-[#1A3399] hover:underline cursor-pointer"
          >
            {t.clearAllFilter}
          </button>
        </div>

        {/* Destination Section */}
        <div>
          <label className="flex items-center gap-1.5 text-sm font-bold font-sans text-[#101C49] tracking-wider mb-2.5">
            <FiMapPin className="w-3.5 h-3.5 text-[#101C49]" />
            <span>{t.destination}</span>
          </label>
          <div className="relative">
            <select
              value={
                filters.destinationId !== undefined
                  ? String(filters.destinationId)
                  : ""
              }
              onChange={(e) =>
                onChange({
                  ...filters,
                  destinationId: e.target.value
                    ? Number(e.target.value)
                    : undefined,
                })
              }
              aria-label={t.destination}
              className="w-full h-[46px] rounded-[14px] bg-white border border-[#C9D3EC] px-3.5 pr-8 text-sm text-[#182B38] appearance-none cursor-pointer truncate focus:outline-none focus:border-[#1A3399] transition-colors"
            >
              <option value="">{t.anyDestination}</option>
              {cleanDestinations.map((dest) => (
                <option key={dest.id} value={dest.id}>
                  {dest.name}
                </option>
              ))}
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Price Range Section */}
        <TripsPriceFilterFields
          label={t.priceRange}
          toLabel={t.to}
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onMinPriceChange={(val) => onChange({ ...filters, minPrice: val })}
          onMaxPriceChange={(val) => onChange({ ...filters, maxPrice: val })}
        />

        {/* Divider */}
        <div className="border-t border-[#C9D3EC]" />

        {/* Categories Section */}
        <TripsCategoryFilter
          isPrivate={filters.isPrivate}
          onChange={(isPrivate) => onChange({ ...filters, isPrivate })}
          title={t.categories}
          allCategoriesLabel={t.allCategories}
          privateLabel={t.categoryPrivate}
          groupLabel={t.categoryGroup}
        />

        {/* Divider */}
        <div className="border-t border-[#C9D3EC]" />

        {/* Trip Types Section */}
        <TripsTypesFilter
          selectedTypeId={filters.typeId}
          tripTypes={cleanTripTypes}
          isLoading={isTripTypesLoading}
          onChange={(typeId) => onChange({ ...filters, typeId })}
          title={t.tripTypes}
          allTripsLabel={t.allTrips}
        />
      </div>
    </aside>
  );
}
