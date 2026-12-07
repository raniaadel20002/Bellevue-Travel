"use client";

import React from "react";
import { FiTruck } from "react-icons/fi";
import { Dictionary } from "@/features/i18n/i18nConfig";

interface TripPriceBreakdownRowsProps {
  isOnContact: boolean;
  noAdult: number;
  adultPrice?: number;
  adultTotal: number;
  noChild: number;
  childPrice?: number;
  childTotal: number;
  noInf: number;
  infantPrice?: number;
  infantTotal: number;
  isPrivate: boolean;
  transferPrice: number;
  vehicleName?: string;
  servicesTotal: number;
  discountAmount: number;
  currencySymbol?: string;
  dict: Dictionary["tripDetails"];
}

export default function TripPriceBreakdownRows({
  isOnContact,
  noAdult,
  adultPrice = 0,
  adultTotal,
  noChild,
  childPrice = 0,
  childTotal,
  noInf,
  infantPrice = 0,
  infantTotal,
  isPrivate,
  transferPrice,
  vehicleName,
  discountAmount,
  currencySymbol = "€",
  dict,
}: TripPriceBreakdownRowsProps) {
  return (
    <div className="pt-3 border-t border-[#E3E8F5] space-y-2 text-xs text-[#5B6580]">
      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#101C49] mb-1">
        {dict.priceBreakdown}
      </div>

      {isOnContact ? (
        <div className="flex justify-between font-semibold text-[#101C49]">
          <span>
            {dict.adultsLabel} ({noAdult}x)
          </span>
          <span>{dict.onContact || "On contact"}</span>
        </div>
      ) : (
        <div className="flex justify-between">
          <span>
            {dict.adultsLabel} ({currencySymbol}
            {adultPrice} &times; {noAdult})
          </span>
          <span className="font-extrabold text-[#101C49]">
            {currencySymbol}
            {adultTotal}
          </span>
        </div>
      )}

      {!isOnContact && noChild > 0 && Number(childPrice) > 0 && childTotal > 0 && (
        <div className="flex justify-between">
          <span>
            {dict.childrenLabel} ({currencySymbol}
            {childPrice} &times; {noChild})
          </span>
          <span className="font-extrabold text-[#101C49]">
            {currencySymbol}
            {childTotal}
          </span>
        </div>
      )}

      {!isOnContact && noInf > 0 && Number(infantPrice) > 0 && infantTotal > 0 && (
        <div className="flex justify-between">
          <span>
            {dict.infantsLabel} ({currencySymbol}
            {infantPrice} &times; {noInf})
          </span>
          <span className="font-extrabold text-[#101C49]">
            {currencySymbol}
            {infantTotal}
          </span>
        </div>
      )}

      {isPrivate && transferPrice > 0 && (
        <div className="flex justify-between text-[#101C49] font-semibold">
          <span className="flex items-center gap-1">
            <FiTruck className="text-[#1A3399]" />
            {dict.privateTransfer || "Private Transfer"}
            {vehicleName ? ` (${vehicleName})` : ""}
          </span>
          <span className="font-extrabold text-[#101C49]">
            +{currencySymbol}
            {transferPrice}
          </span>
        </div>
      )}

      {discountAmount > 0 && (
        <div className="flex justify-between text-emerald-600 font-semibold">
          <span>{dict.discount || "Discount"}</span>
          <span>
            -{currencySymbol}
            {discountAmount}
          </span>
        </div>
      )}
    </div>
  );
}
