"use client";

import React, { useState } from "react";
import { FiX, FiLoader } from "react-icons/fi";
import { toast } from "sonner";
import { useCreateDivingCourseReviewMutation } from "@/features/divingCourses/useDivingCourseReviews";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";
import { useBodyScrollLock } from "@/shared/utils/useBodyScrollLock";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface CourseReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseId: string;
  labels: {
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

export default function CourseReviewModal({
  isOpen,
  onClose,
  courseId,
  labels,
}: CourseReviewModalProps) {
  const { dictionary } = useLocale();
  const rm = dictionary.common.reviewModal;
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");

  const createReviewMutation = useCreateDivingCourseReviewMutation(courseId);

  useModalDismiss({ isOpen, onClose, disabled: createReviewMutation.isPending });
  useBodyScrollLock(isOpen);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !comment.trim()) {
      toast.error(labels.errorMessage);
      return;
    }

    createReviewMutation.mutate(
      {
        name: name.trim(),
        email: email.trim(),
        comment: comment.trim(),
        rating,
      },
      {
        onSuccess: () => {
          toast.success(labels.reviewSuccessMessage);
          setName("");
          setEmail("");
          setComment("");
          setRating(5);
          onClose();
        },
      }
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs overflow-hidden font-sans"
    >
      <div className="relative w-full max-w-[500px] bg-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 shadow-2xl border border-black/5 max-h-[92dvh] overflow-y-auto overscroll-contain scrollbar-hide">
        <button
          type="button"
          onClick={onClose}
          aria-label={dictionary.common.closeDialog}
          className="w-10 h-10 rounded-full bg-[#F3F4F6] text-[#5B6580] hover:text-[#101C49] flex items-center justify-center absolute top-6 right-6 cursor-pointer transition-colors"
        >
          <FiX className="text-xl" />
        </button>

        <div className="pr-12 mb-6">
          <h3 className="font-sans text-2xl sm:text-[28px] font-bold text-[#101C49] leading-tight">
            {rm.title}
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[#888888] font-normal mt-1">
            {rm.subtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          <div>
            <label className="block font-sans text-sm font-bold text-[#101C49] mb-1.5">
              {rm.fullNameLabel}
            </label>
            <input
              type="text"
              placeholder={rm.fullNamePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-[52px] bg-[#F7F8FC] border border-[#E2E8F0] rounded-[16px] px-4 font-sans text-sm text-[#101C49] placeholder:text-gray-400 focus:outline-none focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] transition-colors"
              required
            />
          </div>

          <div>
            <label className="block font-sans text-sm font-bold text-[#101C49] mb-1.5">
              {rm.emailLabel}
            </label>
            <input
              type="email"
              placeholder={rm.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-[52px] bg-[#F7F8FC] border border-[#E2E8F0] rounded-[16px] px-4 font-sans text-sm text-[#101C49] placeholder:text-gray-400 focus:outline-none focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] transition-colors"
              required
            />
          </div>

          <div>
            <label className="block font-sans text-sm font-bold text-[#101C49] mb-1.5">
              {rm.ratingLabel}
            </label>
            <div className="flex items-center gap-2 pt-0.5">
              {[1, 2, 3, 4, 5].map((star) => {
                const isSelected = star <= (hoverRating || rating);
                return (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-0.5 focus:outline-none transition-transform hover:scale-110 cursor-pointer"
                    aria-label={rm.rateStar.replace("{count}", String(star))}
                  >
                    <svg
                      className={`w-7 h-7 transition-colors ${
                        isSelected
                          ? "text-[#FDE61A] fill-[#FDE61A]"
                          : "text-[#FDE61A] fill-transparent"
                      }`}
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                      />
                    </svg>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block font-sans text-sm font-bold text-[#101C49] mb-1.5">
              {rm.detailsLabel}
            </label>
            <textarea
              rows={4}
              placeholder={rm.detailsPlaceholder}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full h-[120px] bg-[#F7F8FC] border border-[#E2E8F0] rounded-[16px] p-4 font-sans text-sm text-[#101C49] placeholder:text-gray-400 focus:outline-none focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] transition-colors resize-none"
              required
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={createReviewMutation.isPending}
              className="px-6 py-3.5 rounded-[16px] border border-[#E2E8F0] bg-white hover:bg-slate-50 text-[#101C49] font-sans font-bold text-sm transition-colors cursor-pointer"
            >
              {rm.cancel}
            </button>
            <button
              type="submit"
              disabled={createReviewMutation.isPending}
              className="flex-1 py-3.5 px-6 rounded-[16px] bg-[#1A3399] hover:bg-[#101C49] text-white font-sans font-bold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {createReviewMutation.isPending && (
                <FiLoader className="w-4 h-4 animate-spin" />
              )}
              <span>{rm.submit}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
