"use client";

import { useState } from "react";
import { FiAlertCircle, FiCalendar, FiRefreshCw } from "react-icons/fi";
import { toast } from "sonner";
import {
  clampIsoRangeToNow,
  getPeriodDateRangeIso,
  useDetailedAdminReportQuery,
  useRevenueBreakdownQuery,
} from "@/features/admin/useAdminQueries";
import { ReportPeriod } from "@/models/report";
import AdminShell from "@/components/adminComp/Common/AdminShell";
import DashboardMetricsGrid from "./DashboardMetricsGrid";
import DashboardTopTrips from "./DashboardTopTrips";
import DashboardReportSummary from "./DashboardReportSummary";
import DashboardBreakdownSection from "./DashboardBreakdownSection";

const reportPeriods: Array<{ label: string; value: ReportPeriod }> = [
  { label: "Daily", value: "daily" },
  { label: "Monthly", value: "monthly" },
  { label: "Yearly", value: "yearly" },
  { label: "Custom", value: "custom" },
];

function formatLocalYmd(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getDefaultDateRange() {
  const end = new Date();
  const start = new Date(end);
  start.setDate(end.getDate() - 30);
  return {
    startDate: formatLocalYmd(start),
    endDate: formatLocalYmd(end),
  };
}

export default function AdminDashboardPage() {
  const [activePeriod, setActivePeriod] = useState<ReportPeriod>("daily");
  const [draftRange, setDraftRange] = useState(getDefaultDateRange);
  const [appliedRange, setAppliedRange] = useState(getDefaultDateRange);

  const todayLocalDate = formatLocalYmd(new Date());
  const reportQuery = useDetailedAdminReportQuery(activePeriod, appliedRange);
  const report = reportQuery.data?.data;

  const fallbackRange = getPeriodDateRangeIso(activePeriod, appliedRange);
  const clampedReportRange = clampIsoRangeToNow(
    report?.startDate,
    report?.endDate
  );
  const revenueStartDate =
    clampedReportRange?.startDate || fallbackRange?.startDate;
  const revenueEndDate = clampedReportRange?.endDate || fallbackRange?.endDate;

  const revenueQuery = useRevenueBreakdownQuery(
    revenueStartDate,
    revenueEndDate,
    Boolean(revenueStartDate && revenueEndDate)
  );

  const handleRefresh = async () => {
    try {
      await Promise.all([reportQuery.refetch(), revenueQuery.refetch()]);
      toast.success("Dashboard report refreshed.");
    } catch {
      toast.error("Failed to refresh dashboard report.");
    }
  };

  const handleApplyCustomRange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftRange.startDate || !draftRange.endDate) {
      toast.error("Please select both start and end dates.");
      return;
    }
    if (draftRange.startDate > draftRange.endDate) {
      toast.error("Start date must be before end date.");
      return;
    }
    if (
      draftRange.startDate > todayLocalDate ||
      draftRange.endDate > todayLocalDate
    ) {
      toast.error("Dates cannot be in the future.");
      return;
    }
    setAppliedRange(draftRange);
  };

  return (
    <AdminShell
      eyebrow="Admin Dashboard"
      title="Dashboard"
      subtitle="Track booking activity, revenue streams, status breakdowns, and top excursions across Egypt."
      action={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={reportQuery.isFetching}
            title="Refresh Report Data"
            aria-label="Refresh report data"
            className="p-2 rounded-xl bg-white border border-[#DCE5F9] text-[#101C49] hover:bg-[#EAF0FC] transition shadow-xs cursor-pointer disabled:opacity-50"
          >
            <FiRefreshCw
              className={`w-4 h-4 ${
                reportQuery.isFetching ? "animate-spin text-[#FDE61A]" : ""
              }`}
            />
          </button>

          <div className="inline-flex rounded-xl p-1 bg-white border border-[#DCE5F9] shadow-xs">
            {reportPeriods.map((period) => {
              const isActive = activePeriod === period.value;
              return (
                <button
                  key={period.value}
                  type="button"
                  onClick={() => setActivePeriod(period.value)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#1A3399] text-white shadow-xs"
                      : "text-[#5B6580] hover:bg-[#EAF0FC] hover:text-[#101C49]"
                  }`}
                >
                  {period.label}
                </button>
              );
            })}
          </div>
        </div>
      }
    >
      <div className="space-y-6 sm:space-y-8">
        {/* Custom Date Range Filter */}
        {activePeriod === "custom" && (
          <form
            onSubmit={handleApplyCustomRange}
            className="bg-white rounded-2xl p-4 sm:p-5 border border-[#DCE5F9] shadow-xs flex flex-wrap items-end gap-4"
          >
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5B6580] mb-1">
                Start Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  max={draftRange.endDate && draftRange.endDate < todayLocalDate ? draftRange.endDate : todayLocalDate}
                  value={draftRange.startDate}
                  onChange={(e) =>
                    setDraftRange((prev) => ({
                      ...prev,
                      startDate: e.target.value,
                    }))
                  }
                  className="px-3.5 py-2 rounded-xl border border-[#DCE5F9] bg-[#F7F8FC] text-xs font-semibold text-[#101C49]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5B6580] mb-1">
                End Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  min={draftRange.startDate || undefined}
                  max={todayLocalDate}
                  value={draftRange.endDate}
                  onChange={(e) =>
                    setDraftRange((prev) => ({
                      ...prev,
                      endDate: e.target.value,
                    }))
                  }
                  className="px-3.5 py-2 rounded-xl border border-[#DCE5F9] bg-[#F7F8FC] text-xs font-semibold text-[#101C49]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#1A3399] hover:bg-[#101C49] text-white text-xs font-bold transition cursor-pointer"
            >
              <FiCalendar className="w-3.5 h-3.5 text-[#FDE61A]" />
              <span>Apply Range</span>
            </button>
          </form>
        )}

        {/* Error Banner */}
        {(reportQuery.isError || revenueQuery.isError) && (
          <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-700 flex items-center gap-2">
            <FiAlertCircle className="w-4 h-4 shrink-0 text-red-500" />
            <span>
              {reportQuery.error instanceof Error
                ? reportQuery.error.message
                : revenueQuery.error instanceof Error
                  ? revenueQuery.error.message
                  : "Unable to load report from reporting service."}
            </span>
          </div>
        )}

        {/* 1. Statistics Cards */}
        <DashboardMetricsGrid
          report={report}
          isLoading={reportQuery.isLoading}
        />

        {/* 2. Status, Booking Type & Revenue Stream Breakdowns */}
        <DashboardBreakdownSection
          report={report}
          revenueBreakdown={revenueQuery.data?.data}
          isLoading={reportQuery.isLoading}
          isRevenueLoading={revenueQuery.isLoading}
        />

        {/* 3. Bottom Grid: Top Trips & Executive Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7">
            <DashboardTopTrips
              topTrips={report?.topTrips}
              activePeriod={activePeriod}
              isLoading={reportQuery.isLoading}
            />
          </div>

          <div className="lg:col-span-5">
            <DashboardReportSummary
              report={report}
              activePeriod={activePeriod}
              isLoading={reportQuery.isLoading}
            />
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
