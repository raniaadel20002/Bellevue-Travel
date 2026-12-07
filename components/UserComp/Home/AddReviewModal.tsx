"use client";

import React, { useState } from "react";
import { FiX, FiLoader } from "react-icons/fi";
import { toast } from "sonner";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";
import { useBodyScrollLock } from "@/shared/utils/useBodyScrollLock";
import { useCreateReviewProject } from "@/features/reviews/useReviewsProject";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface AddReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReviewSubmitted?: () => void;
}

export default function AddReviewModal({
  isOpen,
  onClose,
  onReviewSubmitted,
}: AddReviewModalProps) {
  const { dictionary } = useLocale();
  const rm = dictionary.common.reviewModal;

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");

  const createMutation = useCreateReviewProject();


  useModalDismiss({ isOpen, onClose, disabled: createMutation.isPending });
  useBodyScrollLock(isOpen);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !comment.trim()) {
      toast.error(rm.fillRequired);
      return;
    }

    const nameParts = fullName.trim().split(/\s+/);
    const firstName = nameParts[0] || "";
    const lastName = nameParts.slice(1).join(" ") || nameParts[0] || "";

    try {
      await createMutation.mutateAsync({
        firstName,
        lastName,
        email: email.trim(),
        comment: comment.trim(),
        rate: rating,
      });

      toast.success(rm.submitSuccess);
      setFullName("");
      setEmail("");
      setComment("");
      setRating(5);
      onReviewSubmitted?.();
      onClose();
    } catch {
      toast.error(rm.submitError);
    }
  };



  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 overflow-hidden"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 max-w-[500px] w-full shadow-2xl relative border border-black/5 max-h-[92dvh] overflow-y-auto overscroll-contain scrollbar-hide"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={dictionary.common.closeDialog}
              className="w-10 h-10 rounded-full bg-[#F3F4F6] text-[#5B6580] hover:text-[#101C49] flex items-center justify-center absolute top-6 right-6 cursor-pointer transition-colors"
            >
              <FiX className="text-xl" />
            </button>

            {/* Modal Header */}
            <div className="pr-12 mb-6">
              <h3 className="font-sans text-2xl sm:text-[28px] font-bold text-[#101C49] leading-tight">
                {rm.title}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#888888] font-normal mt-1">
                {rm.subtitle}
              </p>
            </div>

            {/* Review Form */}
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Your Full Name */}
              <div>
                <label className="block font-sans text-sm font-bold text-[#101C49] mb-1.5">
                  {rm.fullNameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={rm.fullNamePlaceholder}
                  className="w-full h-[52px] bg-[#F7F8FC] border border-[#E2E8F0] rounded-[16px] px-4 font-sans text-sm text-[#101C49] placeholder:text-gray-400 focus:outline-none focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] transition-colors"
                />
              </div>

              {/* Your E-mail */}
              <div>
                <label className="block font-sans text-sm font-bold text-[#101C49] mb-1.5">
                  {rm.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={rm.emailPlaceholder}
                  className="w-full h-[52px] bg-[#F7F8FC] border border-[#E2E8F0] rounded-[16px] px-4 font-sans text-sm text-[#101C49] placeholder:text-gray-400 focus:outline-none focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] transition-colors"
                />
              </div>

              {/* Rating */}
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
                        aria-label={rm.rateStar.replace("{count}", String(star))}
                        className="cursor-pointer transition-transform hover:scale-110 p-0.5"
                      >
                        <svg
                          className="w-7 h-7 transition-colors"
                          viewBox="0 0 24 24"
                          fill={isSelected ? "#FDE61A" : "none"}
                          stroke="#FDE61A"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Review Details */}
              <div>
                <label className="block font-sans text-sm font-bold text-[#101C49] mb-1.5">
                  {rm.detailsLabel}
                </label>
                <textarea
                  required
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={rm.detailsPlaceholder}
                  className="w-full h-32 bg-[#F7F8FC] border border-[#E2E8F0] rounded-[16px] p-4 font-sans text-sm text-[#101C49] placeholder:text-gray-400 focus:outline-none focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] resize-none transition-colors"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pb-5">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={createMutation.isPending}
                  className="h-[52px] px-8 rounded-[16px] bg-white border border-[#E2E8F0] font-sans text-sm font-bold text-[#101C49] hover:bg-[#F7F8FC] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {rm.cancel}
                </button>
                <button
                  type="submit"
                  disabled={createMutation.isPending}
                  className="h-[52px] flex-1 rounded-[16px] bg-[#1A3399] text-white font-sans text-sm sm:text-base font-bold hover:bg-[#101C49] transition-colors shadow-sm cursor-pointer disabled:opacity-60 inline-flex items-center justify-center gap-2"
                >
                  {createMutation.isPending && (
                    <FiLoader className="w-4 h-4 animate-spin text-[#FDE61A]" />
                  )}
                  <span>{rm.submit}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
