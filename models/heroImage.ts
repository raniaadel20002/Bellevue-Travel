export interface HeroImageLocalizedText {
  en: string;
  fr: string;
  ru: string;
  ro: string;
  it: string;
}

export interface HeroImageApiItem {
  id: string;
  imageUrl: string;
  displayOrder: number;
  title: string;
  description: string;
  createdAt: string;
}

export interface HeroImageMultiLangDetails {
  id: string;
  imageUrl: string;
  displayOrder: number;
  title: HeroImageLocalizedText;
  description: HeroImageLocalizedText;
  createdAt: string;
}

export interface HeroImagesQueryParams {
  pageNumber?: number;
  pageSize?: number;
  language?: string;
}

export interface CreateHeroImagePayload {
  image: File;
  title: HeroImageLocalizedText;
  description: HeroImageLocalizedText;
  displayOrder: number;
}

export interface UpdateHeroImagePayload {
  id: string;
  image?: File | null;
  title: HeroImageLocalizedText;
  description: HeroImageLocalizedText;
  displayOrder: number;
}

export interface HeroImageOrderItem {
  imageId: string;
  record: number;
}

export interface ReorderHeroImagesPayload {
  imageOrders: HeroImageOrderItem[];
}
