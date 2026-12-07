"use client";

import React from "react";
import { FiLoader } from "react-icons/fi";
import {
  CreateFlightPassengerPayload,
  FlightBookingTypeEnum,
  FlightTripTypeEnum,
} from "@/models/flightBooking";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface FlightInquirySidebarProps {
  bookingType: FlightBookingTypeEnum;
  tripType: FlightTripTypeEnum;
  departureAirport: string;
  arrivalAirport: string;
  departureDate: string;
  departureTime: string;
  returnDepartureAirport: string;
  returnArrivalAirport: string;
  returnDate: string;
  returnTime: string;
  passengers: CreateFlightPassengerPayload[];
  isSubmitting: boolean;
}

function extractAirportCode(val: string, fallback: string): string {
  const match = val.match(/\(([A-Za-z]{3})\)/);
  if (match) return match[1].toUpperCase();
  const clean = val.trim();
  if (clean.length >= 3) return clean.slice(0, 3).toUpperCase();
  return fallback;
}

export default function FlightInquirySidebar({
  tripType,
  departureAirport,
  arrivalAirport,
  departureDate,
  departureTime,
  returnDepartureAirport,
  returnArrivalAirport,
  returnDate,
  returnTime,
  passengers,
  isSubmitting,
}: FlightInquirySidebarProps) {
  const { locale, dictionary } = useLocale();
  const t = dictionary.flightsPage;
  const fDict = t as unknown as Record<string, string>;

  const isRoundTrip = tripType === FlightTripTypeEnum.RoundTrip;
  const origCode = extractAirportCode(departureAirport, "ORIG");
  const destCode = extractAirportCode(arrivalAirport, "DEST");
  const retOrigCode = extractAirportCode(returnDepartureAirport, destCode);
  const retDestCode = extractAirportCode(returnArrivalAirport, origCode);

  const formatShortDate = (dateStr: string) => {
    if (!dateStr) return "--";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString(locale, {
      month: "short",
      day: "numeric",
    });
  };

  let totalWeightKg = 0;
  let totalPieces = 0;
  passengers.forEach((p) => {
    p.baggages.forEach((b) => {
      const qty = Number(b.quantity) || 0;
      const weight = Number(b.weightPerItem) || 0;
      totalPieces += qty;
      totalWeightKg += qty * weight;
    });
  });

  return (
    <aside className="bg-white rounded-[24px] p-6 shadow-[0px_4px_24px_rgba(16,28,73,0.06)] border border-slate-100 lg:sticky lg:top-24 space-y-5">
      <div>
        <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#1A3399]">
          {fDict.yourEnquiry || "YOUR ENQUIRY"}
        </span>
        <h3 className="font-heading text-2xl font-bold text-[#101C49] mt-0.5">
          {t.sidebarTitle}
        </h3>
      </div>

      {/* Route Preview */}
      <div className="flex items-center justify-between gap-2 py-2">
        <div className="min-w-0">
          <p className="font-heading text-2xl sm:text-3xl font-bold text-[#101C49] leading-none">
            {origCode}
          </p>
          <p className="text-[11px] text-[#5B6580] mt-1 truncate max-w-[95px]">
            {departureAirport || "--"}
          </p>
        </div>

        <div className="flex flex-col items-center gap-1 shrink-0">
          <img
            src="/Flights/svg.svg"
            alt=""
            width={22}
            height={22}
            className="w-[22px] h-[22px]"
          />
          <span className="px-2.5 py-0.5 rounded-full text-[#FDE61A] text-[10px] font-bold uppercase tracking-wider">
            {isRoundTrip ? t.roundTrip : t.oneWay}
          </span>
        </div>

        <div className="min-w-0 text-right">
          <p className="font-heading text-2xl sm:text-3xl font-bold text-[#101C49] leading-none">
            {destCode}
          </p>
          <p className="text-[11px] text-[#5B6580] mt-1 truncate max-w-[95px]">
            {arrivalAirport || "--"}
          </p>
        </div>
      </div>

      {/* Outbound & Return Date Cards */}
      <div className="space-y-2.5">
        <div className="p-3 rounded-xl bg-[#EAF0FC] border border-slate-200/70 flex items-center justify-between gap-2">
          <div>
            <span className="block text-[9px] font-bold uppercase tracking-wider text-[#5B6580]">
              {t.outboundSummary}
            </span>
            <span className="text-xs font-extrabold text-[#101C49]">
              {formatShortDate(departureDate)}
              {departureTime ? ` · ${departureTime}` : ""}
            </span>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200/80 text-[10px] font-extrabold text-[#1A3399]">
            {origCode} &rarr; {destCode}
          </span>
        </div>

        {isRoundTrip && (
          <div className="p-3 rounded-xl bg-[#EAF0FC] border border-slate-200/70 flex items-center justify-between gap-2">
            <div>
              <span className="block text-[9px] font-extrabold uppercase tracking-wider text-[#5B6580]">
                {t.returnSummary}
              </span>
              <span className="text-xs font-extrabold text-[#101C49]">
                {formatShortDate(returnDate)}
                {returnTime ? ` · ${returnTime}` : ""}
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200/80 text-[10px] font-extrabold text-[#1A3399]">
              {retOrigCode} &rarr; {retDestCode}
            </span>
          </div>
        )}
      </div>

      {/* Passenger & Baggage Summary Lines */}
      <div className="pt-2 border-t border-slate-100 space-y-1 text-xs text-[#5B6580]">
        <div className="flex items-center justify-between">
          <span>
            {t.manifestSummary}: {passengers.length}{" "}
            {passengers.length === 1
              ? t.passengerCountSingular
              : t.passengerCountPlural}
          </span>
        </div>
        <div>
          {t.totalBaggage}: {totalWeightKg} kg ({totalPieces}{" "}
          {t.piecesAcrossManifest})
        </div>
      </div>

      {/* Submit Action */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 rounded-full bg-[#1A3399] hover:bg-[#101C49] text-white font-semibold text-xs sm:text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <FiLoader className="w-4 h-4 animate-spin text-[#FDE61A]" />
            <span>{t.submitting}</span>
          </>
        ) : (
          <>
            <span>{t.submitRequest}</span>
            <img
              src="/Flights/Vector.svg"
              alt=""
              width={11}
              height={11}
              className="w-3 h-3 brightness-0 invert"
            />
          </>
        )}
      </button>

      <p className="text-[11px] text-center text-[#5B6580] leading-relaxed">
        {t.sidebarNotice}
      </p>
    </aside>
  );
}
