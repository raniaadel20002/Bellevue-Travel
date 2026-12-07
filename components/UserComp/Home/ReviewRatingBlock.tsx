"use client";

import React from "react";
import { useLocale } from "@/shared/providers/LocaleProvider";

export interface StarBreakdownItem {
  star: number;
  count: number;
  percent: number;
}

interface ReviewRatingBlockProps {
  averageRating?: number;
  totalReviews?: number;
  basedOnLabel?: string;
  breakdown?: StarBreakdownItem[];
}

const EMPTY_BREAKDOWN: StarBreakdownItem[] = [
  { star: 5, count: 0, percent: 0 },
  { star: 4, count: 0, percent: 0 },
  { star: 3, count: 0, percent: 0 },
  { star: 2, count: 0, percent: 0 },
  { star: 1, count: 0, percent: 0 },
];

export default function ReviewRatingBlock({
  averageRating = 0,
  totalReviews = 0,
  basedOnLabel,
  breakdown = EMPTY_BREAKDOWN,
}: ReviewRatingBlockProps) {
  const { dictionary } = useLocale();
  const resolvedBasedOn = basedOnLabel ?? dictionary.common.reviewModal.basedOnZero;
  const formattedScore = averageRating.toFixed(1);
  const filledStars = totalReviews > 0 ? Math.round(averageRating) : 0;

  return (
    <div className="flex flex-col lg:flex-row items-stretch gap-6 sm:gap-8 lg:gap-10 xl:gap-12 w-full mb-8 lg:mb-10">
      {/* Left: Score Card */}
      <div className="w-full lg:w-[375px] shrink-0 bg-[#EAF0FC] rounded-[20px] p-6 sm:p-8 flex flex-col items-center justify-center text-center">
        <span className="font-sans text-5xl sm:text-6xl lg:text-[64px] font-bold text-[#101C49] leading-none mb-3 tracking-tight">
          {formattedScore}
        </span>

        {/* Stars */}
        <div className="flex items-center gap-1.5 sm:gap-2 mb-3.5">
          {[1, 2, 3, 4, 5].map((s) => (
            <svg
              key={s}
              className={`w-5 h-5 sm:w-6 sm:h-6 ${
                s <= filledStars
                  ? "fill-[#FDE61A] text-[#FDE61A]"
                  : "fill-slate-200 text-slate-200"
              }`}
              viewBox="0 0 24 24"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          ))}
        </div>

        <p className="font-sans text-xs sm:text-sm font-semibold text-[#5B6580]">
          {resolvedBasedOn}
        </p>
      </div>

      {/* Right: 5 Horizontal Rating Bars */}
      <div className="flex-1 w-full flex flex-col justify-between py-1 lg:py-2 space-y-3.5 lg:space-y-0">
        {breakdown.map((row) => (
          <div
            key={row.star}
            className="flex items-center font-sans text-sm w-full"
          >
            <span className="font-bold text-sm text-[#101C49] w-4 shrink-0 text-left">
              {row.star}
            </span>

            <div className="flex-1 h-[10px] bg-[#DCE5F9] rounded-full overflow-hidden mx-3 sm:mx-4">
              <div
                className="h-full bg-[#1A3399] rounded-full transition-all duration-500"
                style={{
                  width: `${
                    row.percent > 0 ? Math.min(100, Math.max(2, row.percent)) : 0
                  }%`,
                }}
              />
            </div>

            <span className="text-xs sm:text-sm font-medium text-[#101C49] w-12 sm:w-14 text-right shrink-0">
              {row.count.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
