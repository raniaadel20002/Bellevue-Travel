"use client";

import Link from "next/link";
import {
  FiArrowRight,
  FiCalendar,
  FiCompass,
  FiHome,
  FiSend,
} from "react-icons/fi";
import { ReportData, ReportPeriod } from "@/models/report";

interface DashboardReportSummaryProps {
  report?: ReportData;
  activePeriod: ReportPeriod;
  isLoading: boolean;
}

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

export default function DashboardReportSummary({
  report,
  activePeriod,
  isLoading,
}: DashboardReportSummaryProps) {
  const periodLabel =
    activePeriod === "daily"
      ? "Daily Summary"
      : activePeriod === "monthly"
        ? "Monthly Summary"
        : activePeriod === "yearly"
          ? "Yearly Summary"
          : "Custom Summary";

  const totalBookings = report?.totalBookings ?? 0;
  const totalRevenue = report?.totalRevenue ?? 0;
  const avgBooking = typeof report?.averageBookingValue === "number"
    ? numberFormat.format(report.averageBookingValue)
    : "Not reported";
  const topTripName = report?.topTrips?.[0]?.tripTitle || "N/A";

  const formatDate = (iso?: string) => {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const rangeText =
    activePeriod === "custom" && report?.startDate && report?.endDate
      ? `${formatDate(report.startDate)} - ${formatDate(report.endDate)}`
      : activePeriod === "daily"
        ? "Today"
        : activePeriod === "monthly"
          ? "This Month"
          : "This Year";

  const rows = [
    { label: "Selected Period", value: rangeText },
    { label: "Total Bookings", value: numberFormat.format(totalBookings) },
    { label: "Gross Revenue", value: numberFormat.format(totalRevenue) },
    { label: "Average Order Value", value: avgBooking },
    { label: "Best Performing Tour", value: topTripName },
  ];

  const quickLinks = [
    { label: "Tour Bookings", href: "/admin/bookings", icon: FiCalendar },
    { label: "Hotel Bookings", href: "/admin/hotel-bookings", icon: FiHome },
    { label: "Flight Bookings", href: "/admin/flight-bookings", icon: FiSend },
    { label: "Manage Trips", href: "/admin/trips", icon: FiCompass },
  ];

  return (
    <div className="bg-white rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 shadow-[0px_4px_24px_0px_rgba(16,28,73,0.05)] border border-[#DCE5F9] flex flex-col justify-between h-full">
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#DCE5F9]/60">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#5B6580]">
              Executive Overview
            </p>
            <h2 className="font-heading text-2xl font-bold text-[#101C49] mt-0.5">
              {periodLabel}
            </h2>
          </div>
          <span className="w-10 h-10 rounded-xl bg-[#EAF0FC] text-[#1A3399] flex items-center justify-center shrink-0">
            <FiCalendar className="w-5 h-5 text-[#1A3399]" />
          </span>
        </div>

        <div className="space-y-2.5">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between bg-[#F7F8FC] px-4 py-2.5 rounded-xl text-xs sm:text-sm border border-[#DCE5F9]"
            >
              <span className="font-semibold text-[#5B6580]">{row.label}</span>
              <span className="font-bold text-[#101C49] truncate max-w-[190px] text-right">
                {isLoading ? "..." : row.value}
              </span>
            </div>
          ))}
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#5B6580] mb-2.5">
            Quick Navigation
          </p>
          <div className="grid grid-cols-2 gap-2">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between p-2.5 rounded-xl border border-[#DCE5F9] bg-[#F7F8FC] hover:bg-[#EAF0FC] text-xs font-bold text-[#101C49] transition"
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <Icon className="w-3.5 h-3.5 text-[#1A3399] shrink-0" />
                    <span className="truncate">{link.label}</span>
                  </span>
                  <FiArrowRight className="w-3 h-3 text-[#5B6580] shrink-0 ml-1" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
