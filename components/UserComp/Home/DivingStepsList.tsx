"use client";

import React from "react";

interface DivingStepsListProps {
  dict: any;
}

export default function DivingStepsList({ dict }: DivingStepsListProps) {
  const d = dict?.homePage?.divingCourses;

  const steps = [
    {
      step: 1,
      title: d?.step1Title || "Discover",
      desc: d?.step1Desc || "Intro to scuba and what to expect",
    },
    {
      step: 2,
      title: d?.step2Title || "Pool Training",
      desc: d?.step2Desc || "Practice skills in our safe pool session",
    },
    {
      step: 3,
      title: d?.step3Title || "Open Water",
      desc: d?.step3Desc || "Dive in open water with your instructor",
    },
    {
      step: 4,
      title: d?.step4Title || "Get Certified",
      desc: d?.step4Desc || "Earn your certification and dive anywhere",
    },
  ];

  return (
    <div>
      <h3 className="font-[family-name:var(--font-heading)] font-bold text-2xl sm:text-3xl lg:text-[32px] text-white mb-6 lg:mb-8 leading-snug">
        {d?.stepsTitle || "Learn to Dive in Four Steps"}
      </h3>

      <div className="flex flex-col">
        {steps.map((item, index) => {
          const isLast = index === steps.length - 1;
          return (
            <div key={item.step} className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <span className="w-8 h-8 rounded-full bg-[#FDE61A] text-[#101C49] font-sans font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
                  {item.step}
                </span>
                {!isLast && (
                  <div className="w-[2px] h-10 sm:h-12 border-l-2 border-dotted border-[#3A4B82] my-1" />
                )}
              </div>
              <div className="pt-0.5">
                <h4 className="font-sans font-bold text-base sm:text-lg text-white leading-tight">
                  {item.title}
                </h4>
                <p className="font-sans text-xs sm:text-sm text-[#A5B4CB] mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
