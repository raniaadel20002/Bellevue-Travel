export interface HotelFaqItem {
  id: number;
  question: string;
  answer: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface HotelFaqLocalizedField {
  en: string;
  de: string;
  fr: string;
  nl: string;
}

export interface CreateHotelFaqDto {
  question: HotelFaqLocalizedField;
  answer: HotelFaqLocalizedField;
}

export interface UpdateHotelFaqDto {
  id: number;
  question: HotelFaqLocalizedField;
  answer: HotelFaqLocalizedField;
}

export function emptyHotelFaqLocalizedField(): HotelFaqLocalizedField {
  return { en: "", de: "", fr: "", nl: "" };
}
