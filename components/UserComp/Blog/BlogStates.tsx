"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FiAlertCircle, FiFileText } from "react-icons/fi";
import { Dictionary } from "@/features/i18n/i18nConfig";

const BRAND_EASE = [0.22, 1, 0.36, 1] as const;

interface LoadingStateProps {
  count?: number;
}

interface ErrorStateProps {
  dict: Dictionary["blog"]["states"];
}

interface EmptyStateProps {
  dict: Dictionary["blog"]["states"];
}

interface EndOfContentProps {
  dict: Dictionary["blog"]["states"];
}

export function LoadingState({ count = 6 }: LoadingStateProps) {
  const reduced = useReducedMotion();

  const skeletonVariant = (i: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduced ? 0.1 : 0.4,
      delay: reduced ? 0 : i * 0.06,
      ease: BRAND_EASE,
    },
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          {...skeletonVariant(i)}
          className="bg-white rounded-[20px] sm:rounded-[24px] overflow-hidden shadow-xs animate-pulse border border-slate-100"
        >
          <div className="w-full aspect-[16/10] bg-slate-200" />
          <div className="p-5 sm:p-6 space-y-3">
            <div className="h-3 bg-slate-200 rounded w-1/3" />
            <div className="h-5 bg-slate-200 rounded w-full" />
            <div className="h-5 bg-slate-200 rounded w-4/5" />
            <div className="h-3.5 bg-slate-100 rounded w-full" />
            <div className="h-3.5 bg-slate-100 rounded w-3/4" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function ErrorState({ dict }: ErrorStateProps) {
  const reduced = useReducedMotion();

  const containerVariant = {
    initial: { opacity: 0, y: reduced ? 0 : 22 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduced ? 0.15 : 0.5,
      ease: BRAND_EASE,
    },
  };

  return (
    <motion.div
      {...containerVariant}
      className="text-center py-16 bg-white rounded-3xl border border-red-100 shadow-sm p-8 max-w-xl mx-auto"
    >
      <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
        <FiAlertCircle className="w-8 h-8" />
      </div>
      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#101C49] mb-2">
        {dict.errorTitle}
      </h3>
      <p className="font-sans text-xs sm:text-sm text-[#5B6580]">
        {dict.errorDescription}
      </p>
    </motion.div>
  );
}

export function EmptyState({ dict }: EmptyStateProps) {
  const reduced = useReducedMotion();

  const containerVariant = {
    initial: { opacity: 0, y: reduced ? 0 : 22 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduced ? 0.15 : 0.5,
      ease: BRAND_EASE,
    },
  };

  return (
    <motion.div
      {...containerVariant}
      className="text-center py-16 bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8 max-w-xl mx-auto"
    >
      <div className="w-16 h-16 rounded-2xl bg-[#101C49]/5 text-[#101C49] flex items-center justify-center mx-auto mb-4">
        <FiFileText className="w-8 h-8" />
      </div>
      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#101C49] mb-2">
        {dict.emptyTitle}
      </h3>
      <p className="font-sans text-xs sm:text-sm text-[#5B6580]">
        {dict.emptyDescription}
      </p>
    </motion.div>
  );
}

export function EndOfContent({ dict }: EndOfContentProps) {
  return (
    <div className="mt-12 text-center pt-8 border-t border-slate-200/80 max-w-xl mx-auto">
      <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#101C49] mb-1">
        {dict.endOfStoriesTitle}
      </h3>
      <p className="font-sans text-xs sm:text-sm text-[#5B6580]">
        {dict.endOfStoriesDescription}
      </p>
    </div>
  );
}
