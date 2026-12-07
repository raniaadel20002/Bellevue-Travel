"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface ReviewCardItem {
  id: string | number;
  author: string;
  subtitle?: string;
  comment: string;
  initials: string;
  avatarBg?: string;
  avatarText?: string;
  rate?: number;
}

interface ReviewCardProps {
  review: ReviewCardItem;
  index?: number;
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ReviewCard({ review, index = 0 }: ReviewCardProps) {
  const shouldReduce = useReducedMotion();

  const isYellowAvatar = index % 3 === 2;
  const avatarBg = review.avatarBg || (isYellowAvatar ? "bg-[#FDE61A]" : "bg-[#101C49]");
  const avatarText = review.avatarText || (isYellowAvatar ? "text-[#101C49]" : "text-white");

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
      animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: shouldReduce ? 0 : index * 0.08,
        ease: BRAND_EASE,
      }}
      className="bg-[#EAF0FC] rounded-[20px] p-6 sm:p-7 flex flex-col justify-between min-h-[196px] w-full"
    >
      <div>
        {/* Author Header */}
        <div className="flex items-center gap-3.5 mb-4">
          <div
            className={`w-12 h-12 rounded-full ${avatarBg} ${avatarText} font-sans font-bold text-sm flex items-center justify-center shrink-0 shadow-xs select-none`}
          >
            {review.initials}
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="font-sans font-bold text-[15px] sm:text-base text-[#101C49] leading-snug truncate">
              {review.author}
            </h4>
            {review.subtitle && (
              <p className="font-sans text-xs text-[#5B6580] mt-0.5 truncate">
                {review.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Comment Text */}
        <p className="font-sans text-sm text-[#101C49] leading-relaxed break-words [overflow-wrap:anywhere]">
          {review.comment}
        </p>
      </div>
    </motion.div>
  );
}
