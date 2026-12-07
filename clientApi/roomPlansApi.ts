import { apiClient } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import {
  CreateRoomPlanPayload,
  HotelViewSimpleItem,
  RoomPlanApiItem,
  UpdateRoomPlanPayload,
} from "@/models/hotel";

export async function getRoomPlans(
  language = "en"
): Promise<RoomPlanApiItem[]> {
  const response = await apiClient.get<ApiResponse<RoomPlanApiItem[]>>(
    "/api/RoomPlans",
    {
      headers: {
        "Accept-Language": language.toUpperCase(),
      },
    }
  );
  return response.data?.data || [];
}

export async function getRoomPlanById(
  id: number,
  language = "en"
): Promise<RoomPlanApiItem> {
  const response = await apiClient.get<ApiResponse<RoomPlanApiItem>>(
    `/api/RoomPlans/${id}`,
    {
      headers: {
        "Accept-Language": language.toUpperCase(),
      },
    }
  );
  return response.data.data;
}

export async function createRoomPlan(
  payload: CreateRoomPlanPayload
): Promise<RoomPlanApiItem> {
  const response = await apiClient.post<ApiResponse<RoomPlanApiItem>>(
    "/api/RoomPlans",
    payload
  );
  return response.data.data;
}

export async function updateRoomPlan(
  payload: UpdateRoomPlanPayload
): Promise<RoomPlanApiItem> {
  const response = await apiClient.put<ApiResponse<RoomPlanApiItem>>(
    `/api/RoomPlans/${payload.id}`,
    payload
  );
  return response.data.data;
}

export async function deleteRoomPlan(id: number): Promise<void> {
  await apiClient.delete(`/api/RoomPlans/${id}`);
}

export async function getHotelViews(
  hotelId: number,
  language = "en"
): Promise<HotelViewSimpleItem[]> {
  try {
    const response = await apiClient.get<ApiResponse<HotelViewSimpleItem[]>>(
      "/api/HotelViews",
      {
        params: {
          hotelId,
          language: language.toLowerCase(),
          pageNumber: 1,
          pageSize: 50,
        },
        headers: {
          "Accept-Language": language.toUpperCase(),
        },
      }
    );
    return response.data?.data || [];
  } catch {
    return [];
  }
}
