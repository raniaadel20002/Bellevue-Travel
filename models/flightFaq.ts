export interface FlightFaqItem {
  id: number;
  question: string;
  answer: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface FlightFaqLocalizedField {
  en: string;
  de: string;
  fr: string;
  nl: string;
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
  return { en: "", de: "", fr: "", nl: "" };
}
