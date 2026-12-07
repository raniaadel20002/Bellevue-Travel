import { apiClient } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import {
  FlightFaqItem,
  FlightFaqLocalizedField,
  CreateFlightFaqDto,
  UpdateFlightFaqDto,
  emptyFlightFaqLocalizedField,
} from "@/models/flightFaq";
import { isApiSuccess, extractApiMessage } from "./questionsApi";

export { isApiSuccess, extractApiMessage };

export async function getFlightFaqs(
  lang?: string
): Promise<ApiResponse<FlightFaqItem[]>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.get<ApiResponse<FlightFaqItem[]>>(
    "/api/flights/faqs",
    { headers }
  );
  return response.data;
}

export async function getFlightFaqById(
  id: number,
  lang?: string
): Promise<ApiResponse<FlightFaqItem>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.get<ApiResponse<FlightFaqItem>>(
    `/api/flights/faqs/${id}`,
    { headers }
  );
  return response.data;
}

export async function getFlightFaqAllTranslations(
  id: number
): Promise<{
  question: FlightFaqLocalizedField;
  answer: FlightFaqLocalizedField;
}> {
  const langs: (keyof FlightFaqLocalizedField)[] = [
    "en",
    "fr",
    "ru",
    "ro",
    "it",
  ];
  const question: FlightFaqLocalizedField = emptyFlightFaqLocalizedField();
  const answer: FlightFaqLocalizedField = emptyFlightFaqLocalizedField();

  await Promise.all(
    langs.map(async (lang) => {
      try {
        const response = await getFlightFaqById(id, lang);
        const data =
          response?.data ||
          (response as unknown as { Data?: FlightFaqItem })?.Data;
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

export async function createFlightFaq(
  payload: CreateFlightFaqDto,
  lang?: string
): Promise<ApiResponse<FlightFaqItem>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.post<ApiResponse<FlightFaqItem>>(
    "/api/flights/faqs",
    payload,
    { headers }
  );
  if (!isApiSuccess(response.data)) {
    throw new Error(
      extractApiMessage(response.data, "Failed to create flight FAQ.")
    );
  }
  return response.data;
}

export async function updateFlightFaq(
  payload: UpdateFlightFaqDto,
  lang?: string
): Promise<ApiResponse<FlightFaqItem>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.put<ApiResponse<FlightFaqItem>>(
    `/api/flights/faqs/${payload.id}`,
    payload,
    { headers }
  );
  if (!isApiSuccess(response.data)) {
    throw new Error(
      extractApiMessage(response.data, "Failed to update flight FAQ.")
    );
  }
  return response.data;
}

export async function deleteFlightFaq(
  id: number
): Promise<ApiResponse<string>> {
  const response = await apiClient.delete<ApiResponse<string>>(
    `/api/flights/faqs/${id}`
  );
  if (!isApiSuccess(response.data)) {
    throw new Error(
      extractApiMessage(response.data, "Failed to delete flight FAQ.")
    );
  }
  return response.data;
}
