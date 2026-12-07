import { apiClient } from "./apiConfig";
import {
  CustomReportRequest,
  ReportApiResponse,
  RevenueBreakdownApiResponse,
  StandardReportPeriod,
} from "@/models/report";

export * from "./authApi";
export * from "./adminsApi";

function ensureSuccess<T extends { success?: boolean; message?: string }>(
  payload: T,
  fallbackMessage: string
): T {
  if (payload && payload.success === false) {
    throw new Error(payload.message || fallbackMessage);
  }
  return payload;
}

export async function getAdminReport(
  period: StandardReportPeriod
): Promise<ReportApiResponse> {
  const response = await apiClient.get<ReportApiResponse>(
    `/api/Reports/${period}`
  );
  return ensureSuccess(response.data, "Failed to load admin report.");
}

export async function getDetailedAdminReport(
  period: StandardReportPeriod
): Promise<ReportApiResponse> {
  const response = await apiClient.get<ReportApiResponse>(
    `/api/Reports/${period}/detailed`
  );
  return ensureSuccess(response.data, "Failed to load detailed admin report.");
}

export async function getCustomAdminReport(
  payload: CustomReportRequest
): Promise<ReportApiResponse> {
  const response = await apiClient.post<ReportApiResponse>(
    "/api/Reports/custom",
    {
      startDate: payload.startDate,
      endDate: payload.endDate,
      topTripsCount: payload.topTripsCount ?? 5,
      includeBreakdown: payload.includeBreakdown ?? true,
    }
  );
  return ensureSuccess(response.data, "Failed to load custom admin report.");
}

export async function getRevenueBreakdown(
  startDate: string,
  endDate: string
): Promise<RevenueBreakdownApiResponse> {
  const response = await apiClient.get<RevenueBreakdownApiResponse>(
    "/api/Reports/revenue-breakdown",
    {
      params: { startDate, endDate },
    }
  );
  return ensureSuccess(response.data, "Failed to load revenue breakdown.");
}
