"use client";

import React, { useState } from "react";
import { FiArrowRight, FiArrowLeft, FiMessageSquare } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import AddReviewModal from "./AddReviewModal";
import ReviewCard, { ReviewCardItem } from "./ReviewCard";
import ReviewRatingBlock, { StarBreakdownItem } from "./ReviewRatingBlock";
import { useReviewsProjectList } from "@/features/reviews/useReviewsProject";
import { ReviewProjectItem } from "@/models/reviewsProject";

export default function ReviewsSection() {
  const { locale, dictionary: dict } = useLocale();
  const [slideIndex, setSlideIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data, isLoading, isError, refetch } = useReviewsProjectList({
    pageNumber: 1,
    pageSize: 30,
  });

  const apiReviews: ReviewProjectItem[] = data?.data ?? [];

  const allReviewItems: ReviewCardItem[] = apiReviews.map((r, i) => ({
    id: r.id,
    author: `${r.firstName} ${r.lastName}`.trim() || "Verified Traveler",
    subtitle: r.createdAt
      ? new Date(r.createdAt).toLocaleDateString(locale, {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "Verified Journey",
    comment: r.comment,
    initials:
      `${r.firstName?.[0] || ""}${r.lastName?.[0] || ""}`.toUpperCase() ||
      "VT",
    avatarBg: i % 3 === 2 ? "bg-[#FDE61A]" : "bg-[#101C49]",
    avatarText: i % 3 === 2 ? "text-[#101C49]" : "text-white",
    rate: r.rate || 5,
  }));

  const slides: ReviewCardItem[][] = [];
  for (let i = 0; i < allReviewItems.length; i += 3) {
    slides.push(allReviewItems.slice(i, i + 3));
  }
  const activeSlideIndex = slides.length > 0 ? slideIndex % slides.length : 0;
  const currentCards = slides[activeSlideIndex] ?? [];

  const totalReviewsCount = apiReviews.length;
  const averageRating =
    totalReviewsCount > 0
      ? apiReviews.reduce((sum, r) => sum + (r.rate || 5), 0) /
        totalReviewsCount
      : 0;

  const breakdown: StarBreakdownItem[] = [5, 4, 3, 2, 1].map((star) => {
    const count = apiReviews.filter(
      (r) => Math.round(r.rate || 5) === star
    ).length;
    const percent =
      totalReviewsCount > 0 ? Math.round((count / totalReviewsCount) * 100) : 0;
    return { star, count, percent };
  });

  const handlePrev = () => {
    if (slides.length <= 1) return;
    setSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (slides.length <= 1) return;
    setSlideIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const rDict = dict?.homePage?.reviews;

  return (
    <section
      id="reviews"
      className="relative w-full bg-[#F7F8FC] py-12 sm:py-16 lg:py-20 font-sans overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10 lg:mb-12">
          <div>
            <h2 className="font-heading italic text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#101C49] tracking-tight leading-tight">
              {rDict?.heading || "Reviews"}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#5B6580] mt-1.5 max-w-xl">
              {rDict?.divider ||
                "Verified feedback from travellers who joined our trips and courses."}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="hidden sm:inline-flex items-center justify-center px-6 py-3 rounded-[14px] bg-white border border-[#D1D5DB] hover:border-[#101C49] text-[#101C49] font-sans font-bold text-sm shadow-xs transition-colors cursor-pointer shrink-0"
          >
            {rDict?.writeReview || "Write a Review"}
          </button>
        </div>

        {/* Rating Breakdown & Score Card */}
        <ReviewRatingBlock
          averageRating={averageRating}
          totalReviews={totalReviewsCount}
          basedOnLabel={(rDict?.basedOn || "Based on {{count}} reviews").replace(
            "{{count}}",
            totalReviewsCount.toLocaleString()
          )}
          breakdown={breakdown}
        />

        {/* Mobile Write a Review Button */}
        <div className="block sm:hidden text-center my-6">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="w-full max-w-[200px] h-[48px] rounded-[14px] bg-white border-[1.5px] border-[#D5DEF3] text-[#101C49] font-sans font-bold text-sm shadow-xs flex items-center justify-center mx-auto cursor-pointer"
          >
            {rDict?.writeReview || "Write a Review"}
          </button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8 lg:mb-10 animate-pulse">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-[#EAF0FC]/60 rounded-[20px] p-6 sm:p-7 min-h-[196px]"
              />
            ))}
          </div>
        )}

        {/* Error or Empty State */}
        {!isLoading && (isError || currentCards.length === 0) && (
          <div className="bg-white rounded-[20px] p-8 sm:p-10 text-center border border-slate-200/70 mb-8 space-y-2">
            <FiMessageSquare className="w-8 h-8 text-[#1A3399] mx-auto" />
            <p className="font-heading text-xl font-bold text-[#101C49]">
              {isError
                ? "Unable to load reviews right now"
                : "No reviews yet"}
            </p>
            <p className="text-xs sm:text-sm text-[#5B6580]">
              {isError
                ? "Please try again in a moment."
                : "Be the first traveler to share your experience with Bellevue Travel."}
            </p>
            {isError && (
              <button
                type="button"
                onClick={() => refetch()}
                className="mt-2 px-5 py-2 rounded-full bg-[#1A3399] text-white text-xs font-semibold cursor-pointer"
              >
                Retry
              </button>
            )}
          </div>
        )}

        {/* Review Cards Grid */}
        {!isLoading && !isError && currentCards.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-5 mb-8 lg:mb-10">
              {currentCards.map((review, idx) => (
                <ReviewCard key={review.id} review={review} index={idx} />
              ))}
            </div>

            {slides.length > 1 && (
              <div className="flex items-center justify-between w-full">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={rDict?.previousReviews || "Previous reviews"}
                  className="w-12 h-12 rounded-full border border-[#101C49] text-[#101C49] flex items-center justify-center hover:bg-[#101C49]/5 transition-colors cursor-pointer select-none"
                >
                  <FiArrowLeft className="text-lg" />
                </button>

                <div className="flex items-center gap-2">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`transition-all duration-300 rounded-full cursor-pointer ${
                        activeSlideIndex === idx
                          ? "w-7 h-2 bg-[#101C49]"
                          : "w-2 h-2 bg-[#DCE5F9] hover:bg-[#101C49]/40"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={rDict?.nextReviews || "Next reviews"}
                  className="w-12 h-12 rounded-full bg-[#101C49] text-white flex items-center justify-center hover:bg-[#1A3399] transition-colors shadow-sm cursor-pointer select-none"
                >
                  <FiArrowRight className="text-lg" />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Write a Review Modal */}
      <AddReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onReviewSubmitted={() => setSlideIndex(0)}
      />
    </section>
  );
}
