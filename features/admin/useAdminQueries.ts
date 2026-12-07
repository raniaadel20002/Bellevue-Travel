import { useQuery } from "@tanstack/react-query";
import {
  getAdminReport,
  getCustomAdminReport,
  getDetailedAdminReport,
  getRevenueBreakdown,
} from "@/clientApi/adminApi";
import { ReportPeriod, StandardReportPeriod } from "@/models/report";

export const ADMIN_QUERY_KEYS = {
  all: ["admin"] as const,
  reports: ["admin", "reports"] as const,
  report: (period: ReportPeriod, startDate?: string, endDate?: string) =>
    ["admin", "reports", period, startDate, endDate] as const,
  revenueBreakdown: (startDate?: string, endDate?: string) =>
    ["admin", "revenue-breakdown", startDate, endDate] as const,
};

export function useAdminReportQuery(period: StandardReportPeriod) {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.report(period),
    queryFn: () => getAdminReport(period),
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
    retry: 1,
  });
}

function parseLocalDateStart(ymd: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd.trim());
  if (!match) return null;
  const [, y, m, d] = match;
  return new Date(Number(y), Number(m) - 1, Number(d), 0, 0, 0, 0);
}

function parseLocalDateEnd(ymd: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd.trim());
  if (!match) return null;
  const [, y, m, d] = match;
  return new Date(Number(y), Number(m) - 1, Number(d), 23, 59, 59, 999);
}

export function clampIsoRangeToNow(
  rawStart?: string,
  rawEnd?: string
): { startDate: string; endDate: string } | null {
  if (!rawStart || !rawEnd) return null;
  const nowMs = Date.now();
  const startMs = new Date(rawStart).getTime();
  const endMs = new Date(rawEnd).getTime();
  if (Number.isNaN(startMs) || Number.isNaN(endMs)) return null;

  const safeEndMs = Math.min(endMs, nowMs);
  const safeStartMs = Math.min(startMs, safeEndMs);

  return {
    startDate: new Date(safeStartMs).toISOString(),
    endDate: new Date(safeEndMs).toISOString(),
  };
}

export function useDetailedAdminReportQuery(
  period: ReportPeriod,
  customRange?: { startDate: string; endDate: string }
) {
  const isCustom = period === "custom";
  const hasValidRange = Boolean(
    customRange?.startDate && customRange?.endDate
  );

  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.report(
      period,
      isCustom ? customRange?.startDate : undefined,
      isCustom ? customRange?.endDate : undefined
    ),
    queryFn: () => {
      if (isCustom && customRange) {
        const range = getPeriodDateRangeIso("custom", customRange);
        if (!range) {
          throw new Error("Please select valid start and end dates.");
        }
        return getCustomAdminReport({
          startDate: range.startDate,
          endDate: range.endDate,
          topTripsCount: 5,
          includeBreakdown: true,
        });
      }
      return getDetailedAdminReport(period as StandardReportPeriod);
    },
    enabled: !isCustom || hasValidRange,
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
    retry: 1,
  });
}

export function getPeriodDateRangeIso(
  period: ReportPeriod,
  customRange?: { startDate: string; endDate: string }
): { startDate: string; endDate: string } | null {
  const now = new Date();
  if (period === "custom") {
    if (!customRange?.startDate || !customRange?.endDate) return null;
    const localStart = parseLocalDateStart(customRange.startDate);
    const localEnd = parseLocalDateEnd(customRange.endDate);
    if (!localStart || !localEnd) return null;
    return clampIsoRangeToNow(localStart.toISOString(), localEnd.toISOString());
  }

  const start =
    period === "daily"
      ? new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0)
      : period === "monthly"
        ? new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0)
        : new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);

  return clampIsoRangeToNow(start.toISOString(), now.toISOString());
}

export function useRevenueBreakdownQuery(
  startDate?: string,
  endDate?: string,
  enabled = true
) {
  return useQuery({
    queryKey: ADMIN_QUERY_KEYS.revenueBreakdown(startDate, endDate),
    queryFn: () => getRevenueBreakdown(startDate!, endDate!),
    enabled: Boolean(enabled && startDate && endDate),
    staleTime: 1000 * 60 * 3,
    refetchOnWindowFocus: false,
    retry: 1,
  });
}
