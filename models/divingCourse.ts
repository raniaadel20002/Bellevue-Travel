export interface DivingCourseItem {
  id: string;
  badge: string;
  badgeVariant: "teal" | "gold";
  title: string;
  description: string;
  duration: string;
  depth: string;
  price: number;
  priceUnit: string;
  image: string;
  detailsHref: string;
  bookingHref: string;
}

export interface RoadmapStep {
  step: string;
  badgeColor: "teal" | "gold";
  depth: string;
  details: string;
  title: string;
  description: string;
}

export const DUMMY_DIVING_REVIEW_PHONE = "0123456789";

export enum DivingCourseReviewStatus {
  Pending = 0,
  Approved = 1,
  Rejected = 2,
}

export interface DivingCourseLocalizedText {
  en: string;
  de: string;
  fr: string;
  nl: string;
}

export interface DivingCourseFacilityApiItem {
  id: string;
  icon: string;
  order: number;
  name: string;
  values: string;
}

export interface DivingCourseImageApiItem {
  id: string;
  order: number;
  imageUrl?: string;
  url?: string;
}

export interface DivingCoursePriceItem {
  key: string;
  amount: number;
}

export interface DivingCoursePriceReadItem extends DivingCoursePriceItem {
  id: number;
}

export interface DivingCourseApiItem {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  divingCourseTypeId?: string | null;
  divingCourseTypeName?: string;
  prices?: DivingCoursePriceReadItem[];
  rating?: number;
  reviewsCount?: number;
  averageRating?: number;
  totalReviews?: number;
  createdAt?: string;
  images: DivingCourseImageApiItem[];
  facilities: DivingCourseFacilityApiItem[];
}

export interface PaginatedDivingCoursesData {
  data: DivingCourseApiItem[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
}

export interface DivingCoursesQueryParams {
  pageNumber?: number;
  pageSize?: number;
  divingCourseTypeId?: string;
  language?: string;
}

export interface CreateDivingCourseFacilityInput {
  icon: string;
  order: number;
  name: DivingCourseLocalizedText;
  values: DivingCourseLocalizedText;
}

export interface UpdateDivingCourseFacilityInput extends CreateDivingCourseFacilityInput {
  id?: string;
}

export interface CreateDivingCoursePayload {
  price: number;
  divingCourseTypeId?: string | null;
  prices?: DivingCoursePriceItem[];
  name: DivingCourseLocalizedText;
  description: DivingCourseLocalizedText;
  facilities: CreateDivingCourseFacilityInput[];
}

export interface UpdateDivingCoursePayload {
  id: string;
  price: number;
  divingCourseTypeId?: string | null;
  prices?: DivingCoursePriceItem[];
  name: DivingCourseLocalizedText;
  description: DivingCourseLocalizedText;
  facilities: UpdateDivingCourseFacilityInput[];
}

export interface ReorderCourseItemPayload {
  id: string;
  order: number;
}

export interface DivingCourseReviewApiItem {
  id: string;
  divingCourseId: string;
  name: string;
  email: string;
  phone?: string;
  reviewDate?: string;
  comment: string;
  status: number;
  rating: number;
  isApproved?: boolean;
}

export interface PaginatedDivingCourseReviewsData {
  data: DivingCourseReviewApiItem[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
}

export interface DivingCourseReviewsQueryParams {
  pageNumber?: number;
  pageSize?: number;
  status?: number;
}

export interface CreateDivingCourseReviewPayload {
  name: string;
  email: string;
  phone?: string;
  comment: string;
  rating: number;
}

export interface DivingCourseReviewAverageData {
  averageRating: number;
  totalReviews: number;
  ratingDistribution?: Record<number, number>;
}

export interface DivingCourseMultiLangDetails {
  id: string;
  price: number;
  currency: string;
  divingCourseTypeId?: string | null;
  divingCourseTypeName?: string;
  prices?: DivingCoursePriceReadItem[];
  name: DivingCourseLocalizedText;
  description: DivingCourseLocalizedText;
  facilities: UpdateDivingCourseFacilityInput[];
}

export interface DivingCourseHighlightPreset {
  key: "duration" | "depth" | "certification" | "dives";
  label: string;
  icon: string;
  placeholderValue: string;
  name: DivingCourseLocalizedText;
}

export const DIVING_COURSE_HIGHLIGHT_PRESETS: DivingCourseHighlightPreset[] = [
  {
    key: "duration",
    label: "Duration",
    icon: "clock",
    placeholderValue: "2-3 Days",
    name: {
      en: "Duration",
      de: "Dauer",
      fr: "Durée",
      nl: "Duur",
    },
  },
  {
    key: "depth",
    label: "Max Depth",
    icon: "compass",
    placeholderValue: "30 meters (100 feet)",
    name: {
      en: "Max Depth",
      de: "Maximale Tiefe",
      fr: "Profondeur Max",
      nl: "Max. diepte",
    },
  },
  {
    key: "certification",
    label: "Certification",
    icon: "award",
    placeholderValue: "PADI Advanced Open Water Card",
    name: {
      en: "Certification",
      de: "Zertifizierung",
      fr: "Certification",
      nl: "Certificering",
    },
  },
  {
    key: "dives",
    label: "Required Dives",
    icon: "check-circle",
    placeholderValue: "5 Adventure Dives",
    name: {
      en: "Required Dives",
      de: "Erforderliche Tauchgänge",
      fr: "Plongées Requises",
      nl: "Vereiste duiken",
    },
  },
];

export function createDefaultDivingCourseFacilities(): CreateDivingCourseFacilityInput[] {
  return DIVING_COURSE_HIGHLIGHT_PRESETS.map((preset, index) => ({
    icon: preset.icon,
    order: index + 1,
    name: { ...preset.name },
    values: { en: "", de: "", fr: "", nl: "" },
  }));
}

