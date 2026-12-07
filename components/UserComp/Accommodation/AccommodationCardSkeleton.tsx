"use client";

import { motion, useReducedMotion } from "framer-motion";

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface AccommodationCardSkeletonProps {
  index?: number;
}

export default function AccommodationCardSkeleton({
  index = 0,
}: AccommodationCardSkeletonProps) {
  const shouldReduce = useReducedMotion();

  const skeletonVariant = {
    initial: { opacity: 0, y: shouldReduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduce ? 0.1 : 0.4,
      delay: shouldReduce ? 0 : index * 0.06,
      ease: BRAND_EASE,
    },
  };

  return (
    <motion.div
      {...skeletonVariant}
      className="bg-white rounded-[28px] sm:rounded-[32px] p-5 sm:p-6 shadow-sm border border-slate-100 animate-pulse flex flex-col justify-between"
    >
      <div>
        {/* Cover Skeleton */}
        <div className="w-full aspect-[16/10] bg-slate-200 rounded-[18px] sm:rounded-[20px] mb-4 sm:mb-5" />

        {/* Content Skeleton */}
        <div className="space-y-3">
          <div className="h-4 bg-slate-200 rounded-full w-28" />
          <div className="h-6 bg-slate-200 rounded w-4/5" />
          <div className="h-4 bg-slate-200 rounded w-1/2 mb-6" />
        </div>
      </div>

      {/* Button Skeleton */}
      <div className="pt-4">
        <div className="h-12 bg-slate-200 rounded-[14px] sm:rounded-[16px] w-full" />
      </div>
    </motion.div>
  );
}
