export interface TransferFaqItem {
  id: number;
  question: string;
  answer: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TransferFaqLocalizedField {
  en: string;
  de: string;
  fr: string;
  nl: string;
}

export interface CreateTransferFaqDto {
  question: TransferFaqLocalizedField;
  answer: TransferFaqLocalizedField;
}

export interface UpdateTransferFaqDto {
  id: number;
  question: TransferFaqLocalizedField;
  answer: TransferFaqLocalizedField;
}

export function emptyTransferFaqLocalizedField(): TransferFaqLocalizedField {
  return { en: "", de: "", fr: "", nl: "" };
}
