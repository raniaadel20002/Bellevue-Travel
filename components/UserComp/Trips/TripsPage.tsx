"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FiSearch, FiX } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import { usePublicTripsQuery } from "@/features/trips/usePublicTrips";
import TripsHeroBanner from "./TripsHeroBanner";
import TripsFiltersPanel, { TripsFilterValues } from "./TripsFiltersPanel";
import TripsGrid from "./TripsGrid";
import TripsPagination from "./TripsPagination";

const PAGE_SIZE = 6;

export default function TripsPage() {
  const { locale, dictionary } = useLocale();
  const searchParams = useSearchParams();

  const initialTypeId = searchParams.get("type")
    ? Number(searchParams.get("type"))
    : undefined;
  const initialDestId = searchParams.get("dest")
    ? Number(searchParams.get("dest"))
    : undefined;
  const initialIsPrivate = searchParams.get("isPrivate")
    ? searchParams.get("isPrivate") === "true"
    : undefined;
  const initialMinPrice = searchParams.get("minPrice")
    ? Number(searchParams.get("minPrice"))
    : undefined;
  const initialMaxPrice = searchParams.get("maxPrice")
    ? Number(searchParams.get("maxPrice"))
    : undefined;
  const initialSearch = searchParams.get("q") || "";
  const initialPage = searchParams.get("page")
    ? Math.max(1, Number(searchParams.get("page")))
    : 1;

  const [filters, setFilters] = useState<TripsFilterValues>({
    typeId: initialTypeId,
    destinationId: initialDestId,
    isPrivate: initialIsPrivate,
    minPrice: initialMinPrice,
    maxPrice: initialMaxPrice,
    search: initialSearch,
  });

  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);
  const [currentPage, setCurrentPage] = useState(initialPage);

  useEffect(() => {
    const qSearch = searchParams.get("q") || "";
    const isPrivateParam = searchParams.get("isPrivate");
    setFilters({
      typeId: searchParams.get("type")
        ? Number(searchParams.get("type"))
        : undefined,
      destinationId: searchParams.get("dest")
        ? Number(searchParams.get("dest"))
        : undefined,
      isPrivate: isPrivateParam !== null ? isPrivateParam === "true" : undefined,
      minPrice: searchParams.get("minPrice")
        ? Number(searchParams.get("minPrice"))
        : undefined,
      maxPrice: searchParams.get("maxPrice")
        ? Number(searchParams.get("maxPrice"))
        : undefined,
      search: qSearch,
    });
    setDebouncedSearch(qSearch);
  }, [searchParams]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 350);
    return () => clearTimeout(timer);
  }, [filters.search]);

  const backendLanguage = useMemo(
    () => localeToBackendLanguage(locale),
    [locale]
  );

  const { data: allTrips = [], isLoading } = usePublicTripsQuery({
    typeId: filters.typeId,
    destinationId: filters.destinationId,
    isPrivate: filters.isPrivate,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    search: debouncedSearch,
    language: backendLanguage,
  });

  const totalPages = Math.max(1, Math.ceil(allTrips.length / PAGE_SIZE));

  const paginatedTrips = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return allTrips.slice(startIndex, startIndex + PAGE_SIZE);
  }, [allTrips, currentPage]);

  const handleFilterChange = (nextFilters: TripsFilterValues) => {
    setFilters(nextFilters);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFilters({
      typeId: undefined,
      destinationId: undefined,
      isPrivate: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      search: "",
    });
    setDebouncedSearch("");
    setCurrentPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 380, behavior: "smooth" });
    }
  };

  const searchPlaceholder =
    dictionary.tripsPage?.filters?.search || "Search";

  return (
    <div className="w-full bg-[#F7F8FC] min-h-screen">
      {/* Hero Banner */}
      <TripsHeroBanner />

      {/* Main Content Area */}
      <main className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8 xl:gap-8">
          {/* Left Sidebar Filter */}
          <TripsFiltersPanel
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
          />

          {/* Right Content Area */}
          <div className="flex-1 min-w-0 w-full">
            {/* Right-aligned Pill Search Input matching Figma Trips.png */}
            <div className="flex justify-end mb-6 sm:mb-8">
              <div className="relative w-full sm:w-[290px] md:w-[290px] h-[46px] bg-white border border-[#C9D3EC] rounded-full px-4 flex items-center shadow-2xs transition-colors focus-within:border-[#1A3399]">
                <FiSearch className="w-4 h-4 text-[#101C49] shrink-0 mr-2.5 pointer-events-none"/>
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  value={filters.search}
                  onChange={(e) =>
                    handleFilterChange({ ...filters, search: e.target.value })
                  }
                  aria-label={searchPlaceholder}
                  className="w-full h-full bg-transparent text-sm text-[#182B38] placeholder:text-[#182B38] outline-none font-sans"
                />
                {filters.search && (
                  <button
                    type="button"
                    onClick={() =>
                      handleFilterChange({ ...filters, search: "" })
                    }
                    aria-label="Clear search"
                    className="text-gray-400 hover:text-gray-600 cursor-pointer ml-1 p-1"
                  >
                    <FiX className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Trips Grid */}
            <TripsGrid
              trips={paginatedTrips}
              isLoading={isLoading}
              onClearFilters={handleResetFilters}
            />

            {/* Pagination Controls */}
            {!isLoading && totalPages > 1 && (
              <TripsPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        </div>
      </main >
    </div >
  );
}
