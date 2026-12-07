"use client";

import { FiStar, FiArrowRight } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

const DEFAULT_BREAKDOWN = [
  { star: 5, percent: 86 },
  { star: 4, percent: 10 },
  { star: 3, percent: 3 },
  { star: 2, percent: 1 },
  { star: 1, percent: 0 },
];

interface ReviewRatingCardProps {
  onWriteReview: () => void;
  averageRating?: number;
  totalReviews?: number;
  breakdown?: { star: number; percent: number }[];
}

export default function ReviewRatingCard({
  onWriteReview,
  averageRating = 4.9,
  totalReviews,
  breakdown = DEFAULT_BREAKDOWN,
}: ReviewRatingCardProps) {
  const { dictionary } = useLocale();
  const rm = dictionary.common.reviewModal;
  const formattedRating = averageRating.toFixed(1);

  return (
    <div className="bg-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 shadow-sm border border-black/5 flex flex-col justify-between">
      <div>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="font-sans text-5xl sm:text-6xl font-bold text-[#101C49] leading-none">
            {formattedRating}
          </span>
          <span className="font-sans text-2xl font-normal text-[#101C49]/50">
            / 5
          </span>
        </div>

        {/* Gold Stars */}
        <div className="flex items-center gap-1.5 mb-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <FiStar key={s} className="text-lg fill-[#FDE61A] text-[#FDE61A]" />
          ))}
        </div>

        <p className="font-sans text-xs text-[#101C49]/70 font-medium mb-6">
          {totalReviews !== undefined
            ? totalReviews === 1
              ? rm.basedOnOneReview
              : rm.basedOnReviews.replace("{count}", String(totalReviews))
            : rm.basedOnDefault}
        </p>

        <div className="w-full h-px bg-black/5 mb-6" />

        {/* Rating Bars */}
        <div className="space-y-3">
          {breakdown.map((item) => (
            <div
              key={item.star}
              className="flex items-center gap-2.5 font-sans text-xs"
            >
              <span className="font-semibold text-[#101C49] flex items-center gap-1 w-7 shrink-0 text-xs">
                <span>{item.star}</span>
                <FiStar className="w-2.5 h-2.5 fill-[#FDE61A] text-[#FDE61A]" />
              </span>
              <div className="flex-1 h-2 bg-[#D1D5DB]/50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#FDE61A] rounded-full transition-all duration-500"
                  style={{ width: `${item.percent}%` }}
                />
              </div>
              <span className="text-[#708A93] font-medium w-8 text-right shrink-0">
                {item.percent}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Write a Review Button */}
      <button
        type="button"
        onClick={onWriteReview}
        className="w-full h-[52px] bg-[#101C49] hover:bg-[#024f68] text-white rounded-full font-sans font-bold text-sm sm:text-base transition-colors shadow-sm flex items-center justify-center gap-2 mt-6 sm:mt-8 cursor-pointer"
      >
        <span>{rm.title}</span>
        <FiArrowRight className="text-base" />
      </button>
    </div>
  );
}
