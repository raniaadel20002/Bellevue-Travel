"use client";

import React from "react";

interface DivingBenefitsListProps {
  dict: any;
}

export default function DivingBenefitsList({ dict }: DivingBenefitsListProps) {
  const d = dict?.homePage?.divingCourses;

  const benefits = [
    d?.benefit1 || "Experienced PADI certified instructors",
    d?.benefit2 || "Small groups for personalised attention",
    d?.benefit3 || "All gear provided, just bring your smile",
  ];

  return (
    <div>
      <h3 className="font-[family-name:var(--font-heading)] font-bold text-2xl sm:text-3xl lg:text-[32px] text-white mb-6 lg:mb-8 leading-snug">
        {d?.benefitsTitle || "Dive With Bellevue Travel"}
      </h3>

      <div className="space-y-5 lg:space-y-6">
        {benefits.map((text, idx) => (
          <div key={idx} className="flex items-center gap-3.5">
            <span className="w-6 h-6 rounded-full bg-[#FDE61A] text-[#101C49] flex items-center justify-center shrink-0 shadow-xs">
              <svg
                className="w-3.5 h-3.5 stroke-[#101C49] stroke-[3]"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </span>
            <span className="font-sans font-medium text-sm sm:text-base text-white leading-snug">
              {text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
