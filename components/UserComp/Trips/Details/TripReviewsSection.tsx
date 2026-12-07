"use client";

import React, { useState, useMemo } from "react";
import {
  FiStar,
  FiMessageSquare,
  FiArrowLeft,
  FiArrowRight,
} from "react-icons/fi";
import { TripReviewItem } from "@/models/review";
import { Dictionary } from "@/features/i18n/i18nConfig";
import { TripReviewModal } from "./TripReviewModal";

interface TripReviewsSectionProps {
  tripId: number;
  tripTitle?: string;
  averageRating?: number;
  totalReviews?: number;
  reviews?: TripReviewItem[];
  isLoading?: boolean;
  dict: Dictionary["tripDetails"];
}

function getInitials(firstName?: string, lastName?: string): string {
  const f = (firstName || "").trim()[0] || "";
  const l = (lastName || "").trim()[0] || "";
  return (f + l).toUpperCase() || "TR";
}

export const TripReviewsSection: React.FC<TripReviewsSectionProps> = ({
  tripId,
  tripTitle,
  averageRating = 0,
  totalReviews = 0,
  reviews = [],
  dict,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const d = dict as unknown as Record<string, string>;

  const displayRating = averageRating > 0 ? averageRating.toFixed(1) : "0.0";
  const displayTotal = totalReviews > 0 ? totalReviews : reviews.length;

  const distribution = useMemo(() => {
    const counts = [0, 0, 0, 0, 0];
    reviews.forEach((r) => {
      const idx = Math.max(1, Math.min(5, Math.round(r.rate || 5))) - 1;
      counts[idx]++;
    });
    const total = reviews.length;
    return [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: counts[star - 1],
      pct: total > 0 ? Math.round((counts[star - 1] / total) * 100) : 0,
    }));
  }, [reviews]);

  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(reviews.length / pageSize));
  const visibleReviews = reviews.slice(
    pageIndex * pageSize,
    pageIndex * pageSize + pageSize
  );

  return (
    <section className="mt-16 sm:mt-20 font-sans">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#101C49]">
            {dict.reviews}
          </h2>
          <p className="text-xs sm:text-sm text-[#5B6580] mt-1">
            {d.reviewsSubtitle ||
              "Verified feedback from travellers who joined our trips and courses."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="self-start sm:self-auto px-5 py-2.5 rounded-xl bg-white border border-slate-200/90 text-[#101C49] font-bold text-xs hover:border-[#1A3399] hover:text-[#1A3399] transition-colors cursor-pointer shadow-2xs"
        >
          {dict.writeReview}
        </button>
      </div>

      {/* Rating Summary Card */}
      <div className="bg-white rounded-[24px] p-6 sm:p-8 border border-slate-200/70 shadow-[0px_4px_20px_rgba(16,28,73,0.04)] mb-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Big Score Box */}
          <div className="md:col-span-4 bg-[#EEF2FC] rounded-2xl p-6 text-center space-y-2 border border-[#DCE5F9]">
            <div className="text-4xl sm:text-5xl font-bold text-[#101C49]">
              {displayRating}
            </div>
            <div className="flex items-center justify-center gap-1 text-[#FDE61A]">
              {[1, 2, 3, 4, 5].map((s) => (
                <FiStar
                  key={s}
                  className={`w-4 h-4 ${
                    displayTotal > 0 && s <= Math.round(Number(displayRating))
                      ? "fill-[#FDE61A]"
                      : "text-slate-200"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-[#5B6580]">
              {dict.basedOnReviews} ({displayTotal})
            </p>
          </div>

          {/* Distribution Bars */}
          <div className="md:col-span-8 space-y-2.5">
            {distribution.map((item) => (
              <div key={item.star} className="flex items-center gap-3 text-xs">
                <span className="w-4 text-[#101C49] font-bold text-right shrink-0">
                  {item.star}
                </span>
                <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-[#1A3399] rounded-full transition-all duration-500"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
                <span className="w-10 text-right text-[#5B6580] text-[11px] shrink-0">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Review Cards Grid */}
      {visibleReviews.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {visibleReviews.map((rev, idx) => {
              const avatarCls =
                idx % 3 === 2
                  ? "bg-[#FDE61A] text-[#101C49]"
                  : idx % 3 === 1
                    ? "bg-[#101C49] text-white"
                    : "bg-[#1A3399] text-white";
              return (
              <div
                key={rev.id}
                className="bg-[#F0F4FC] rounded-[20px] p-5 sm:p-6 border border-[#DCE5F9] space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${avatarCls}`}>
                    {getInitials(rev.firstName, rev.lastName)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-[#101C49] truncate">
                      {rev.firstName} {rev.lastName}
                    </div>
                    <div className="text-[11px] text-[#5B6580] truncate">
                      {rev.createdAt
                        ? new Date(rev.createdAt).toLocaleDateString()
                        : "Verified Traveler"}
                    </div>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#5B6580] leading-relaxed break-words [overflow-wrap:anywhere]">
                  {rev.comment}
                </p>
              </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
                disabled={pageIndex === 0}
                aria-label="Previous reviews"
                className="w-9 h-9 rounded-full bg-white border border-slate-200 text-[#101C49] flex items-center justify-center disabled:opacity-40 cursor-pointer"
              >
                <FiArrowLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPageIndex(idx)}
                    aria-label={`Reviews page ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      pageIndex === idx
                        ? "w-6 bg-[#1A3399]"
                        : "w-2 bg-slate-300"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setPageIndex((p) => Math.min(totalPages - 1, p + 1))
                }
                disabled={pageIndex >= totalPages - 1}
                aria-label="Next reviews"
                className="w-9 h-9 rounded-full bg-[#1A3399] text-white flex items-center justify-center disabled:opacity-40 cursor-pointer"
              >
                <FiArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="bg-white rounded-[24px] p-8 border border-slate-200/70 text-center space-y-3">
          <FiMessageSquare className="text-3xl text-[#1A3399] mx-auto" />
          <h3 className="font-heading text-xl font-bold text-[#101C49]">
            {dict.noReviewsYet}
          </h3>
          <p className="text-xs text-[#5B6580] max-w-sm mx-auto">
            {dict.beFirstReview}
          </p>
        </div>
      )}

      {/* Review Modal */}
      <TripReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        tripId={tripId}
        tripTitle={tripTitle}
        dict={dict}
      />
    </section>
  );
};

export default TripReviewsSection;
