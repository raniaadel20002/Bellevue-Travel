"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import {
  HeroSearchTab,
  useHeroSearch,
} from "@/features/home/useHeroSearch";
import {
  HeroAccommodationFields,
  HeroActivitiesFields,
} from "./HeroActivitiesAndHotelPanels";
import {
  HeroFlightsFields,
  HeroTransferFields,
} from "./HeroFlightsAndTransferPanels";

const TAB_IDS: HeroSearchTab[] = [
  "activities",
  "accommodation",
  "flights",
  "transfer",
];

export default function HeroSearchBar() {
  const { dictionary } = useLocale();
  const shouldReduce = useReducedMotion();
  const {
    activeTab,
    setActiveTab,
    t,
    destinations,
    tripTypes,
    fromLocations,
    toLocations,
    activityDestId,
    setActivityDestId,
    activityTypeId,
    setActivityTypeId,
    activityCat,
    setActivityCat,
    activityKeyword,
    setActivityKeyword,
    hotelQuery,
    setHotelQuery,
    hotelRate,
    setHotelRate,
    hotelCheckIn,
    setHotelCheckIn,
    hotelGuests,
    setHotelGuests,
    flightFrom,
    setFlightFrom,
    flightTo,
    setFlightTo,
    flightDepDate,
    setFlightDepDate,
    flightPax,
    setFlightPax,
    transferFromId,
    setTransferFromId,
    transferToId,
    setTransferToId,
    transferDate,
    setTransferDate,
    transferAdults,
    setTransferAdults,
    handleSearch,
  } = useHeroSearch();

  return (
    <div className="w-full max-w-[1320px] mx-auto">
      {/* Main Search Filter Form Card */}
      <div className="bg-white rounded-[24px] p-5 sm:p-7 shadow-[0px_16px_40px_0px_#013E5126] border border-[#EAF0FC]">
        {/* Category Tabs: Horizontal on Desktop, 2x2 Grid on Mobile */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3 font-sans">
          {TAB_IDS.map((id) => {
            const isActive = activeTab === id;
            return (
              <motion.button
                key={id}
                type="button"
                whileTap={shouldReduce ? undefined : { scale: 0.97 }}
                onClick={() => setActiveTab(id)}
                className={`w-full sm:w-auto px-4 sm:px-7 py-2.5 sm:py-3 rounded-[30px] text-xs sm:text-base font-semibold font-sans transition-all whitespace-nowrap cursor-pointer text-center ${isActive
                  ? "bg-[#101C49] text-white shadow-xs"
                  : "bg-[#EAF0FC] sm:bg-transparent text-[#101C49] hover:text-[#1A3399] hover:bg-[#EAF0FC]"
                  }`}
              >
                {t.tabs[id]}
              </motion.button>
            );
          })}
        </div>

        {/* Input Fields Row: 2x2 Grid on Mobile/Tablet, 5 Columns on Desktop */}
        <form
          onSubmit={handleSearch}
          className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-4 items-center mt-4 sm:mt-6 font-sans"
        >
          {activeTab === "activities" && (
            <HeroActivitiesFields
              destId={activityDestId}
              onDestChange={setActivityDestId}
              typeId={activityTypeId}
              onTypeChange={setActivityTypeId}
              cat={activityCat}
              onCatChange={setActivityCat}
              keyword={activityKeyword}
              onKeywordChange={setActivityKeyword}
              destinations={destinations}
              tripTypes={tripTypes}
              t={t.activities}
            />
          )}

          {activeTab === "accommodation" && (
            <HeroAccommodationFields
              query={hotelQuery}
              onQueryChange={setHotelQuery}
              rate={hotelRate}
              onRateChange={setHotelRate}
              checkIn={hotelCheckIn}
              onCheckInChange={setHotelCheckIn}
              guests={hotelGuests}
              onGuestsChange={setHotelGuests}
              t={t.accommodation}
            />
          )}

          {activeTab === "flights" && (
            <HeroFlightsFields
              from={flightFrom}
              onFromChange={setFlightFrom}
              to={flightTo}
              onToChange={setFlightTo}
              depDate={flightDepDate}
              onDepDateChange={setFlightDepDate}
              pax={flightPax}
              onPaxChange={setFlightPax}
              t={t.flights}
            />
          )}

          {activeTab === "transfer" && (
            <HeroTransferFields
              fromId={transferFromId}
              onFromChange={setTransferFromId}
              toId={transferToId}
              onToChange={setTransferToId}
              date={transferDate}
              onDateChange={setTransferDate}
              adults={transferAdults}
              onAdultsChange={setTransferAdults}
              fromLocations={fromLocations}
              toLocations={toLocations}
              t={t.transfer}
            />
          )}

          {/* Submit Action Button matching Figma */}
          <motion.button
            type="submit"
            whileHover={shouldReduce ? undefined : { scale: 1.02 }}
            whileTap={shouldReduce ? undefined : { scale: 0.98 }}
            className="w-full h-[56px] sm:h-[64px] rounded-[16px] bg-[#FDE61A] text-[#101C49] font-bold text-sm sm:text-base font-sans transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs col-span-2 lg:col-span-1 border-[0.6px] border-[#888888]"
          >
            <FiSearch className="w-5 h-5 text-[#101C49] stroke-[2.5]" />
            <span>{dictionary.homePage.heroSearch.searchButton}</span>
          </motion.button>
        </form>
      </div>
    </div>
  );
}
