import { apiClient } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import { SettingApiItem, UpdateSettingPayload } from "@/models/setting";

export async function getAllSettings(
  pageNumber = 1,
  pageSize = 100
): Promise<SettingApiItem[]> {
  try {
    const response = await apiClient.get<ApiResponse<SettingApiItem[]>>(
      "/api/Setting/GetAll",
      {
        params: { PageNumber: pageNumber, PageSize: pageSize },
      }
    );
    return response.data?.data || [];
  } catch {
    return [];
  }
}

export async function getSettingById(id: string): Promise<SettingApiItem> {
  const response = await apiClient.get<ApiResponse<SettingApiItem>>(
    `/api/Setting/GetById/${id}`
  );
  return response.data.data;
}

export async function getSettingByKey(key: string): Promise<SettingApiItem> {
  const response = await apiClient.get<ApiResponse<SettingApiItem>>(
    `/api/Setting/GetByKey/${encodeURIComponent(key)}`
  );
  return response.data.data;
}

export async function updateSetting(
  payload: UpdateSettingPayload
): Promise<SettingApiItem> {
  const response = await apiClient.put<ApiResponse<SettingApiItem>>(
    "/api/Setting/Update",
    payload
  );
  return response.data.data;
}
