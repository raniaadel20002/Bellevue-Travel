"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiLoader } from "react-icons/fi";
import { useCreateTripReview } from "@/features/reviews/useTripReviews";
import { Dictionary } from "@/features/i18n/i18nConfig";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useModalDismiss } from "@/shared/utils/useModalDismiss";
import { useBodyScrollLock } from "@/shared/utils/useBodyScrollLock";
import { toast } from "sonner";

interface TripReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  tripId: number;
  tripTitle?: string;
  dict: Dictionary["tripDetails"];
}

export const TripReviewModal: React.FC<TripReviewModalProps> = ({
  isOpen,
  onClose,
  tripId,
  dict,
}) => {
  const { dictionary } = useLocale();
  const rm = dictionary.common.reviewModal;
  const createMutation = useCreateTripReview();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [rate, setRate] = useState<number>(0);
  const [hoveredRate, setHoveredRate] = useState<number>(0);
  const [comment, setComment] = useState("");

  useModalDismiss({ isOpen, onClose, disabled: createMutation.isPending });
  useBodyScrollLock(isOpen);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !email.trim() || !comment.trim()) {
      toast.error(dict.fillRequiredFields);
      return;
    }

    const nameParts = fullName.trim().split(/\s+/);
    const firstName = nameParts[0] || "";
    const lastName = nameParts.slice(1).join(" ") || nameParts[0] || "";

    try {
      await createMutation.mutateAsync({
        tripId,
        firstName,
        lastName,
        email: email.trim(),
        comment: comment.trim(),
        rate,
      });

      toast.success(dict.reviewSuccess);
      setFullName("");
      setEmail("");
      setComment("");
      setRate(0);
      onClose();
      onClose();
    } catch {
      toast.error(dict.reviewError);
    }
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs font-sans overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.22 }}
          className="relative w-full max-w-[500px] bg-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 shadow-2xl border border-black/5 max-h-[92dvh] overflow-y-auto overscroll-contain scrollbar-hide"
        >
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
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={rm.fullNamePlaceholder}
                className="w-full h-[52px] bg-[#F7F8FC] border border-[#E2E8F0] rounded-[16px] px-4 font-sans text-sm text-[#101C49] placeholder:text-gray-400 focus:outline-none focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] transition-colors"
              />
            </div>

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

            <div>
              <label className="block font-sans text-sm font-bold text-[#101C49] mb-1.5">
                {rm.ratingLabel}
              </label>
              <div className="flex items-center gap-2 pt-0.5">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isSelected = star <= (hoveredRate || rate);
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRate(star)}
                      onMouseEnter={() => setHoveredRate(star)}
                      onMouseLeave={() => setHoveredRate(0)}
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
                required
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={rm.detailsPlaceholder}
                className="w-full h-[120px] bg-[#F7F8FC] border border-[#E2E8F0] rounded-[16px] p-4 font-sans text-sm text-[#101C49] placeholder:text-gray-400 focus:outline-none focus:border-[#1A3399] focus:ring-1 focus:ring-[#1A3399] transition-colors resize-none"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                disabled={createMutation.isPending}
                className="px-6 py-3.5 rounded-[16px] border border-[#E2E8F0] bg-white hover:bg-slate-50 text-[#101C49] font-sans font-bold text-sm transition-colors cursor-pointer"
              >
                {rm.cancel}
              </button>
              <button
                type="submit"
                disabled={createMutation.isPending}
                className="flex-1 py-3.5 px-6 rounded-[16px] bg-[#1A3399] hover:bg-[#101C49] text-white font-sans font-bold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {createMutation.isPending && <FiLoader className="w-4 h-4 animate-spin" />}
                <span>{rm.submit}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default TripReviewModal;
