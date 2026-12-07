import { BackendLanguageCode } from "@/models/tripType";

export interface CountryTransferLocalizedName {
  en: string;
  de: string;
  fr: string;
  nl: string;
}

export interface CountryTransferItem {
  id: number;
  name: string;
  code: string;
  createdAt: string;
}

export interface CountryTransferMultiLangDetails {
  id: number;
  name: CountryTransferLocalizedName;
  code: string;
  createdAt: string;
}

export interface CountryTransfersQueryParams {
  PageNumber?: number;
  PageSize?: number;
  searchTerm?: string;
  language?: BackendLanguageCode | "en" | "de" | "fr" | "nl";
}

export interface CreateCountryTransferPayload {
  name: CountryTransferLocalizedName;
  code: string;
}

export interface UpdateCountryTransferPayload {
  id: number;
  name: CountryTransferLocalizedName;
  code: string;
}
