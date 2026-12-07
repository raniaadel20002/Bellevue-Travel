"use client";

import {
  FiClock,
  FiCheckCircle,
  FiFlag,
  FiXCircle,
  FiLayers,
  FiPieChart,
} from "react-icons/fi";
import { ReportData, RevenueBreakdownData } from "@/models/report";

interface DashboardBreakdownSectionProps {
  report?: ReportData;
  revenueBreakdown?: RevenueBreakdownData;
  isLoading: boolean;
  isRevenueLoading: boolean;
}

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

export default function DashboardBreakdownSection({
  report,
  revenueBreakdown,
  isLoading,
  isRevenueLoading,
}: DashboardBreakdownSectionProps) {
  const statuses = [
    {
      label: "Pending",
      value: report?.pendingBookings ?? 0,
      icon: FiClock,
      color: "text-amber-700",
      bg: "bg-amber-50",
      border: "border-amber-200/70",
    },
    {
      label: "Confirmed",
      value: report?.confirmedBookings ?? 0,
      icon: FiCheckCircle,
      color: "text-emerald-700",
      bg: "bg-emerald-50",
      border: "border-emerald-200/70",
    },
    {
      label: "Finished",
      value: report?.finishedBookings ?? 0,
      icon: FiFlag,
      color: "text-[#1A3399]",
      bg: "bg-[#EAF0FC]",
      border: "border-[#1A3399]/15",
    },
    {
      label: "Cancelled",
      value: report?.cancelledBookings ?? 0,
      icon: FiXCircle,
      color: "text-rose-700",
      bg: "bg-rose-50",
      border: "border-rose-200/70",
    },
  ];

  const typeBreakdown = report?.bookingTypeBreakdown ?? [];

  const revTotal = revenueBreakdown?.totalRevenue || 0;
  const revenueStreams = [
    { label: "Trip Bookings", amount: revenueBreakdown?.tripBookingRevenue ?? 0 },
    { label: "Hotel Bookings", amount: revenueBreakdown?.hotelBookingRevenue ?? 0 },
    { label: "Diving Courses", amount: revenueBreakdown?.divingCourseRevenue ?? 0 },
    { label: "Transfer Bookings", amount: revenueBreakdown?.transferBookingRevenue ?? 0 },
    { label: "Additional Services", amount: revenueBreakdown?.additionalServicesRevenue ?? 0 },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Booking Status Breakdown */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statuses.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className={`bg-white rounded-[20px] p-4 sm:p-5 border ${item.border} shadow-xs flex items-center justify-between gap-3`}
            >
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#888888]">
                  {item.label}
                </span>
                <span className="font-heading text-2xl font-bold text-[#101C49] mt-1 block">
                  {isLoading ? "..." : item.value}
                </span>
              </div>
              <div
                className={`w-10 h-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center shrink-0`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Booking Type Breakdown & Revenue Stream Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Booking Type Breakdown */}
        <div className="lg:col-span-6 bg-white rounded-[24px] p-6 shadow-[0px_4px_24px_0px_rgba(16,28,73,0.05)] border border-[#DCE5F9]">
          <div className="flex items-center justify-between pb-4 border-b border-[#DCE5F9]/60 mb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5B6580]">
                Service Categories
              </p>
              <h3 className="font-heading text-xl font-bold text-[#101C49]">
                Booking Type Breakdown
              </h3>
            </div>
            <FiLayers className="w-5 h-5 text-[#1A3399]" />
          </div>

          {isLoading ? (
            <p className="text-xs text-[#888888] py-8 text-center">
              Loading breakdown...
            </p>
          ) : typeBreakdown.length > 0 ? (
            <div className="space-y-3">
              {typeBreakdown.map((item) => (
                <div
                  key={item.bookingType}
                  className="p-3.5 rounded-xl bg-[#F7F8FC] border border-[#DCE5F9] space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-bold text-[#101C49]">
                      {item.bookingType}
                    </span>
                    <span className="font-bold text-emerald-700">
                      {numberFormat.format(item.totalRevenue)} (
                      {item.revenuePercentage.toFixed(0)}%)
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#5B6580]">
                    <span>
                      {item.totalBookings} bookings ({item.bookingPercentage.toFixed(0)}%)
                    </span>
                    <span>
                      Avg: {numberFormat.format(item.averageBookingValue)}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#EAF0FC] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#1A3399]"
                      style={{
                        width: `${Math.min(100, Math.max(0, item.revenuePercentage))}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#888888] py-8 text-center">
              No booking type breakdown available for this period.
            </p>
          )}
        </div>

        {/* Revenue Streams Breakdown */}
        <div className="lg:col-span-6 bg-white rounded-[24px] p-6 shadow-[0px_4px_24px_0px_rgba(16,28,73,0.05)] border border-[#DCE5F9]">
          <div className="flex items-center justify-between pb-4 border-b border-[#DCE5F9]/60 mb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5B6580]">
                Financial Channels
              </p>
              <h3 className="font-heading text-xl font-bold text-[#101C49]">
                Revenue Breakdown
              </h3>
            </div>
            <FiPieChart className="w-5 h-5 text-[#1A3399]" />
          </div>

          {isRevenueLoading || isLoading ? (
            <p className="text-xs text-[#888888] py-8 text-center">
              Loading revenue streams...
            </p>
          ) : (
            <div className="space-y-3">
              {revenueStreams.map((stream) => {
                const pct = revTotal > 0 ? (stream.amount / revTotal) * 100 : 0;
                return (
                  <div
                    key={stream.label}
                    className="p-3 rounded-xl bg-[#F7F8FC] border border-[#DCE5F9] space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-semibold text-[#101C49]">
                        {stream.label}
                      </span>
                      <span className="font-bold text-[#101C49]">
                        {numberFormat.format(stream.amount)} ({pct.toFixed(0)}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#EAF0FC] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1A3399]"
                        style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
