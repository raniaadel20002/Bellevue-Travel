import { apiClient, getActiveLanguage } from "./apiConfig";
import { ApiResponse } from "@/models/api";
import {
  CreateHeroImagePayload,
  HeroImageApiItem,
  HeroImageMultiLangDetails,
  HeroImagesQueryParams,
  ReorderHeroImagesPayload,
  UpdateHeroImagePayload,
} from "@/models/heroImage";
import { localeToBackendLanguage } from "@/shared/utils/localeToBackendLanguage";

const SUPPORTED_LANGS = ["en", "fr", "ru", "ro", "it"] as const;

export async function getHeroImages(
  params?: HeroImagesQueryParams
): Promise<HeroImageApiItem[]> {
  const queryParams: Record<string, unknown> = {};
  if (params?.pageNumber) queryParams.PageNumber = params.pageNumber;
  if (params?.pageSize) queryParams.PageSize = params.pageSize;

  const resolvedLang = params?.language
    ? localeToBackendLanguage(params.language)
    : getActiveLanguage();

  const response = await apiClient.get<ApiResponse<HeroImageApiItem[]>>(
    "/api/HeroImage/GetAll",
    {
      params: Object.keys(queryParams).length > 0 ? queryParams : undefined,
      headers: { "Accept-Language": resolvedLang },
    }
  );

  return response.data?.data || [];
}

export async function getHeroImageById(
  id: string,
  language?: string
): Promise<HeroImageApiItem> {
  const resolvedLang = language
    ? localeToBackendLanguage(language)
    : getActiveLanguage();

  const response = await apiClient.get<ApiResponse<HeroImageApiItem>>(
    `/api/HeroImage/GetById/${id}`,
    {
      headers: { "Accept-Language": resolvedLang },
    }
  );

  return response.data.data;
}

export async function getHeroImageAllLanguages(
  id: string
): Promise<HeroImageMultiLangDetails> {
  const results = await Promise.allSettled(
    SUPPORTED_LANGS.map((lang) => getHeroImageById(id, lang))
  );

  const langMap: Record<string, HeroImageApiItem | null> = {};
  SUPPORTED_LANGS.forEach((lang, index) => {
    const res = results[index];
    langMap[lang] = res.status === "fulfilled" ? res.value : null;
  });

  const base = langMap.en || langMap.fr || langMap.ru || langMap.ro || langMap.it;
  if (!base) {
    throw new Error("Failed to load hero image details");
  }

  return {
    id: base.id,
    imageUrl: base.imageUrl,
    displayOrder: base.displayOrder,
    createdAt: base.createdAt,
    title: {
      en: langMap.en?.title || "",
      fr: langMap.fr?.title || "",
      ru: langMap.ru?.title || "",
      ro: langMap.ro?.title || "",
      it: langMap.it?.title || "",
    },
    description: {
      en: langMap.en?.description || "",
      fr: langMap.fr?.description || "",
      ru: langMap.ru?.description || "",
      ro: langMap.ro?.description || "",
      it: langMap.it?.description || "",
    },
  };
}

function appendLocalizedFields(
  formData: FormData,
  payload: Pick<CreateHeroImagePayload, "title" | "description" | "displayOrder">
) {
  formData.append("Title.En", payload.title.en.trim());
  formData.append("Title.Fr", (payload.title.fr || payload.title.en).trim());
  formData.append("Title.Ru", (payload.title.ru || payload.title.en).trim());
  formData.append("Title.Ro", (payload.title.ro || payload.title.en).trim());
  formData.append("Title.It", (payload.title.it || payload.title.en).trim());

  formData.append("Description.En", payload.description.en.trim());
  formData.append(
    "Description.Fr",
    (payload.description.fr || payload.description.en).trim()
  );
  formData.append(
    "Description.Ru",
    (payload.description.ru || payload.description.en).trim()
  );
  formData.append(
    "Description.Ro",
    (payload.description.ro || payload.description.en).trim()
  );
  formData.append(
    "Description.It",
    (payload.description.it || payload.description.en).trim()
  );

  formData.append("DisplayOrder", String(payload.displayOrder));
}

export async function createHeroImage(
  payload: CreateHeroImagePayload
): Promise<HeroImageApiItem> {
  const formData = new FormData();
  formData.append("Image", payload.image);
  appendLocalizedFields(formData, payload);

  const response = await apiClient.post<ApiResponse<HeroImageApiItem>>(
    "/api/HeroImage/Create",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return response.data.data;
}

export async function updateHeroImage(
  payload: UpdateHeroImagePayload
): Promise<HeroImageApiItem> {
  const formData = new FormData();
  formData.append("Id", payload.id);
  if (payload.image) {
    formData.append("Image", payload.image);
  }
  appendLocalizedFields(formData, payload);

  const response = await apiClient.put<ApiResponse<HeroImageApiItem>>(
    "/api/HeroImage/Update",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return response.data.data;
}

export async function reorderHeroImages(
  payload: ReorderHeroImagesPayload
): Promise<void> {
  await apiClient.put("/api/HeroImage/Reorder", payload);
}

export async function deleteHeroImage(id: string): Promise<void> {
  await apiClient.delete(`/api/HeroImage/Delete/${id}`);
}
