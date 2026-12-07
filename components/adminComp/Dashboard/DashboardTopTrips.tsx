"use client";

import { FiAward, FiBarChart2, FiLoader } from "react-icons/fi";
import { ReportPeriod, TripReportItem } from "@/models/report";

interface DashboardTopTripsProps {
  topTrips?: TripReportItem[];
  activePeriod: ReportPeriod;
  isLoading: boolean;
}

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

export default function DashboardTopTrips({
  topTrips = [],
  activePeriod,
  isLoading,
}: DashboardTopTripsProps) {
  const periodLabel =
    activePeriod === "daily"
      ? "Daily"
      : activePeriod === "monthly"
        ? "Monthly"
        : activePeriod === "yearly"
          ? "Yearly"
          : "Custom";

  return (
    <div className="bg-white rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 shadow-[0px_4px_24px_0px_rgba(16,28,73,0.05)] border border-[#DCE5F9] flex flex-col justify-between h-full">
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#DCE5F9]/60 mb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#5B6580]">
              Top Excursions
            </p>
            <h2 className="font-heading text-2xl font-bold text-[#101C49] mt-0.5">
              Booking Leaders
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EAF0FC] text-[#1A3399] text-xs font-semibold">
            <FiAward className="w-3.5 h-3.5 text-[#1A3399]" />
            <span>{periodLabel} Leaderboard</span>
          </span>
        </div>

        {/* Content Area */}
        {isLoading ? (
          <div className="flex h-56 items-center justify-center gap-3 text-sm font-semibold text-[#888888]">
            <FiLoader className="w-5 h-5 animate-spin text-[#101C49]" />
            <span>Loading top excursions...</span>
          </div>
        ) : topTrips.length > 0 ? (
          <div className="space-y-3.5">
            {topTrips.map((trip, idx) => {
              const title = trip.tripTitle?.trim() || "Excursion Tour";
              return (
                <div
                  key={`${title}-${idx}`}
                  className="p-4 rounded-xl bg-[#F7F8FC] border border-[#DCE5F9] space-y-2 hover:bg-[#EAF0FC]/60 transition"
                >
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-6 h-6 rounded-md bg-[#1A3399] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="font-bold text-[#101C49] truncate">
                        {title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {typeof trip.revenue === "number" && (
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/70">
                          {numberFormat.format(trip.revenue)}
                        </span>
                      )}
                      <span className="text-xs font-bold uppercase tracking-wider text-[#101C49] bg-white px-2.5 py-1 rounded-lg border border-[#101C49]/10">
                        {trip.bookingCount}{" "}
                        {trip.bookingCount === 1 ? "booking" : "bookings"}
                      </span>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 bg-[#FAF7F2]/30 p-6 text-center">
            <FiBarChart2 className="w-9 h-9 text-[#101C49]/40" strokeWidth={1.8} />
            <p className="font-heading text-lg font-bold text-[#101C49] mt-3">
              No Top Excursions Yet
            </p>
            <p className="font-sans text-xs text-[#888888] max-w-[320px] mt-1.5 leading-relaxed">
              Top excursions will appear automatically once bookings are registered in the selected period.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
