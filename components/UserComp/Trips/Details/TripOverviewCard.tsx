"use client";

import { FiMapPin, FiClock, FiCalendar, FiCompass, FiAward } from "react-icons/fi";
import { TripApiItem } from "@/models/trip";
import { Dictionary } from "@/features/i18n/i18nConfig";

interface TripOverviewCardProps {
  trip: TripApiItem;
  dict: Dictionary["tripDetails"];
}

export default function TripOverviewCard({
  trip,
  dict,
}: TripOverviewCardProps) {
  const destination =
    trip.destination || trip.destinationInfo?.name || "Hurghada, Red Sea";
  const tripType = trip.tripTypeName || "Tour";

  const durationUnit =
    trip.durationTypeName?.toLowerCase() === "days" ? dict.days : dict.hours;
  const durationText = `${trip.durationValue || 8} ${durationUnit}`;

  const availabilityText =
    trip.availableDays && trip.availableDays.length === 7
      ? `${dict.daily} (Sun - Sat)`
      : trip.availableDays && trip.availableDays.length > 0
        ? trip.availableDays.slice(0, 3).join(", ")
        : `${dict.daily} (Sun - Sat)`;

  const departureText = trip.timeFrom || "07:00 AM";

  const isPrivate = trip.categoryName?.toLowerCase().includes("private");
  const experienceText = isPrivate ? dict.privateTrip : dict.guidedTour;

  return (
    <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-[#E3E8F5] space-y-6 font-sans">
      {/* Title & Category Pill */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="font-heading text-2xl sm:text-3xl lg:text-[38px] font-bold text-[#101C49] leading-tight tracking-tight">
            {trip.name}
          </h1>

          <span className="px-4 py-1.5 rounded-full bg-[#1A3399] text-white text-xs font-semibold shrink-0">
            {tripType}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs sm:text-sm text-[#5B6580]">
          <FiMapPin className="w-3.5 h-3.5 text-[#1A3399] shrink-0" />
          <span className="font-semibold">{destination}</span>
        </div>
      </div>

      {/* 4-Column Stat Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 rounded-2xl bg-[#F7F8FC] border border-slate-200/80 divide-y md:divide-y-0 divide-x md:divide-x-0  divide-slate-200/80 text-center overflow-hidden">
        {/* Duration */}
        <div className="p-3.5 sm:p-4  space-y-1 md:border-r md:border-r-[#888888] ">
          <FiClock className="w-4 h-4 text-[#101C49] mx-auto" />
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#101C49]">
            {dict.duration}
          </span>
          <p className="text-xs sm:text-sm font-bold text-[#101C49]">
            {durationText}
          </p>
        </div>

        {/* Availability */}
        <div className="p-3.5 sm:p-4 space-y-1 md:border-r md:border-r-[#888888]">
          <FiCalendar className="w-4 h-4 text-[#101C49] mx-auto" />
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#101C49]">
            {dict.availability}
          </span>
          <p className="text-xs sm:text-sm font-bold text-[#101C49]">
            {availabilityText}
          </p>
        </div>

        {/* Departure */}
        <div className="p-3.5 sm:p-4 space-y-1 md:border-r md:border-r-[#888888]">
          <FiCompass className="w-4 h-4 text-[#101C49] mx-auto" />
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#101C49]">
            {dict.departure}
          </span>
          <p className="text-xs sm:text-sm font-bold text-[#101C49]">
            {departureText}
          </p>
        </div>

        {/* Experience */}
        <div className="p-3.5 sm:p-4 space-y-1">
          <FiAward className="w-4 h-4 text-[#101C49] mx-auto" />
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#101C49]">
            {dict.experience}
          </span>
          <p className="text-xs sm:text-sm font-bold text-[#101C49]">
            {experienceText}
          </p>
        </div>
      </div>

      {/* About This Trip Narrative */}
      <div className="space-y-2.5 pt-1">
        <h2 className="font-heading text-lg sm:text-xl font-bold text-[#101C49]">
          {dict.aboutThisTrip}
        </h2>
        <div className="text-xs sm:text-sm text-[#5B6580] leading-relaxed whitespace-pre-line space-y-3">
          <p>{trip.description}</p>
        </div>
      </div>
    </div>
  );
}
