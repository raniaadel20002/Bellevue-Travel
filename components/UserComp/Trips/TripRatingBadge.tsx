"use client";

import { FaStar } from "react-icons/fa";
import { useTripReviewSummary } from "@/features/trips/useTripReviewSummary";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface TripRatingBadgeProps {
  tripId: number;
}

export default function TripRatingBadge({ tripId }: TripRatingBadgeProps) {
  const { dictionary } = useLocale();
  const { rating, count, isLoading } = useTripReviewSummary(tripId);

  const t = dictionary.tripsPage?.card;
  const noReviewsText = t?.noReviewsYet || "No reviews yet";
  const reviewLabel =
    count === 1
      ? t?.reviewsSingular || "Review"
      : t?.reviewsPlural || "Reviews";

  if (isLoading) {
    return (
      <span className="flex items-center gap-1.5 animate-pulse whitespace-nowrap shrink-0">
        <span className="w-3.5 h-3.5 bg-gray-200 rounded-full shrink-0" />
        <span className="w-12 h-3.5 bg-gray-200 rounded-sm" />
      </span>
    );
  }

  if (count === 0) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-[#888888] font-medium whitespace-nowrap shrink-0">
        <FaStar className="w-3.5 h-3.5 text-slate-300 shrink-0" />
        <span>{noReviewsText}</span>
      </span>
    );
  }

  return (
    <span className="flex items-center gap-1 font-sans whitespace-nowrap shrink-0 text-xs">
      <FaStar className="w-3.5 h-3.5 text-[#FDE61A] shrink-0" />
      <span className="font-bold text-[#20283A] leading-none">
        {rating}
      </span>
      <span className="text-[#5B6B73] font-normal leading-none whitespace-nowrap">
        ({count} {reviewLabel})
      </span>
    </span>
  );
}
