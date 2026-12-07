import { apiClient } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import {
  TransferFaqItem,
  TransferFaqLocalizedField,
  CreateTransferFaqDto,
  UpdateTransferFaqDto,
  emptyTransferFaqLocalizedField,
} from "@/models/transferFaq";
import { isApiSuccess, extractApiMessage } from "./questionsApi";

export { isApiSuccess, extractApiMessage };

export async function getTransferFaqs(
  lang?: string
): Promise<ApiResponse<TransferFaqItem[]>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.get<ApiResponse<TransferFaqItem[]>>(
    "/api/transfers/faqs",
    { headers }
  );
  return response.data;
}

export async function getTransferFaqById(
  id: number,
  lang?: string
): Promise<ApiResponse<TransferFaqItem>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.get<ApiResponse<TransferFaqItem>>(
    `/api/transfers/faqs/${id}`,
    { headers }
  );
  return response.data;
}

export async function getTransferFaqAllTranslations(
  id: number
): Promise<{
  question: TransferFaqLocalizedField;
  answer: TransferFaqLocalizedField;
}> {
  const langs: (keyof TransferFaqLocalizedField)[] = [
    "en",
    "fr",
    "ru",
    "ro",
    "it",
  ];
  const question: TransferFaqLocalizedField = emptyTransferFaqLocalizedField();
  const answer: TransferFaqLocalizedField = emptyTransferFaqLocalizedField();

  await Promise.all(
    langs.map(async (lang) => {
      try {
        const response = await getTransferFaqById(id, lang);
        const data =
          response?.data ||
          (response as unknown as { Data?: TransferFaqItem })?.Data;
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

export async function createTransferFaq(
  payload: CreateTransferFaqDto,
  lang?: string
): Promise<ApiResponse<TransferFaqItem>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.post<ApiResponse<TransferFaqItem>>(
    "/api/transfers/faqs",
    payload,
    { headers }
  );
  if (!isApiSuccess(response.data)) {
    throw new Error(
      extractApiMessage(response.data, "Failed to create transfer FAQ.")
    );
  }
  return response.data;
}

export async function updateTransferFaq(
  payload: UpdateTransferFaqDto,
  lang?: string
): Promise<ApiResponse<TransferFaqItem>> {
  const headers: Record<string, string> = {};
  if (lang) {
    headers["Accept-Language"] = lang;
  }
  const response = await apiClient.put<ApiResponse<TransferFaqItem>>(
    `/api/transfers/faqs/${payload.id}`,
    payload,
    { headers }
  );
  if (!isApiSuccess(response.data)) {
    throw new Error(
      extractApiMessage(response.data, "Failed to update transfer FAQ.")
    );
  }
  return response.data;
}

export async function deleteTransferFaq(
  id: number
): Promise<ApiResponse<string>> {
  const response = await apiClient.delete<ApiResponse<string>>(
    `/api/transfers/faqs/${id}`
  );
  if (!isApiSuccess(response.data)) {
    throw new Error(
      extractApiMessage(response.data, "Failed to delete transfer FAQ.")
    );
  }
  return response.data;
}
