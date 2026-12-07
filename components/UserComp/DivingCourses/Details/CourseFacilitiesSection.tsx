"use client";

import React from "react";
import {
  FiClock,
  FiAward,
  FiCompass,
  FiUserCheck,
  FiCheckCircle,
  FiLifeBuoy,
  FiShield,
} from "react-icons/fi";
import { DivingCourseFacilityApiItem } from "@/models/divingCourse";

interface CourseFacilitiesSectionProps {
  heading: string;
  subtitle?: string;
  facilities: DivingCourseFacilityApiItem[];
}

function resolveFacilityIcon(iconKey?: string, name?: string) {
  const key = `${iconKey || ""} ${name || ""}`.toLowerCase();
  if (key.includes("clock") || key.includes("duration") || key.includes("durée") || key.includes("durata")) {
    return FiClock;
  }
  if (key.includes("water") || key.includes("depth") || key.includes("profondeur")) {
    return FiCompass;
  }
  if (key.includes("certificate") || key.includes("licence") || key.includes("card") || key.includes("padi")) {
    return FiAward;
  }
  if (key.includes("person") || key.includes("instructor") || key.includes("guide") || key.includes("ratio")) {
    return FiUserCheck;
  }
  if (key.includes("boat") || key.includes("trip") || key.includes("transfer") || key.includes("sea")) {
    return FiLifeBuoy;
  }
  if (key.includes("equipment") || key.includes("gear") || key.includes("safety")) {
    return FiShield;
  }
  return FiCheckCircle;
}

export default function CourseFacilitiesSection({
  heading,
  subtitle,
  facilities,
}: CourseFacilitiesSectionProps) {
  if (!facilities || facilities.length === 0) return null;

  const sorted = [...facilities].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <div className="bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(16,28,73,0.04)] border border-[#DCE5F9]">
      {/* Section Header */}
      <div className="mb-6 sm:mb-8">
        <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#101C49] leading-tight mb-2">
          {heading}
        </h2>
        {subtitle && (
          <p className="font-sans text-xs sm:text-sm text-[#5B6580] leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* Facilities Rows */}
      <div className="space-y-3.5 sm:space-y-4">
        {sorted.map((item, idx) => {
          const Icon = resolveFacilityIcon(item.icon, item.name);
          const stepNumber = String(idx + 1).padStart(2, "0");

          return (
            <div
              key={item.id || `fac-${idx}`}
              className="flex items-center gap-4 sm:gap-5 p-4 sm:p-5 rounded-[18px] sm:rounded-[20px] bg-[#F7F8FC] border border-[#DCE5F9] hover:border-[#1A3399]/30 transition-all duration-300"
            >
              {/* Navy Icon Container */}
              <div className="w-12 h-12 rounded-[12px] bg-[#1A3399] text-white flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-white" />
              </div>

              {/* Content Column */}
              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-base sm:text-lg lg:text-xl font-bold text-[#101C49] truncate mb-0.5">
                  {item.name}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#5B6580] leading-relaxed">
                  {item.values}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
