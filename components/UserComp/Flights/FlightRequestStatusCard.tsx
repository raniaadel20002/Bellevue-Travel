"use client";

import React from "react";
import { useLocale } from "@/shared/providers/LocaleProvider";

export default function FlightRequestStatusCard() {
  const { dictionary } = useLocale();
  const t = dictionary.flightsPage as unknown as Record<string, string>;

  const steps = [
    {
      num: 1,
      title: t.statusStep1Title || "Inquiry sent",
      sub: t.statusStep1Sub || "Submit your details",
      state: "done" as const,
    },
    {
      num: 2,
      title: t.statusStep2Title || "Quote ready",
      sub: t.statusStep2Sub || "Within a few hours",
      state: "current" as const,
    },
    {
      num: 3,
      title: t.statusStep3Title || "Confirm request",
      sub: t.statusStep3Sub || "Approve itinerary",
      state: "upcoming" as const,
    },
    {
      num: 4,
      title: t.statusStep4Title || "E-ticket issued",
      sub: t.statusStep4Sub || "Within 24h",
      state: "upcoming" as const,
    },
  ];

  return (
    <section className="bg-white rounded-[24px] p-6 sm:p-7 shadow-[0px_4px_20px_rgba(16,28,73,0.04)] border border-slate-200/70">
      <div className="flex items-start gap-3 mb-6">
        <span className="w-6 h-6 rounded-full bg-[#1A3399] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
          i
        </span>
        <div>
          <h2 className="font-heading text-lg sm:text-xl font-bold text-[#101C49]">
            {t.requestStatusTitle || "Request Status"}
          </h2>
          <p className="font-sans text-xs text-[#5B6580] mt-0.5">
            {t.requestStatusSubtitle ||
              "Track your inquiry from submission to e-ticket."}
          </p>
        </div>
      </div>

      <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Horizontal connecting track on sm+ */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-3.5 left-[12.5%] right-[12.5%] h-[2px] bg-slate-200"
        >
          <div className="h-full w-1/3 bg-[#1A3399]" />
        </div>

        {steps.map((s) => (
          <div key={s.num} className="relative z-10 text-center space-y-1.5">
            <div
              className={`w-7 h-7 mx-auto rounded-full flex items-center justify-center text-xs font-bold ${
                s.state === "done"
                  ? "bg-[#1A3399] text-white shadow-xs"
                  : s.state === "current"
                    ? "bg-[#FDE61A] text-[#101C49] shadow-xs"
                    : "bg-white border border-slate-200 text-[#5B6580]"
              }`}
            >
              {s.state === "done" ? (
                <img
                  src="/Flights/%E2%9C%93.svg"
                  alt=""
                  width={10}
                  height={11}
                  className="w-2.5 h-3 brightness-0 invert"
                />
              ) : (
                s.num
              )}
            </div>
            <p className="text-xs font-bold text-[#101C49]">{s.title}</p>
            <p className="text-[11px] text-[#5B6580]">{s.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
