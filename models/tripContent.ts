export type TripContentTranslations = {
  en: string;
  de: string;
  fr: string;
  nl: string;
};

export interface TripFaqItem {
  id: number;
  question: string;
  answer: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TripFaqInput {
  question: TripContentTranslations;
  answer: TripContentTranslations;
}

export interface UpdateTripFaqInput extends TripFaqInput {
  id: number;
}
