import { apiClient } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import {
  DivingCourseFaqItem,
  DivingCourseFaqLocalizedField,
  CreateDivingCourseFaqDto,
  UpdateDivingCourseFaqDto,
  emptyDivingCourseFaqLocalizedField,
} from "@/models/divingCourseFaq";
import { isApiSuccess, extractApiMessage } from "./questionsApi";

export { isApiSuccess, extractApiMessage };

export async function getDivingCourseFaqs(
  courseId: string,
  lang?: string
): Promise<ApiResponse<DivingCourseFaqItem[]>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.get<ApiResponse<DivingCourseFaqItem[]>>(
    `/api/diving-courses/${courseId}/faqs`,
    { headers }
  );
  return response.data;
}

export async function getDivingCourseFaqById(
  id: number,
  lang?: string
): Promise<ApiResponse<DivingCourseFaqItem>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.get<ApiResponse<DivingCourseFaqItem>>(
    `/api/diving-courses/faqs/${id}`,
    { headers }
  );
  return response.data;
}

export async function getDivingCourseFaqAllTranslations(id: number): Promise<{
  question: DivingCourseFaqLocalizedField;
  answer: DivingCourseFaqLocalizedField;
}> {
  const langs: (keyof DivingCourseFaqLocalizedField)[] = [
    "en",
    "fr",
    "ru",
    "ro",
    "it",
  ];
  const question: DivingCourseFaqLocalizedField =
    emptyDivingCourseFaqLocalizedField();
  const answer: DivingCourseFaqLocalizedField =
    emptyDivingCourseFaqLocalizedField();

  await Promise.all(
    langs.map(async (lang) => {
      try {
        const response = await getDivingCourseFaqById(id, lang);
        const data =
          response?.data ||
          (response as unknown as { Data?: DivingCourseFaqItem })?.Data;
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

export async function createDivingCourseFaq(
  courseId: string,
  payload: CreateDivingCourseFaqDto,
  lang?: string
): Promise<ApiResponse<DivingCourseFaqItem>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.post<ApiResponse<DivingCourseFaqItem>>(
    `/api/diving-courses/${courseId}/faqs`,
    payload,
    { headers }
  );
  if (!isApiSuccess(response.data)) {
    throw new Error(
      extractApiMessage(response.data, "Failed to create diving course FAQ.")
    );
  }
  return response.data;
}

export async function updateDivingCourseFaq(
  payload: UpdateDivingCourseFaqDto,
  lang?: string
): Promise<ApiResponse<DivingCourseFaqItem>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.put<ApiResponse<DivingCourseFaqItem>>(
    `/api/diving-courses/faqs/${payload.id}`,
    payload,
    { headers }
  );
  if (!isApiSuccess(response.data)) {
    throw new Error(
      extractApiMessage(response.data, "Failed to update diving course FAQ.")
    );
  }
  return response.data;
}

export async function deleteDivingCourseFaq(
  id: number
): Promise<ApiResponse<string>> {
  const response = await apiClient.delete<ApiResponse<string>>(
    `/api/diving-courses/faqs/${id}`
  );
  if (!isApiSuccess(response.data)) {
    throw new Error(
      extractApiMessage(response.data, "Failed to delete diving course FAQ.")
    );
  }
  return response.data;
}
