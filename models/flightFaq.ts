export interface FlightFaqItem {
  id: number;
  question: string;
  answer: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface FlightFaqLocalizedField {
  en: string;
  fr: string;
  ru: string;
  ro: string;
  it: string;
}

export interface CreateFlightFaqDto {
  question: FlightFaqLocalizedField;
  answer: FlightFaqLocalizedField;
}

export interface UpdateFlightFaqDto {
  id: number;
  question: FlightFaqLocalizedField;
  answer: FlightFaqLocalizedField;
}

export function emptyFlightFaqLocalizedField(): FlightFaqLocalizedField {
  return { en: "", fr: "", ru: "", ro: "", it: "" };
}
