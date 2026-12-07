"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  FiMapPin,
  FiCalendar,
  FiUser,
  FiChevronDown,
  FiArrowRight,
} from "react-icons/fi";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";

const FROM_AIRPORTS = [
  "Zurich (ZRH)",
  "Geneva (GVA)",
  "Basel (BSL)",
  "Frankfurt (FRA)",
  "Munich (MUC)",
  "Berlin (BER)",
  "Vienna (VIE)",
  "London (LHR)",
  "Paris (CDG)",
  "Milan (MXP)",
  "Rome (FCO)",
  "Bucharest (OTP)",
];

const TO_AIRPORTS = [
  "Hurghada (HRG)",
  "Cairo (CAI)",
  "Sharm El Sheikh (SSH)",
  "Marsa Alam (RMF)",
  "Luxor (LXR)",
];

export default function FlightSearchForm() {
  const router = useRouter();
  const { locale, dictionary } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const t = dictionary.homePage?.flightInquiry || {
    fromLabel: "From",
    fromPlaceholder: "Select Departure Airport",
    toLabel: "To",
    toPlaceholder: "Select Egyptian Airport",
    departureLabel: "Departure",
    returnLabel: "Return",
    passengersLabel: "Passengers",
    selectDatePlaceholder: "Select date",
    passengerSingular: "Passenger",
    passengersPlural: "Passengers",
    submit: "Request Flight Offer",
  };

  const todayIso = new Date().toISOString().split("T")[0];
  const [fromAirport, setFromAirport] = useState("");
  const [toAirport, setToAirport] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("1");

  const [departureFocused, setDepartureFocused] = useState(false);
  const [returnFocused, setReturnFocused] = useState(false);

  const departureRef = useRef<HTMLInputElement>(null);
  const returnRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (fromAirport) params.set("from", fromAirport);
    if (toAirport) params.set("to", toAirport);
    if (departureDate) params.set("dep", departureDate);
    if (returnDate) params.set("ret", returnDate);
    if (passengers) params.set("pax", passengers);

    router.push(`/${locale}/flights?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[minmax(148px,1.2fr)_minmax(158px,1.25fr)_minmax(130px,1fr)_minmax(130px,1fr)_minmax(122px,0.85fr)_auto] gap-2.5 sm:gap-3 xl:gap-2.5 items-end"
    >
      {/* From Airport */}
      <div className="min-w-0">
        <label className="block font-sans text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#101C49] mb-1.5">
          {t.fromLabel}
        </label>
        <div className="relative">
          <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-[#101C49]/70 text-sm sm:text-base pointer-events-none" />
          <select
            value={fromAirport}
            onChange={(e) => setFromAirport(e.target.value)}
            className="w-full h-[50px] sm:h-[52px] appearance-none bg-white rounded-xl sm:rounded-2xl pl-9 pr-7 font-sans text-xs sm:text-[13px] font-semibold text-[#101C49] shadow-xs border border-white/80 focus:outline-hidden focus:ring-2 focus:ring-[#101C49]/20 focus:border-[#101C49] cursor-pointer truncate"
          >
            <option value="" disabled>
              {t.fromPlaceholder}
            </option>
            {FROM_AIRPORTS.map((airport) => (
              <option key={airport} value={airport} className="text-[#101C49]">
                {airport}
              </option>
            ))}
          </select>
          <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#101C49]/60 text-sm pointer-events-none" />
        </div>
      </div>

      {/* To Airport */}
      <div className="min-w-0">
        <label className="block font-sans text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#101C49] mb-1.5">
          {t.toLabel}
        </label>
        <div className="relative">
          <Image
            src="/home/FlightBookingInquiry/title-plane-icon.svg"
            alt=""
            width={16}
            height={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 object-contain pointer-events-none opacity-80"
          />
          <select
            value={toAirport}
            onChange={(e) => setToAirport(e.target.value)}
            className="w-full h-[50px] sm:h-[52px] appearance-none bg-white rounded-xl sm:rounded-2xl pl-9 pr-7 font-sans text-xs sm:text-[13px] font-semibold text-[#101C49] shadow-xs border border-white/80 focus:outline-hidden focus:ring-2 focus:ring-[#101C49]/20 focus:border-[#101C49] cursor-pointer truncate"
          >
            <option value="" disabled>
              {t.toPlaceholder}
            </option>
            {TO_AIRPORTS.map((airport) => (
              <option key={airport} value={airport} className="text-[#101C49]">
                {airport}
              </option>
            ))}
          </select>
          <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#101C49]/60 text-sm pointer-events-none" />
        </div>
      </div>

      {/* Departure Date */}
      <div className="min-w-0">
        <label className="block font-sans text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#101C49] mb-1.5">
          {t.departureLabel}
        </label>
        <div className="relative">
          <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-[#101C49]/70 text-sm sm:text-base pointer-events-none z-10" />
          <input
            ref={departureRef}
            type={departureFocused || departureDate ? "date" : "text"}
            value={departureDate}
            min={todayIso}
            placeholder={t.selectDatePlaceholder}
            onFocus={() => {
              setDepartureFocused(true);
              try {
                departureRef.current?.showPicker?.();
              } catch { }
            }}
            onClick={() => {
              setDepartureFocused(true);
              try {
                departureRef.current?.showPicker?.();
              } catch { }
            }}
            onBlur={() => {
              if (!departureDate) {
                setDepartureFocused(false);
              }
            }}
            onChange={(e) => setDepartureDate(e.target.value)}
            className="w-full h-[50px] sm:h-[52px] bg-white rounded-xl sm:rounded-2xl pl-9 pr-3 font-sans text-xs sm:text-[13px] font-semibold text-[#101C49] placeholder:text-[#5B6580]/70 shadow-xs border border-white/80 focus:outline-hidden focus:ring-2 focus:ring-[#101C49]/20 focus:border-[#101C49] cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
          />
        </div>
      </div>

      {/* Return Date */}
      <div className="min-w-0">
        <label className="block font-sans text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#101C49] mb-1.5">
          {t.returnLabel}
        </label>
        <div className="relative">
          <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-[#101C49]/70 text-sm sm:text-base pointer-events-none z-10" />
          <input
            ref={returnRef}
            type={returnFocused || returnDate ? "date" : "text"}
            value={returnDate}
            min={departureDate || todayIso}
            placeholder={t.selectDatePlaceholder}
            onFocus={() => {
              setReturnFocused(true);
              try {
                returnRef.current?.showPicker?.();
              } catch { }
            }}
            onClick={() => {
              setReturnFocused(true);
              try {
                returnRef.current?.showPicker?.();
              } catch { }
            }}
            onBlur={() => {
              if (!returnDate) {
                setReturnFocused(false);
              }
            }}
            onChange={(e) => setReturnDate(e.target.value)}
            className="w-full h-[50px] sm:h-[52px] bg-white rounded-xl sm:rounded-2xl pl-9 pr-3 font-sans text-xs sm:text-[13px] font-semibold text-[#101C49] placeholder:text-[#5B6580]/70 shadow-xs border border-white/80 focus:outline-hidden focus:ring-2 focus:ring-[#101C49]/20 focus:border-[#101C49] cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
          />
        </div>
      </div>

      {/* Passengers */}
      <div className="min-w-0">
        <label className="block font-sans text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#101C49] mb-1.5">
          {t.passengersLabel}
        </label>
        <div className="relative">
          <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#101C49]/70 text-sm sm:text-base pointer-events-none" />
          <select
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            className="w-full h-[50px] sm:h-[52px] appearance-none bg-white rounded-xl sm:rounded-2xl pl-9 pr-7 font-sans text-xs sm:text-[13px] font-semibold text-[#101C49] shadow-xs border border-white/80 focus:outline-hidden focus:ring-2 focus:ring-[#101C49]/20 focus:border-[#101C49] cursor-pointer truncate"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((count) => (
              <option key={count} value={String(count)} className="text-[#101C49]">
                {count} {count === 1 ? t.passengerSingular : t.passengersPlural}
              </option>
            ))}
          </select>
          <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#101C49]/60 text-sm pointer-events-none" />
        </div>
      </div>

      {/* Submit Button */}
      <div className="shrink-0">
        <motion.button
          type="submit"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          className="group inline-flex items-center justify-center gap-2 w-full xl:w-auto h-[50px] sm:h-[52px] px-6 sm:px-7 rounded-xl sm:rounded-2xl bg-[#FDE61A] text-[#101C49] font-sans font-bold text-xs sm:text-sm whitespace-nowrap shadow-md hover:bg-[#edd408] hover:shadow-lg transition-all cursor-pointer"
        >
          <span>{t.submit}</span>
          <FiArrowRight className="text-base shrink-0 transition-transform group-hover:translate-x-0.5" />
        </motion.button>
      </div>
    </form>
  );
}
