"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaCompass, FaCalendarAlt, FaUsers, FaMapPin, FaShieldAlt } from "react-icons/fa";
import { FiDollarSign } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";

interface TripBookingSuccessCardProps {
  tripTitle?: string;
  isPrivate?: boolean;
  travelDate?: string;
  travelersCount?: number | string;
  pickupLocation?: string;
  tripsCount?: number | string;
  totalAmount?: string;
  currency?: string;
  onContact?: boolean;
  paymentStatus?: string;
  captureId?: string;
  bookingRef?: string;
}

const BRAND_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function TripBookingSuccessCard({
  tripTitle = "",
  isPrivate = false,
  travelDate,
  travelersCount = 1,
  pickupLocation = "",
  tripsCount = 1,
  totalAmount,
  currency = "EUR",
  onContact = false,
  paymentStatus,
  captureId,
  bookingRef,
}: TripBookingSuccessCardProps) {
  const { dictionary: dict } = useLocale();
  const shouldReduce = useReducedMotion();
  const t = dict.bookingSuccess.trip;
  const ex = dict.bookingSuccess.extra;

  const travelersText = t.travelers.replace("{count}", String(travelersCount));
  const numericTripsCount = Number(tripsCount) || 1;
  const displayTitle =
    numericTripsCount > 1
      ? `${tripTitle} (+${numericTripsCount - 1} ${numericTripsCount > 2 ? ex.moreExcursions : ex.moreExcursion})`
      : tripTitle;

  const badgeLabel =
    numericTripsCount > 1
      ? `${numericTripsCount} ${ex.excursionsBooked}`
      : isPrivate
        ? t.badgePrivate
        : t.badgeGroup;

  return (
    <motion.div
      initial={shouldReduce ? undefined : { opacity: 0, y: 16 }}
      animate={shouldReduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay: 0.15, ease: BRAND_EASE }}
      className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#101C49]/10 space-y-6 font-sans"
    >
      {/* Card Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
        <div className="w-12 h-12 rounded-2xl bg-[#101C49] text-[#FDE61A] flex items-center justify-center shrink-0 shadow-xs">
          <FaCompass className="w-5 h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-[#888888] uppercase tracking-wider">
              {t.eyebrow}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-[#101C49] text-[#FDE61A] text-[10px] font-bold uppercase truncate">
              {badgeLabel}
            </span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#101C49] truncate">
            {displayTitle}
          </h2>
        </div>
      </div>

      {/* Grid of Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-center space-y-1">
          <FaCalendarAlt className="w-4 h-4 text-[#FDE61A] mx-auto" />
          <span className="block text-[10px] font-bold text-gray-500 uppercase">
            {t.departureDate}
          </span>
          <span className="font-bold text-xs sm:text-sm text-[#101C49] block truncate">
            {travelDate || t.eyebrow}
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-center space-y-1">
          <FaUsers className="w-4 h-4 text-[#FDE61A] mx-auto" />
          <span className="block text-[10px] font-bold text-gray-500 uppercase">
            {t.groupSize}
          </span>
          <span className="font-bold text-xs sm:text-sm text-[#101C49] block">
            {travelersText}
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-center space-y-1">
          <FaMapPin className="w-4 h-4 text-[#FDE61A] mx-auto" />
          <span className="block text-[10px] font-bold text-gray-500 uppercase">
            {t.pickupLocation}
          </span>
          <span className="font-bold text-xs sm:text-sm text-[#101C49] block truncate">
            {pickupLocation || "Hotel Lobby"}
          </span>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-center space-y-1">
          <FiDollarSign className="w-4 h-4 text-[#FDE61A] mx-auto" />
          <span className="block text-[10px] font-bold text-gray-500 uppercase">
            {ex.bookingTotal}
          </span>
          <span className="font-bold text-xs sm:text-sm text-[#101C49] block truncate">
            {totalAmount ? (
              onContact ? (
                `€${totalAmount} ${dict.cartPage.plusContact}`
              ) : (
                `€${totalAmount}`
              )
            ) : onContact ? (
              ex.onContact
            ) : (
              ex.registered
            )}
          </span>
        </div>
      </div>

      {/* Online Payment Receipt Strip */}
      {paymentStatus && (
        <div className="p-4 rounded-2xl bg-[#101C49] text-white flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-[#FDE61A] text-[#101C49] font-bold uppercase tracking-wider text-[10px]">
              {paymentStatus}
            </span>
            {bookingRef && (
              <span className="text-white/80 font-mono">{ex.refPrefix}{bookingRef}</span>
            )}
          </div>
          <div className="flex items-center gap-4 text-white/85">
            {captureId && (
              <span className="font-mono text-[11px]">
                {ex.transactionLabel} {captureId}
              </span>
            )}
            {totalAmount && (
              <span className="font-bold text-[#FDE61A]">
                {totalAmount} {currency}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Day of Trip Instructions */}
      <div className="p-4 rounded-2xl bg-[#F7F8FC]/40 border border-[#FDE61A]/30 space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#101C49]">
          <FaShieldAlt className="w-3.5 h-3.5 text-[#FDE61A]" />
          <span>{t.hotelPickup}</span>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed">
          {t.note}
        </p>
      </div>
    </motion.div>
  );
}
