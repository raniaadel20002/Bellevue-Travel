"use client";

import React from "react";
import { FiChevronDown } from "react-icons/fi";
import { TransferLocationItem } from "@/models/transferLocation";

interface HeroFlightsFieldsProps {
  from: string;
  onFromChange: (val: string) => void;
  to: string;
  onToChange: (val: string) => void;
  depDate: string;
  onDepDateChange: (val: string) => void;
  pax: string;
  onPaxChange: (val: string) => void;
  t: any;
}

export function HeroFlightsFields({
  from,
  onFromChange,
  to,
  onToChange,
  depDate,
  onDepDateChange,
  pax,
  onPaxChange,
  t,
}: HeroFlightsFieldsProps) {
  return (
    <>
      {/* From City / Airport Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.fromLabel || "From"}
        </label>
        <div className="relative flex items-center">
          <input
            type="text"
            value={from}
            onChange={(e) => onFromChange(e.target.value)}
            placeholder={t.fromPlaceholder || "City or Airport"}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] placeholder:text-[#5B6580]/50 bg-transparent focus:outline-hidden"
          />
        </div>
      </div>

      {/* To City / Airport Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.toLabel || "To"}
        </label>
        <div className="relative flex items-center">
          <input
            type="text"
            value={to}
            onChange={(e) => onToChange(e.target.value)}
            placeholder={t.toPlaceholder || "Destination Airport"}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] placeholder:text-[#5B6580]/50 bg-transparent focus:outline-hidden"
          />
        </div>
      </div>

      {/* Departure Date Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.departureDateLabel || "Date"}
        </label>
        <div className="relative flex items-center">
          <input
            type="date"
            value={depDate}
            onChange={(e) => onDepDateChange(e.target.value)}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] bg-transparent focus:outline-hidden cursor-pointer"
          />
        </div>
      </div>

      {/* Passengers Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.passengersLabel || "Guests"}
        </label>
        <div className="relative flex items-center justify-between">
          <select
            value={pax}
            onChange={(e) => onPaxChange(e.target.value)}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] bg-transparent appearance-none focus:outline-hidden cursor-pointer pr-4 truncate"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <option key={num} value={String(num)}>
                {num} {num === 1 ? (t.onePassenger || "1 Adult") : (t.threePassengers || "Adults")}
              </option>
            ))}
          </select>
          <FiChevronDown className="absolute right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#101C49] pointer-events-none" />
        </div>
      </div>
    </>
  );
}

interface HeroTransferFieldsProps {
  fromId: string;
  onFromChange: (val: string) => void;
  toId: string;
  onToChange: (val: string) => void;
  date: string;
  onDateChange: (val: string) => void;
  adults: string;
  onAdultsChange: (val: string) => void;
  fromLocations: TransferLocationItem[];
  toLocations: TransferLocationItem[];
  t: any;
}

export function HeroTransferFields({
  fromId,
  onFromChange,
  toId,
  onToChange,
  date,
  onDateChange,
  adults,
  onAdultsChange,
  fromLocations,
  toLocations,
  t,
}: HeroTransferFieldsProps) {
  return (
    <>
      {/* Transfer From Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.fromLabel || "From"}
        </label>
        <div className="relative flex items-center justify-between">
          <select
            value={fromId}
            onChange={(e) => onFromChange(e.target.value)}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] bg-transparent appearance-none focus:outline-hidden cursor-pointer pr-4 truncate"
          >
            <option value="">{t.selectFrom || "Select pickup"}</option>
            {fromLocations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
          <FiChevronDown className="absolute right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#101C49] pointer-events-none" />
        </div>
      </div>

      {/* Transfer To Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.toLabel || "To"}
        </label>
        <div className="relative flex items-center justify-between">
          <select
            value={toId}
            onChange={(e) => onToChange(e.target.value)}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] bg-transparent appearance-none focus:outline-hidden cursor-pointer pr-4 truncate"
          >
            <option value="">{t.selectTo || "Select dropoff"}</option>
            {toLocations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
          <FiChevronDown className="absolute right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#101C49] pointer-events-none" />
        </div>
      </div>

      {/* Transfer Date Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.dateLabel || "Date"}
        </label>
        <div className="relative flex items-center">
          <input
            type="date"
            value={date}
            onChange={(e) => onDateChange(e.target.value)}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] bg-transparent focus:outline-hidden cursor-pointer"
          />
        </div>
      </div>

      {/* Transfer Passengers Field */}
      <div className="relative rounded-[16px] border-[0.6px] border-[#888888] bg-white px-3 py-2 sm:px-4 sm:py-2.5 min-h-[56px] sm:min-h-[64px] flex flex-col justify-center transition-colors">
        <label className="block text-[11px] sm:text-xs font-sans font-normal text-[#5B6580] leading-tight mb-0.5">
          {t.passengersLabel || "Guests"}
        </label>
        <div className="relative flex items-center justify-between">
          <select
            value={adults}
            onChange={(e) => onAdultsChange(e.target.value)}
            className="w-full text-xs sm:text-[14px] font-sans font-bold text-[#101C49] bg-transparent appearance-none focus:outline-hidden cursor-pointer pr-4 truncate"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 16, 20].map((num) => (
              <option key={num} value={String(num)}>
                {num} {num === 1 ? (t.passengerSingular || "1 Adult") : (t.passengersPlural || "Adults")}
              </option>
            ))}
          </select>
          <FiChevronDown className="absolute right-0 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#101C49] pointer-events-none" />
        </div>
      </div>
    </>
  );
}
