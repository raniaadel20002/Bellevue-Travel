import { apiClient, getActiveLanguage } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";
import {
  CreateDivingCourseTypePayload,
  DivingCourseTypeApiItem,
  DivingCourseTypeMultiLangDetails,
  DivingCourseTypesQueryParams,
  PaginatedDivingCourseTypesData,
  UpdateDivingCourseTypePayload,
} from "@/models/divingCourseType";

const SUPPORTED_LANGS = ["en", "de", "fr", "nl"] as const;

export async function getDivingCourseTypes(
  params?: DivingCourseTypesQueryParams
): Promise<PaginatedDivingCourseTypesData> {
  const queryParams: Record<string, unknown> = {};
  if (params?.pageNumber) queryParams.pageNumber = params.pageNumber;
  if (params?.pageSize) queryParams.pageSize = params.pageSize;
  if (params?.name?.trim()) queryParams.name = params.name.trim();

  const resolvedLang = params?.language
    ? localeToBackendLanguage(params.language)
    : getActiveLanguage();

  const response = await apiClient.get<
    ApiResponse<PaginatedDivingCourseTypesData>
  >("/api/DivingCourseTypes", {
    params: Object.keys(queryParams).length > 0 ? queryParams : undefined,
    headers: { "Accept-Language": resolvedLang },
  });

  return (
    response.data?.data || {
      data: [],
      pageNumber: params?.pageNumber || 1,
      pageSize: params?.pageSize || 10,
      totalCount: 0,
    }
  );
}

export async function getDivingCourseTypeById(
  id: string,
  language?: string
): Promise<DivingCourseTypeApiItem> {
  const resolvedLang = language
    ? localeToBackendLanguage(language)
    : getActiveLanguage();

  const response = await apiClient.get<ApiResponse<DivingCourseTypeApiItem>>(
    `/api/DivingCourseTypes/${id}`,
    {
      headers: { "Accept-Language": resolvedLang },
    }
  );
  return response.data?.data;
}

export async function getDivingCourseTypeAllLanguages(
  id: string
): Promise<DivingCourseTypeMultiLangDetails> {
  const results = await Promise.allSettled(
    SUPPORTED_LANGS.map((lang) => getDivingCourseTypeById(id, lang))
  );

  const langMap: Record<string, DivingCourseTypeApiItem | null> = {};
  SUPPORTED_LANGS.forEach((lang, index) => {
    const res = results[index];
    langMap[lang] = res.status === "fulfilled" ? res.value : null;
  });

  const base = langMap.en || langMap.de || langMap.fr || langMap.nl;
  if (!base) {
    throw new Error("Failed to load diving course type details");
  }

  return {
    id: base.id,
    createdAt: base.createdAt,
    name: {
      en: langMap.en?.name || "",
      de: langMap.de?.name || "",
      fr: langMap.fr?.name || "",
      nl: langMap.nl?.name || "",
    },
  };
}

export async function createDivingCourseType(
  payload: CreateDivingCourseTypePayload
): Promise<DivingCourseTypeApiItem> {
  const response = await apiClient.post<ApiResponse<DivingCourseTypeApiItem>>(
    "/api/DivingCourseTypes",
    payload
  );
  return response.data?.data;
}

export async function updateDivingCourseType(
  payload: UpdateDivingCourseTypePayload
): Promise<DivingCourseTypeApiItem> {
  const response = await apiClient.put<ApiResponse<DivingCourseTypeApiItem>>(
    `/api/DivingCourseTypes/${payload.id}`,
    payload
  );
  return response.data?.data;
}

export async function deleteDivingCourseType(id: string): Promise<void> {
  await apiClient.delete(`/api/DivingCourseTypes/${id}`);
}
