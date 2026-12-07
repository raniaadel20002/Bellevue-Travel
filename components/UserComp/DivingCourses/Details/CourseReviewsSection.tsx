"use client";

import React, { useState } from "react";
import {
  FiStar,
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiMessageSquare,
} from "react-icons/fi";
import {
  useDivingCourseReviewsAverageQuery,
  useDivingCourseReviewsQuery,
} from "@/features/divingCourses/useDivingCourseReviews";
import CourseReviewModal from "./CourseReviewModal";

interface CourseReviewsSectionProps {
  courseId: string;
  t: {
    reviewsHeading: string;
    reviewsSubtitle?: string;
    basedOn: string;
    writeReview: string;
    noReviewsYet: string;
    beFirstReview: string;
    writeFirstReview: string;
    reviewModalTitle: string;
    reviewModalSubtitle: string;
    yourRating: string;
    fullName: string;
    email: string;
    phone: string;
    yourComment: string;
    commentPlaceholder: string;
    submitReview: string;
    submitting: string;
    reviewSuccessMessage: string;
    errorMessage: string;
  };
}

export default function CourseReviewsSection({
  courseId,
  t,
}: CourseReviewsSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [page, setPage] = useState(1);

  const { data: averageData } = useDivingCourseReviewsAverageQuery(courseId);
  const { data: reviewsData } = useDivingCourseReviewsQuery(courseId, {
    pageNumber: page,
    pageSize: 3,
  });

  const reviews = reviewsData?.data || [];
  const totalReviews = averageData?.totalReviews ?? reviewsData?.totalCount ?? 0;
  const avgRating =
    averageData?.averageRating && averageData.averageRating > 0
      ? averageData.averageRating
      : 0;

  // Distribution calculations
  const dist = averageData?.ratingDistribution || {};
  const getPercent = (star: number) => {
    if (!totalReviews) return 0;
    const count = (dist as Record<string, number>)[String(star)] ?? 0;
    return Math.round((count / totalReviews) * 100);
  };

  const featuredReview = reviews[0];
  const gridReviews = reviews.slice(1, 3);

  return (
    <section className="mt-12 sm:mt-16">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#101C49]">
            {t.reviewsHeading}
          </h2>
          {t.reviewsSubtitle && (
            <p className="font-sans text-xs sm:text-sm text-[#5B6580] mt-1">
              {t.reviewsSubtitle}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-white border border-[#DCE5F9] hover:border-[#101C49] text-[#101C49] font-semibold text-xs shadow-2xs transition-colors cursor-pointer"
        >
          {t.writeReview}
        </button>
      </div>

      <div className="space-y-6">
        {/* Rating Overview Card */}
        <div className="bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 shadow-[0_4px_20px_rgba(16,28,73,0.04)] border border-[#DCE5F9] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-3 rounded-[20px] bg-[#EEF2FC] border border-[#DCE5F9] p-6 text-center">
            <p className="font-heading text-4xl sm:text-5xl font-extrabold text-[#101C49]">
              {avgRating.toFixed(1)}
            </p>
            <div className="flex items-center justify-center gap-1 mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <FiStar
                  key={star}
                  className="w-4 h-4 fill-[#FDE61A] text-[#FDE61A]"
                />
              ))}
            </div>
            <p className="font-sans text-xs text-[#5B6580] mt-2">
              {t.basedOn.replace("{count}", String(totalReviews || 0))}
            </p>
          </div>

          <div className="lg:col-span-9 space-y-2.5">
            {[5, 4, 3, 2, 1].map((star) => {
              const pct = getPercent(star);
              const rawCount = (dist as Record<string, number>)[String(star)] ?? 0;
              return (
                <div key={star} className="flex items-center gap-3 text-xs">
                  <span className="font-bold text-[#101C49] w-4">{star}</span>
                  <div className="flex-1 h-2 rounded-full bg-[#EAF0FC] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#101C49]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-[#5B6580] text-[11px] w-10 text-right">
                    {totalReviews > 0 ? rawCount : `${pct}%`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reviews Cards */}
        <div>
          {reviews.length === 0 ? (
            <div className="bg-white rounded-[24px] p-8 sm:p-10 text-center border border-[#DCE5F9] shadow-[0_4px_20px_rgba(16,28,73,0.04)] space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#EAF0FC] text-[#101C49] mx-auto flex items-center justify-center">
                <FiMessageSquare className="w-6 h-6 text-[#101C49]" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#101C49]">
                {t.noReviewsYet}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#5B6580] max-w-md mx-auto">
                {t.beFirstReview}
              </p>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#101C49] hover:bg-[#1A3399] text-white font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                <span>{t.writeFirstReview}</span>
                <FiArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[featuredReview, ...gridReviews]
                  .filter(Boolean)
                  .map((rev, idx) => {
                    const avatarCls =
                      idx % 3 === 2
                        ? "bg-[#FDE61A] text-[#101C49]"
                        : idx % 3 === 1
                          ? "bg-[#101C49] text-white"
                          : "bg-[#1A3399] text-white";
                    return (
                    <div
                      key={rev!.id}
                      className="bg-[#F0F4FC] rounded-[20px] p-5 border border-[#DCE5F9] flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${avatarCls}`}>
                            {(rev!.name || "D").slice(0, 2).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#101C49] truncate">
                              {rev!.name}
                            </p>
                            {rev!.reviewDate && (
                              <p className="text-[11px] text-[#5B6580]">
                                {new Date(rev!.reviewDate).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        </div>
                        <p className="font-sans text-xs text-[#5B6580] leading-relaxed break-words [overflow-wrap:anywhere]">
                          {rev!.comment}
                        </p>
                      </div>
                    </div>
                    );
                  })}
              </div>

              {totalReviews > 3 && (
                <div className="flex items-center justify-between pt-5">
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="w-9 h-9 rounded-full border border-[#DCE5F9] hover:border-[#101C49] disabled:opacity-40 flex items-center justify-center text-[#101C49] transition-colors cursor-pointer"
                  >
                    <FiChevronLeft className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {Array.from({
                      length: Math.min(5, Math.ceil(totalReviews / 3)),
                    }).map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-2 rounded-full transition-all ${idx + 1 === page
                          ? "w-5 bg-[#101C49]"
                          : "w-2 bg-[#DCE5F9]"
                          }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setPage((p) => p + 1)}
                    disabled={page >= Math.ceil(totalReviews / 3)}
                    className="w-9 h-9 rounded-full bg-[#101C49] text-white disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <FiChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Review Submission Modal */}
      <CourseReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        courseId={courseId}
        labels={t}
      />
    </section>
  );
}
