import { apiClient } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import { BackendLanguageCode, TRIP_TYPE_LANGUAGES } from "@/models/tripType";
import {
  TripContentTranslations,
  TripFaqInput,
  TripFaqItem,
  UpdateTripFaqInput,
} from "@/models/tripContent";

export async function getTripFaqs(
  tripId: number,
  language: BackendLanguageCode = "EN"
): Promise<TripFaqItem[]> {
  const response = await apiClient.get<ApiResponse<TripFaqItem[]>>(
    `/api/trips/${tripId}/faqs`,
    { headers: { "Accept-Language": language } }
  );
  return response.data?.data || [];
}

export async function getTripFaqTranslations(id: number) {
  const questions: TripContentTranslations = { en: "", fr: "", ru: "", ro: "", it: "" };
  const answers: TripContentTranslations = { ...questions };
  await Promise.all(TRIP_TYPE_LANGUAGES.map(async ({ code }) => {
    const lang = code.toLowerCase() as keyof TripContentTranslations;
    const response = await apiClient.get<ApiResponse<TripFaqItem>>(
      `/api/trips/faqs/${id}`, { headers: { "Accept-Language": code } }
    );
    questions[lang] = response.data?.data?.question || "";
    answers[lang] = response.data?.data?.answer || "";
  }));
  return { question: questions, answer: answers };
}

export async function createTripFaq(tripId: number, payload: TripFaqInput) {
  const response = await apiClient.post<ApiResponse<TripFaqItem>>(
    `/api/trips/${tripId}/faqs`, payload
  );
  return response.data;
}

export async function updateTripFaq(payload: UpdateTripFaqInput) {
  const response = await apiClient.put<ApiResponse<TripFaqItem>>(
    `/api/trips/faqs/${payload.id}`, payload
  );
  return response.data;
}

export async function deleteTripFaq(id: number) {
  const response = await apiClient.delete<ApiResponse<string>>(`/api/trips/faqs/${id}`);
  return response.data;
}
