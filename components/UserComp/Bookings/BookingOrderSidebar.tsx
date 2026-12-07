"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import NoImagesPlaceholder from "@/components/UserComp/Common/NoImagesPlaceholder";
import {
  FiArrowLeft,
  FiCalendar,
  FiUsers,
  FiShield,
  FiTag,
} from "react-icons/fi";
import { CartPricingSummary } from "@/models/cart";
import { useLocale } from "@/shared/providers/LocaleProvider";
import { useCartStore } from "@/features/cart/useCartStore";

interface BookingOrderSidebarProps {
  summary: CartPricingSummary;
}

export default function BookingOrderSidebar({
  summary,
}: BookingOrderSidebarProps) {
  const { locale, dictionary } = useLocale();
  const t = dictionary.cartPage;
  const { items } = useCartStore();

  return (
    <div className="bg-white rounded-[24px] p-6 shadow-[0px_4px_24px_rgba(16,28,73,0.06)] border border-slate-100 space-y-5 font-sans sticky top-28">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <h3 className="font-heading text-2xl font-bold text-[#101C49]">
          {t?.summaryTitle || "Order Summary"}
        </h3>
        <Link
          href={`/${locale}/cart`}
          className="text-xs font-semibold text-[#1A3399] hover:text-[#101C49] transition-colors flex items-center gap-1"
        >
          <FiArrowLeft className="w-3 h-3" />
          <span>{t?.backToCart || "Back to cart"}</span>
        </Link>
      </div>

      {/* Itemized Excursions */}
      <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
        {items.map((it) => (
          <div
            key={it.tripId}
            className="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200/70"
          >
            <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-slate-100">
              {it.imageUrl ? (
                <Image
                  src={it.imageUrl}
                  alt={it.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <NoImagesPlaceholder compact />
              )}
            </div>
            <div className="min-w-0 flex-1 text-xs">
              <h4 className="font-heading font-bold text-[#101C49] truncate">
                {it.name}
              </h4>
              <div className="flex items-center gap-3 text-[#5B6580] mt-1">
                <span className="flex items-center gap-1">
                  <FiCalendar className="w-3 h-3 text-[#1A3399]" />
                  {it.leaveDate}
                </span>
                <span className="flex items-center gap-1">
                  <FiUsers className="w-3 h-3 text-[#1A3399]" />
                  {(it.noAdult || 0) + (it.noChild || 0)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pricing Breakdown */}
      <div className="pt-3 border-t border-slate-100 space-y-2.5 text-xs text-[#5B6580]">
        <div className="flex items-center justify-between">
          <span>{t?.subtotal || "Subtotal"}</span>
          <span className="font-bold text-[#101C49]">
            &euro;{summary.subtotal.toFixed(2)}
          </span>
        </div>

        {summary.discountAmount > 0 && (
          <div className="flex items-center justify-between text-emerald-700 font-bold">
            <span className="flex items-center gap-1">
              <FiTag className="w-3 h-3" />
              {t?.promoDiscount || "Promo Discount"}
            </span>
            <span>-&euro;{summary.discountAmount.toFixed(2)}</span>
          </div>
        )}

        <div className="pt-3 border-t border-slate-100 flex items-baseline justify-between">
          <div>
            <span className="font-bold text-sm text-[#101C49] block">
              {summary.hasOnContactTrip
                ? t.partialEstimatedTotal
                : t?.estimatedTotal || "Estimated total"}
            </span>
            {summary.hasOnContactTrip && (
              <span className="text-[10px] text-amber-700 font-semibold block">
                {t?.includesOnContact ||
                  "Partial price (excludes items on contact)"}
              </span>
            )}
          </div>
          <span className="font-heading font-bold text-2xl text-[#1A3399]">
            {summary.hasOnContactTrip ? (
              summary.finalTotal > 0 ? (
                <>
                  &euro;{summary.finalTotal.toFixed(0)}{" "}
                  <span className="text-xs font-semibold text-amber-700">
                    {t.plusContact}
                  </span>
                </>
              ) : (
                <span className="text-sm text-amber-700">
                  {t?.priceOnContact || "On Contact"}
                </span>
              )
            ) : (
              <>&euro;{summary.finalTotal.toFixed(0)}</>
            )}
          </span>
        </div>
      </div>

      {/* Trust Notice */}
      <div className="pt-3 border-t border-slate-100 flex items-start gap-2 text-xs text-[#5B6580] leading-snug">
        <FiShield className="w-4 h-4 text-[#1A3399] shrink-0 mt-0.5" />
        <span>
          {t.freeCancellationNote}
        </span>
      </div>
    </div>
  );
}
