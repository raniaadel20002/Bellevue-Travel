export type BackendLanguageCode = "EN" | "DE" | "FR" | "NL";

export interface LanguageOption {
  code: BackendLanguageCode;
  formKey: "En" | "De" | "Fr" | "Nl";
  label: string;
  flagCode: string;
  flagPath: string;
  countryName: string;
}

export const TRIP_TYPE_LANGUAGES: LanguageOption[] = [
  {
    code: "EN",
    formKey: "En",
    label: "English (EN)",
    flagCode: "gb",
    flagPath: "/flags/gb.svg",
    countryName: "United Kingdom",
  },
  {
    code: "DE",
    formKey: "De",
    label: "German (DE)",
    flagCode: "de",
    flagPath: "/flags/de.svg",
    countryName: "Germany",
  },
  {
    code: "FR",
    formKey: "Fr",
    label: "French (FR)",
    flagCode: "fr",
    flagPath: "/flags/fr.svg",
    countryName: "France",
  },
  {
    code: "NL",
    formKey: "Nl",
    label: "Dutch (NL)",
    flagCode: "nl",
    flagPath: "/flags/nl.svg",
    countryName: "Netherlands",
  },
];

export interface TripTypeItem {
  id: number;
  name: string;
  imageUrl: string;
  isPrivate?: boolean;
}

export interface TripTypeLocalizedNames {
  En: string;
  De: string;
  Fr: string;
  Nl: string;
}

export interface TripTypeMultiLangDetails {
  id: number;
  imageUrl: string;
  names: TripTypeLocalizedNames;
}

export interface TripTypesQueryParams {
  PageNumber?: number;
  PageSize?: number;
  isPrivate?: boolean;
  language?: BackendLanguageCode;
}

export interface CreateTripTypePayload {
  names: TripTypeLocalizedNames;
  image: File;
}

export interface UpdateTripTypePayload {
  id: number;
  names: TripTypeLocalizedNames;
  image?: File | null;
  existingImageUrl?: string;
}
