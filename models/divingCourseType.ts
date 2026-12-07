export interface DivingCourseTypeLocalizedName {
  en: string;
  de: string;
  fr: string;
  nl: string;
}

export interface DivingCourseTypeApiItem {
  id: string;
  name: string;
  createdAt: string;
}

export interface PaginatedDivingCourseTypesData {
  data: DivingCourseTypeApiItem[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
}

export interface DivingCourseTypesQueryParams {
  pageNumber?: number;
  pageSize?: number;
  name?: string;
  language?: string;
}

export interface CreateDivingCourseTypePayload {
  name: DivingCourseTypeLocalizedName;
}

export interface UpdateDivingCourseTypePayload {
  id: string;
  name: DivingCourseTypeLocalizedName;
}

export interface DivingCourseTypeMultiLangDetails {
  id: string;
  name: DivingCourseTypeLocalizedName;
  createdAt: string;
}

export function emptyDivingCourseTypeLocalizedName(): DivingCourseTypeLocalizedName {
  return { en: "", de: "", fr: "", nl: "" };
}
