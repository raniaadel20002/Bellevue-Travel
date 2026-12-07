export interface DivingCourseFaqItem {
  id: number;
  question: string;
  answer: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DivingCourseFaqLocalizedField {
  en: string;
  fr: string;
  ru: string;
  ro: string;
  it: string;
}

export interface CreateDivingCourseFaqDto {
  question: DivingCourseFaqLocalizedField;
  answer: DivingCourseFaqLocalizedField;
}

export interface UpdateDivingCourseFaqDto {
  id: number;
  question: DivingCourseFaqLocalizedField;
  answer: DivingCourseFaqLocalizedField;
}

export function emptyDivingCourseFaqLocalizedField(): DivingCourseFaqLocalizedField {
  return { en: "", fr: "", ru: "", ro: "", it: "" };
}
