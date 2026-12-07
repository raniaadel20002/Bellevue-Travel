"use client";

import { FiArrowRight, FiLoader, FiSend } from "react-icons/fi";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { TransferPreviewPricing } from "@/models/transferBooking";

interface TransferBookingSummaryProps {
  vehicleTypeName: string;
  fromName: string;
  toName: string;
  tripDate: string;
  tripTime: string;
  returnDate: string;
  returnTime: string;
  adults: number;
  childrenCount: number;
  isRoundTrip: boolean;
  additionalHours: number;
  pricing?: TransferPreviewPricing | null;
  isLoading: boolean;
  onSubmit: () => void;
}

export default function TransferBookingSummary({
  vehicleTypeName,
  fromName,
  toName,
  tripDate,
  tripTime,
  returnDate,
  returnTime,
  adults,
  childrenCount,
  isRoundTrip,
  additionalHours,
  pricing,
  isLoading,
  onSubmit,
}: TransferBookingSummaryProps) {
  const { dictionary: dict } = useLocale();
  const t = dict.transfers.summary;
  const tr = dict.transfers as unknown as Record<string, string>;

  const totalPassengers = adults + childrenCount;
  const finalPrice = pricing?.finalPrice ?? 0;

  const hasLivePrice =
    typeof pricing?.finalPrice === "number" && pricing.finalPrice > 0;

  const hasRoute = Boolean(fromName && toName);

  return (
    <aside className="w-full bg-[#101C49] text-white rounded-[24px] p-6 shadow-xl space-y-5">

      {/* Header */}
      <div>
        <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#FDE61A]">
          {tr.bookingSummaryEyebrow || "BOOKING SUMMARY"}
        </span>

        <h3 className="font-heading text-2xl font-bold text-white mt-0.5">
          {tr.yourTransferTitle || t.heading}
        </h3>
      </div>

      {/* Booking Details */}
      <div className="space-y-3 text-xs font-sans pt-1">

        <div className="flex items-center justify-between gap-2">
          <span className="text-white/65">{t.vehicleType}</span>
          <span className="font-bold text-white text-right">
            {vehicleTypeName || "--"}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-white/65">{t.route}</span>
          <span className="font-bold text-white text-right max-w-[65%]">
            {fromName && toName
              ? `${fromName} ${isRoundTrip ? "↔" : "→"} ${toName}`
              : t.selectRoutePrompt || "Select pickup & destination"}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-white/65">{t.service}</span>
          <span className="font-bold text-white">
            {isRoundTrip ? t.roundTrip : t.oneWay}
          </span>
        </div>

        {tripDate && (
          <div className="flex items-center justify-between gap-2">
            <span className="text-white/65">{t.schedule}</span>
            <span className="font-bold text-white text-right">
              {tripDate}
              {tripTime ? ` · ${tripTime}` : ""}
            </span>
          </div>
        )}

        {isRoundTrip && returnDate && (
          <div className="flex items-center justify-between gap-2">
            <span className="text-white/65">{t.returnSchedule}</span>
            <span className="font-bold text-white text-right">
              {returnDate}
              {returnTime ? ` · ${returnTime}` : ""}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <span className="text-white/65">
            {dict.transfers.bookingForm.passengers}
          </span>
          <span className="font-bold text-white">
            {totalPassengers}
          </span>
        </div>
      </div>

      {/* Price Breakdown */}
      {pricing && (
        <div className="pt-3 border-t border-white/10 space-y-2 text-xs">

          {pricing.outboundPrice > 0 && (
            <div className="flex justify-between text-white/75">
              <span>{t.outboundPrice}</span>
              <span className="font-bold text-white">
                €{pricing.outboundPrice.toFixed(2)}
              </span>
            </div>
          )}

          {isRoundTrip && pricing.returnPrice > 0 && (
            <div className="flex justify-between text-white/75">
              <span>{t.returnPrice}</span>
              <span className="font-bold text-white">
                €{pricing.returnPrice.toFixed(2)}
              </span>
            </div>
          )}

          {isRoundTrip && pricing.discountAmount > 0 && (
            <div className="flex justify-between text-[#19B8A5] font-semibold">
              <span>
                {t.roundTripDiscount.replace(
                  "{pct}",
                  String(pricing.discountPercentage || 10)
                )}
              </span>
              <span>-€{pricing.discountAmount.toFixed(2)}</span>
            </div>
          )}

          {isRoundTrip &&
            additionalHours > 0 &&
            pricing.additionalHoursCost > 0 && (
              <div className="flex justify-between text-[#FDE61A] font-semibold">
                <span>
                  {t.extraHoursCost.replace(
                    "{hours}",
                    String(additionalHours)
                  )}
                </span>
                <span>
                  +€{pricing.additionalHoursCost.toFixed(2)}
                </span>
              </div>
            )}
        </div>
      )}

      {/* Total Price */}
      <div className="pt-3 border-t border-white/10 flex items-baseline justify-between gap-2">
        <div>
          <span className="block text-xs font-bold text-white">
            {t.totalPrice}
          </span>
          <span className="block text-[10px] text-white/55">
            {t.allTaxesIncluded}
          </span>
        </div>

        <div className="text-right">
          {hasLivePrice ? (
            <span className="font-heading text-3xl font-bold text-[#FDE61A]">
              €{finalPrice.toFixed(2)}
            </span>
          ) : hasRoute ? (
            <span className="font-heading text-xl font-bold text-[#FDE61A]">
              {t.customQuote || "Custom Quote"}
            </span>
          ) : (
            <span className="font-heading text-3xl font-bold text-white/40">
              --
            </span>
          )}
        </div>
      </div>

      {/* Submit Button */}
      {hasRoute ? (
        <button
          type="button"
          onClick={onSubmit}
          disabled={isLoading}
          className="w-full bg-[#FDE61A] hover:bg-[#e5cf12] text-[#101C49] font-sans font-bold text-xs sm:text-sm py-3.5 rounded-full transition-all shadow-md cursor-pointer disabled:opacity-75 disabled:cursor-wait flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <FiLoader className="w-4 h-4 animate-spin" />
              <span>{t.submitting}</span>
            </>
          ) : hasLivePrice ? (
            <>
              <span>{t.submit}</span>
              <FiArrowRight className="w-4 h-4" />
            </>
          ) : (
            <>
              <FiSend className="w-4 h-4" />
              <span>{t.requestQuote || "Request Transfer Quote"}</span>
            </>
          )}
        </button>
      ) : (
        <button
          type="button"
          disabled
          className="w-full bg-white/10 border border-white/15 text-white/45 font-sans font-bold text-xs sm:text-sm py-3.5 rounded-full cursor-not-allowed flex items-center justify-center gap-2"
        >
          <span>
            {t.selectRouteCta || "Select Route to Continue"}
          </span>
        </button>
      )}

      {/* Footer */}
      <p className="text-[10px] text-white/60 text-center leading-relaxed">
        {t.guarantees}
      </p>

    </aside>
  );
}
