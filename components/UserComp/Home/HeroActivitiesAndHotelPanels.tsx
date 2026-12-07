"use client";

import React from "react";
import { FiChevronDown } from "react-icons/fi";
import { DestinationApiItem } from "@/models/destination";
import { TripTypeItem } from "@/models/tripType";

interface HeroActivitiesFieldsProps {
  destId?: number;
  onDestChange: (val?: number) => void;
  typeId?: number;
  onTypeChange: (val?: number) => void;
  cat?: number;
  onCatChange: (val?: number) => void;
  keyword: string;
  onKeywordChange: (val: string) => void;
  destinations: DestinationApiItem[];
  tripTypes: TripTypeItem[];
  t: any;
}

export function HeroActivitiesFields({
  destId,
  onDestChange,
  typeId,
  onTypeChange,
  cat,
  onCatChange,
  keyword,
  onKeywordChange,
  destinations,
  tripTypes,
  t,
}: HeroActivitiesFieldsProps) {
  return (
    <>
      {/* Destination Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.destinationLabel || "Destination"}
        </label>
        <div className="relative flex items-center justify-between">
          <select
            value={destId !== undefined ? String(destId) : ""}
            onChange={(e) => onDestChange(e.target.value ? Number(e.target.value) : undefined)}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] bg-transparent appearance-none focus:outline-hidden cursor-pointer pr-4 truncate"
          >
            <option value="">{t.allDestinations || "All Destinations"}</option>
            {destinations.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
          <FiChevronDown className="absolute right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#101C49] pointer-events-none" />
        </div>
      </div>

      {/* Activity / Trip Type Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.tripTypeLabel || "Activity"}
        </label>
        <div className="relative flex items-center justify-between">
          <select
            value={typeId !== undefined ? String(typeId) : ""}
            onChange={(e) => onTypeChange(e.target.value ? Number(e.target.value) : undefined)}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] bg-transparent appearance-none focus:outline-hidden cursor-pointer pr-4 truncate"
          >
            <option value="">{t.allTripTypes || "All Activities"}</option>
            {tripTypes.map((tt) => (
              <option key={tt.id} value={tt.id}>
                {tt.name}
              </option>
            ))}
          </select>
          <FiChevronDown className="absolute right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#101C49] pointer-events-none" />
        </div>
      </div>

      {/* Category Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.categoryLabel || "Category"}
        </label>
        <div className="relative flex items-center justify-between">
          <select
            value={cat !== undefined ? String(cat) : ""}
            onChange={(e) => onCatChange(e.target.value ? Number(e.target.value) : undefined)}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] bg-transparent appearance-none focus:outline-hidden cursor-pointer pr-4 truncate"
          >
            <option value="">{t.allCategories || "All Categories"}</option>
            <option value="1">{t.categories?.adventure || "Adventure"}</option>
            <option value="2">{t.categories?.cultural || "Cultural"}</option>
            <option value="3">{t.categories?.relaxation || "Relaxation"}</option>
            <option value="4">{t.categories?.family || "Family"}</option>
            <option value="5">{t.categories?.romantic || "Romantic"}</option>
          </select>
          <FiChevronDown className="absolute right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#101C49] pointer-events-none" />
        </div>
      </div>

      {/* Search Keyword Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.searchLabel || "Search"}
        </label>
        <div className="relative flex items-center">
          <input
            type="text"
            value={keyword}
            onChange={(e) => onKeywordChange(e.target.value)}
            placeholder={t.searchPlaceholder || "Search trips..."}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] placeholder:text-[#5B6580]/50 bg-transparent focus:outline-hidden"
          />
        </div>
      </div>
    </>
  );
}

interface HeroAccommodationFieldsProps {
  query: string;
  onQueryChange: (val: string) => void;
  rate?: number;
  onRateChange: (val?: number) => void;
  checkIn: string;
  onCheckInChange: (val: string) => void;
  guests: string;
  onGuestsChange: (val: string) => void;
  t: any;
}

export function HeroAccommodationFields({
  query,
  onQueryChange,
  rate,
  onRateChange,
  checkIn,
  onCheckInChange,
  guests,
  onGuestsChange,
  t,
}: HeroAccommodationFieldsProps) {
  return (
    <>
      {/* Destination / Hotel Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.destinationLabel || "Destination"}
        </label>
        <div className="relative flex items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={t.destinationPlaceholder || "City or Hotel"}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] placeholder:text-[#5B6580]/50 bg-transparent focus:outline-hidden"
          />
        </div>
      </div>

      {/* Hotel Rating Stars Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.rateLabel || "Rating"}
        </label>
        <div className="relative flex items-center justify-between">
          <select
            value={rate !== undefined ? String(rate) : ""}
            onChange={(e) => onRateChange(e.target.value ? Number(e.target.value) : undefined)}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] bg-transparent appearance-none focus:outline-hidden cursor-pointer pr-4 truncate"
          >
            <option value="">{t.allRates || "All Ratings"}</option>
            <option value="5">{t.fiveStars || "5 Stars"}</option>
            <option value="4">{t.fourStars || "4 Stars"}</option>
            <option value="3">{t.threeStars || "3 Stars"}</option>
          </select>
          <FiChevronDown className="absolute right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#101C49] pointer-events-none" />
        </div>
      </div>

      {/* Check-In Date Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.checkInLabel || "Date"}
        </label>
        <div className="relative flex items-center">
          <input
            type="date"
            value={checkIn}
            onChange={(e) => onCheckInChange(e.target.value)}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] bg-transparent focus:outline-hidden cursor-pointer"
          />
        </div>
      </div>

      {/* Guests Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.guestsLabel || "Guests"}
        </label>
        <div className="relative flex items-center justify-between">
          <select
            value={guests}
            onChange={(e) => onGuestsChange(e.target.value)}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] bg-transparent appearance-none focus:outline-hidden cursor-pointer pr-4 truncate"
          >
            <option value="1">{t.oneGuest || "1 Adult"}</option>
            <option value="2">{t.twoGuests || "2 Adults"}</option>
            <option value="4">{t.familyGuests || "Family (4+)"}</option>
          </select>
          <FiChevronDown className="absolute right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#101C49] pointer-events-none" />
        </div>
      </div>
    </>
  );
}
