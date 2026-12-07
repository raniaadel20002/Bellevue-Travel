import { apiClient } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import {
  HotelFaqItem,
  HotelFaqLocalizedField,
  CreateHotelFaqDto,
  UpdateHotelFaqDto,
  emptyHotelFaqLocalizedField,
} from "@/models/hotelFaq";
import { isApiSuccess, extractApiMessage } from "./questionsApi";

export { isApiSuccess, extractApiMessage };

export async function getHotelFaqs(
  hotelId: number,
  lang?: string
): Promise<ApiResponse<HotelFaqItem[]>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.get<ApiResponse<HotelFaqItem[]>>(
    `/api/hotels/${hotelId}/faqs`,
    { headers }
  );
  return response.data;
}

export async function getHotelFaqById(
  id: number,
  lang?: string
): Promise<ApiResponse<HotelFaqItem>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.get<ApiResponse<HotelFaqItem>>(
    `/api/hotels/faqs/${id}`,
    { headers }
  );
  return response.data;
}

export async function getHotelFaqAllTranslations(id: number): Promise<{
  question: HotelFaqLocalizedField;
  answer: HotelFaqLocalizedField;
}> {
  const langs: (keyof HotelFaqLocalizedField)[] = [
    "en",
    "fr",
    "ru",
    "ro",
    "it",
  ];
  const question: HotelFaqLocalizedField = emptyHotelFaqLocalizedField();
  const answer: HotelFaqLocalizedField = emptyHotelFaqLocalizedField();

  await Promise.all(
    langs.map(async (lang) => {
      try {
        const response = await getHotelFaqById(id, lang);
        const data =
          response?.data ||
          (response as unknown as { Data?: HotelFaqItem })?.Data;
        if (data) {
          question[lang] = data.question || "";
          answer[lang] = data.answer || "";
        }
      } catch {
        // Fallback for individual language fetch
      }
    })
  );

  return { question, answer };
}

export async function createHotelFaq(
  hotelId: number,
  payload: CreateHotelFaqDto,
  lang?: string
): Promise<ApiResponse<HotelFaqItem>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.post<ApiResponse<HotelFaqItem>>(
    `/api/hotels/${hotelId}/faqs`,
    payload,
    { headers }
  );
  if (!isApiSuccess(response.data)) {
    throw new Error(
      extractApiMessage(response.data, "Failed to create hotel FAQ.")
    );
  }
  return response.data;
}

export async function updateHotelFaq(
  payload: UpdateHotelFaqDto,
  lang?: string
): Promise<ApiResponse<HotelFaqItem>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.put<ApiResponse<HotelFaqItem>>(
    `/api/hotels/faqs/${payload.id}`,
    payload,
    { headers }
  );
  if (!isApiSuccess(response.data)) {
    throw new Error(
      extractApiMessage(response.data, "Failed to update hotel FAQ.")
    );
  }
  return response.data;
}

export async function deleteHotelFaq(
  id: number
): Promise<ApiResponse<string>> {
  const response = await apiClient.delete<ApiResponse<string>>(
    `/api/hotels/faqs/${id}`
  );
  if (!isApiSuccess(response.data)) {
    throw new Error(
      extractApiMessage(response.data, "Failed to delete hotel FAQ.")
    );
  }
  return response.data;
}
