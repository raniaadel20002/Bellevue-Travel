export type StandardReportPeriod = "daily" | "monthly" | "yearly";
export type ReportPeriod = StandardReportPeriod | "custom";

export interface TripReportItem {
  tripTitle?: string;
  bookingCount: number;
  revenue?: number;
}

export interface BookingTypeBreakdownItem {
  bookingType: string;
  totalBookings: number;
  totalRevenue: number;
  averageBookingValue: number;
  bookingPercentage: number;
  revenuePercentage: number;
}

export interface ReportData {
  startDate?: string;
  endDate?: string;
  totalBookings: number;
  totalRevenue: number;
  averageBookingValue?: number;
  bookingTypeBreakdown?: BookingTypeBreakdownItem[];
  topTrips?: TripReportItem[];
  pendingBookings?: number;
  confirmedBookings?: number;
  finishedBookings?: number;
  cancelledBookings?: number;
}

export interface ReportApiResponse {
  success: boolean;
  message?: string;
  data: ReportData;
}

export interface CustomReportRequest {
  startDate: string;
  endDate: string;
  topTripsCount?: number;
  includeBreakdown?: boolean;
}

export interface RevenueBreakdownData {
  tripBookingRevenue: number;
  hotelBookingRevenue: number;
  divingCourseRevenue: number;
  transferBookingRevenue: number;
  additionalServicesRevenue: number;
  totalRevenue: number;
}

export interface RevenueBreakdownApiResponse {
  success: boolean;
  message?: string;
  data: RevenueBreakdownData;
}
