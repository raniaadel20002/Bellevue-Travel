"use client";

import React from "react";
import {
  FiAward,
  FiCheckCircle,
  FiCompass,
  FiLifeBuoy,
  FiShield,
} from "react-icons/fi";
import { DivingCoursePriceReadItem } from "@/models/divingCourse";

interface CoursePriceBreakdownSectionProps {
  prices?: DivingCoursePriceReadItem[];
  totalPrice: number;
  currency: string;
  heading: string;
  totalBadgeTemplate: string;
  perDiverLabel: string;
  totalLabel: string;
  totalDesc: string;
  allInLabel: string;
}

function resolvePriceIcon(key: string) {
  const norm = key.toLowerCase();
  if (norm.includes("gear") || norm.includes("tool") || norm.includes("equip")) {
    return FiShield;
  }
  if (norm.includes("padi") || norm.includes("ssi") || norm.includes("cert") || norm.includes("card")) {
    return FiAward;
  }
  if (norm.includes("train") || norm.includes("pool") || norm.includes("instructor")) {
    return FiCompass;
  }
  if (norm.includes("boat") || norm.includes("park") || norm.includes("sea")) {
    return FiLifeBuoy;
  }
  return FiCheckCircle;
}

export default function CoursePriceBreakdownSection({
  prices,
  totalPrice,
  currency,
  heading,
  totalBadgeTemplate,
  perDiverLabel,
  totalLabel,
  totalDesc,
  allInLabel,
}: CoursePriceBreakdownSectionProps) {
  if (!prices || prices.length === 0) return null;

  const code = (currency || "USD").toUpperCase();
  const symbol =
    code === "USD" ? "$" : code === "EUR" ? "€" : code === "GBP" ? "£" : "$";

  const sumPrices = prices.reduce((acc, item) => acc + Number(item.amount || 0), 0);
  const displayTotal = totalPrice > 0 ? totalPrice : sumPrices;
  const formattedTotal = `${symbol}${displayTotal.toFixed(2)}`;

  return (
    <div className="bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(16,28,73,0.04)] border border-[#DCE5F9]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#101C49] leading-tight">
          {heading}
        </h2>
        <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#FDE61A] text-[#101C49] text-xs font-bold whitespace-nowrap">
          {totalBadgeTemplate.replace("{amount}", formattedTotal)}
        </span>
      </div>

      <div className="space-y-3">
        {prices.map((item, idx) => {
          const Icon = resolvePriceIcon(item.key || "");
          return (
            <div
              key={`${item.id}-${item.key}-${idx}`}
              className="flex items-center justify-between gap-4 p-4 sm:p-5 rounded-[18px] bg-[#F7F8FC] border border-[#DCE5F9]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#EAF0FC] text-[#101C49] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <p className="font-heading text-sm sm:text-base font-bold text-[#101C49] truncate">
                  {item.key}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className=" text-base sm:text-lg font-extrabold text-[#101C49]">
                  {symbol}
                  {Number(item.amount || 0).toFixed(2)}
                </p>
                <p className="font-sans text-[11px] text-[#5B6580]">
                  {perDiverLabel}
                </p>
              </div>
            </div>
          );
        })}

        <div className="p-5 rounded-[18px] bg-[#F7F8FC] border border-[#101C49]/20 flex flex-wrap items-center justify-between gap-4 mt-4">
          <div className="min-w-0">
            <p className="font-heading text-base sm:text-lg font-bold text-[#101C49]">
              {totalLabel}
            </p>
            <p className="font-sans text-xs text-[#5B6580] mt-0.5 max-w-md">
              {totalDesc}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className=" text-2xl sm:text-3xl font-extrabold text-[#101C49]">
              {formattedTotal}
            </p>
            <p className="font-sans text-[10px] font-bold uppercase tracking-wider text-[#5B6580]">
              {allInLabel}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
