"use client";

import React from "react";
import {
  FlightBookingTypeEnum,
  FlightTripTypeEnum,
} from "@/models/flightBooking";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface FlightTripConfigStepProps {
  bookingType: FlightBookingTypeEnum;
  onBookingTypeChange: (type: FlightBookingTypeEnum) => void;
  tripType: FlightTripTypeEnum;
  onTripTypeChange: (type: FlightTripTypeEnum) => void;
}

export default function FlightTripConfigStep({
  bookingType,
  onBookingTypeChange,
  tripType,
  onTripTypeChange,
}: FlightTripConfigStepProps) {
  const { dictionary } = useLocale();
  const t = dictionary.flightsPage;

  const serviceOptions = [
    {
      value: FlightBookingTypeEnum.EgyptToCountry,
      title: t.outboundTitle,
      desc: t.outboundDesc,
      kind: "plane" as const,
    },
    {
      value: FlightBookingTypeEnum.CountryToEgypt,
      title: t.inboundTitle,
      desc: t.inboundDesc,
      kind: "crown" as const,
    },
    {
      value: FlightBookingTypeEnum.Local,
      title: t.domesticTitle,
      desc: t.domesticDesc,
      kind: "pin" as const,
    },
  ];

  return (
    <section className="bg-white rounded-[24px] p-6 sm:p-8 border border-[#101C49]/[0.08] shadow-[0px_10px_28px_0px_#013E5114]">
      {/* Step Header */}
      <div className="flex items-start gap-3.5 mb-6">
        <div>
          <h2 className="font-heading text-2xl sm:text-[26px] font-bold text-[#101C49] leading-tight">
            {t.step1Title}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#5B6580] mt-0.5">
            {t.step1Subtitle}
          </p>
        </div>
      </div>

      {/* Flight Service Type */}
      <div className="mb-6">
        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5B6580] mb-3">
          {t.serviceTypeLabel}
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {serviceOptions.map((opt) => {
            const isSelected = bookingType === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onBookingTypeChange(opt.value)}
                className={`text-left p-4 rounded-[16px] border transition-all cursor-pointer flex flex-col gap-2.5 ${isSelected
                    ? "bg-[#101C49] border-[#101C49] text-white shadow-md"
                    : "bg-[#F7F8FC] border-slate-200/80 text-[#101C49] hover:border-[#1A3399]/40"
                  }`}
              >
                <span
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${isSelected
                      ? "bg-[#FDE61A]"
                      : "bg-white border border-black/10"
                    }`}
                >
                  {opt.kind === "plane" ? (
                    <img
                      src="/Flights/plane.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="w-5 h-5"
                    />
                  ) : opt.kind === "crown" ? (
                    <svg
                      width="20"
                      height="20"
                      viewBox="10 10 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                    >
                      <path
                        d="M11.666 26.6667H28.3327M13.3327 23.3333L11.666 15L15.8327 18.3333L19.9993 12.5L24.166 18.3333L28.3327 15L26.666 23.3333H13.3327Z"
                        stroke="#101C49"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="20"
                      height="20"
                      viewBox="10 10 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                    >
                      <path
                        d="M26.6673 18.3333C26.6673 23.3333 20.0007 28.3333 20.0007 28.3333C20.0007 28.3333 13.334 23.3333 13.334 18.3333C13.334 16.5652 14.0364 14.8695 15.2866 13.6193C16.5368 12.3691 18.2325 11.6667 20.0007 11.6667C21.7688 11.6667 23.4645 12.3691 24.7147 13.6193C25.9649 14.8695 26.6673 16.5652 26.6673 18.3333Z"
                        stroke="#101C49"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M22.5 18.3333C22.5 19.714 21.3807 20.8333 20 20.8333C18.6193 20.8333 17.5 19.714 17.5 18.3333C17.5 16.9526 18.6193 15.8333 20 15.8333C21.3807 15.8333 22.5 16.9526 22.5 18.3333Z"
                        stroke="#101C49"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <div>
                  <p className="font-sans text-sm font-bold leading-snug">
                    {opt.title}
                  </p>
                  <p
                    className={`text-xs mt-0.5 ${isSelected ? "text-white/75" : "text-[#5B6580]"
                      }`}
                  >
                    {opt.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Journey Type Pill Switch */}
      <div>
        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5B6580] mb-2.5">
          {t.journeyTypeLabel}
        </span>

        <div className="inline-flex items-center p-1 rounded-full bg-[#F7F8FC] border border-[#101C49]/20">
          <button
            type="button"
            onClick={() => onTripTypeChange(FlightTripTypeEnum.RoundTrip)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${tripType === FlightTripTypeEnum.RoundTrip
                ? "bg-[#FDE61A] text-[#101C49] shadow-xs"
                : "text-[#5B6580] hover:text-[#101C49]"
              }`}
          >
            <img src="/Flights/swap.svg" alt="" width={16} height={16} className="w-4 h-4" />
            <span>{t.roundTrip}</span>
          </button>
          <button
            type="button"
            onClick={() => onTripTypeChange(FlightTripTypeEnum.OneWay)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${tripType === FlightTripTypeEnum.OneWay
                ? "bg-[#FDE61A] text-[#101C49] shadow-xs"
                : "text-[#5B6580] hover:text-[#101C49]"
              }`}
          >
            <img src="/Flights/svg (1).svg" alt="" width={16} height={16} className="w-4 h-4" />
            <span>{t.oneWay}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
